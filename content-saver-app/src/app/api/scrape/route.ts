import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { query } from '@/lib/db'
import axios from 'axios'
import * as cheerio from 'cheerio'

// Simple scraper function - in production, use official APIs or more robust solutions
async function scrapeUrl(url: string) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    timeout: 10000
  })

  // Parse HTML with cheerio
  const $ = cheerio.load(response.data)

  // Extract metadata using cheerio selectors
  const ogTitle = $('meta[property="og:title"]').attr('content')
  const ogDescription = $('meta[property="og:description"]').attr('content')
  const ogImage = $('meta[property="og:image"]').attr('content')
  const title = $('title').text()
  const metaDescription = $('meta[name="description"]').attr('content')
  
  // Extract article type and keywords for better categorization
  const ogType = $('meta[property="og:type"]').attr('content')
  const keywords = $('meta[name="keywords"]').attr('content')
  
  // Get some body text for content analysis
  const bodyText = $('article, main, .content, body').first().text().slice(0, 500)

  return {
    title: ogTitle || title || 'Scraped Content',
    description: ogDescription || metaDescription || 'Content from social media',
    thumbnail: ogImage || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
    ogType: ogType || '',
    keywords: keywords || '',
    bodyText: bodyText.replace(/\s+/g, ' ').trim()
  }
}

// Categorize content using Ollama with timeout
async function categorizeContent(data: { title: string; description: string; bodyText: string; keywords: string }) {
  // Shorter, simpler prompt for faster response
  const prompt = `Categorize this content into ONE word: recipes, fitness, travel, fashion, tech, social, entertainment, education, business, or other.

Content: ${data.title} ${data.description.slice(0, 200)}

Category:`

  try {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434'
    
    // Create abort controller for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000) // Increased to 30 seconds
    
    const response = await fetch(`${ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || 'phi3',
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.1, // Very low for consistent single-word answers
          num_predict: 10,  // Only need one word
          top_k: 10,
          top_p: 0.9
        }
      }),
      signal: controller.signal
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Ollama API error:', response.status, errorText)
      throw new Error(`Ollama API error: ${response.status}`)
    }

    const result = await response.json()
    const category = result.response.trim().toLowerCase()
    
    console.log('Ollama raw response:', category)
    
    // Validate category
    const validCategories = ['recipes', 'fitness', 'travel', 'fashion', 'tech', 'social', 'entertainment', 'education', 'business', 'other']
    
    // Extract just the category name if there's extra text
    for (const validCat of validCategories) {
      if (category.includes(validCat)) {
        console.log('Extracted category:', validCat)
        return validCat
      }
    }
    
    return validCategories.includes(category) ? category : null
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('Ollama categorization timed out after 30 seconds')
      } else {
        console.error('Ollama categorization failed:', error.message)
      }
    }
    return null // Fall back to keyword-based categorization
  }
}

// Keyword-based categorization as fallback
function categorizeByKeywords(data: { title: string; description: string; keywords: string; bodyText: string }): string {
  const text = `${data.title} ${data.description} ${data.keywords} ${data.bodyText}`.toLowerCase()
  
  const categoryKeywords = {
    recipes: ['recipe', 'cook', 'ingredient', 'dish', 'food', 'meal', 'kitchen', 'bake', 'cuisine', 
              'מתכון', 'בישול', 'אפיה', 'מרכיבים', 'תזונה', 'אוכל', 'מנה', 'גרנולה', 'סילאן'],
    fitness: ['workout', 'exercise', 'gym', 'fitness', 'training', 'muscle', 'cardio', 'yoga',
              'אימון', 'כושר', 'משקל', 'שרירים'],
    travel: ['travel', 'trip', 'destination', 'hotel', 'flight', 'vacation', 'tourism', 'visit',
             'טיול', 'נסיעה', 'חופשה', 'מלון'],
    fashion: ['fashion', 'style', 'outfit', 'clothing', 'trend', 'wear', 'designer', 'collection',
              'אופנה', 'סטייל', 'לבוש'],
    tech: ['tech', 'software', 'app', 'device', 'digital', 'code', 'programming', 'computer',
           'טכנולוגיה', 'תוכנה', 'אפליקציה'],
    entertainment: ['movie', 'music', 'game', 'show', 'entertainment', 'film', 'series', 'album',
                    'סרט', 'מוזיקה', 'משחק', 'הופעה'],
    education: ['learn', 'education', 'tutorial', 'course', 'study', 'lesson', 'teaching',
                'לימוד', 'חינוך', 'קורס', 'שיעור'],
    business: ['business', 'startup', 'entrepreneur', 'company', 'marketing', 'finance',
               'עסק', 'סטארטאפ', 'שיווק', 'חברה']
  }
  
  let bestCategory = 'social'
  let maxMatches = 0
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    const matches = keywords.filter(keyword => text.includes(keyword)).length
    if (matches > maxMatches) {
      maxMatches = matches
      bestCategory = category
    }
  }
  
  console.log('Keyword matches:', maxMatches, 'Category:', bestCategory)
  
  return bestCategory
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { url } = await request.json()

  if (!url) {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 })
  }

  try {
    let platform = ''
    let scrapedData

    // Determine platform
    if (url.includes('instagram.com')) {
      platform = 'instagram'
    } else if (url.includes('tiktok.com')) {
      platform = 'tiktok'
    } else {
      return NextResponse.json({ error: 'Unsupported platform. Only Instagram and TikTok are supported.' }, { status: 400 })
    }

    // Scrape the content
    scrapedData = await scrapeUrl(url)

    // Check if AI categorization is enabled
    const useAI = process.env.USE_AI_CATEGORIZATION !== 'false'
    
    let category: string
    
    if (useAI) {
      console.log('Attempting AI categorization...')
      // Try AI categorization first, fall back to keyword-based
      const aiCategory = await categorizeContent(scrapedData)
      category = aiCategory || categorizeByKeywords(scrapedData)
      console.log('Categorization method:', aiCategory ? 'AI' : 'Keywords')
    } else {
      console.log('Using keyword-based categorization (AI disabled)')
      category = categorizeByKeywords(scrapedData)
    }
    
    console.log('Scraped data:', scrapedData)
    console.log('Determined category:', category)

    // Generate relevant tags based on category
    const tags = [platform]
    if (category !== 'social') {
      tags.push(category)
    }

    // Get user from database using email
    const userResult = await query('SELECT id FROM users WHERE email = $1', [session.user?.email])
    const userId = userResult.rows[0]?.id

    if (!userId) {
      console.error('User not found for email:', session.user?.email)
      return NextResponse.json({ error: 'User not found in database' }, { status: 404 })
    }

    console.log('Found user ID:', userId)

    // Get or create category
    let categoryResult = await query('SELECT id FROM categories WHERE slug = $1', [category])
    let categoryId = categoryResult.rows[0]?.id

    // If category doesn't exist, create it
    if (!categoryId) {
      console.log(`Category '${category}' not found, creating it...`)
      
      // Capitalize first letter for the name
      const categoryName = category.charAt(0).toUpperCase() + category.slice(1)
      
      const createResult = await query(
        'INSERT INTO categories (name, slug) VALUES ($1, $2) RETURNING id',
        [categoryName, category]
      )
      
      categoryId = createResult.rows[0]?.id
      console.log(`Created new category '${category}' with ID:`, categoryId)
    }

    console.log('Category ID:', categoryId)

    // Insert content
    const contentResult = await query(
      'INSERT INTO saved_content (user_id, source_url, platform, title, description, thumbnail, category_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [userId, url, platform, scrapedData.title, scrapedData.description, scrapedData.thumbnail, categoryId]
    )

    const content = contentResult.rows[0]

    console.log('Content saved:', content.id)

    // Insert tags
    for (const tag of tags) {
      await query(
        'INSERT INTO content_tags (content_id, name) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [content.id, tag]
      )
    }

    console.log('Tags saved')

    return NextResponse.json({ success: true, content, category })
  } catch (error) {
    console.error('Scraping error:', error)
    return NextResponse.json({ 
      error: 'Failed to scrape content', 
      details: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 })
  }
}