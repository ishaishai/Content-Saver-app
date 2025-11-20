
# Full Specification for Social Media Content Saver Web Application

## 1. System Purpose
The system allows users to save content from the web (Instagram/TikTok) by pasting a link to a post or video.  
A backend scraper extracts metadata, auto-classifies the content, generates tags, and stores everything in a structured way.  
Users can browse, filter, search, and manage the content they saved.

---

## 2. Architecture

### Frontend
- Next.js 14 (App Router)
- React Server Components
- TailwindCSS
- Zustand / Context API

### Backend
- Next.js API Routes / Node.js
- Playwright / Cheerio for scraping / instagram or Tiktok scrapers npm packages
- NLP engine for automatic classification

### Database
- PostgreSQL + Prisma ORM

Tables:
- Users  
- SavedContent  
- Categories  
- ContentTags  
- Keywords (optional)  
- ScrapeCache (optional)

---

## 3. Database Schema Overview

### Key Entities
- **Users**
- **SavedContent**
- **Category**
- **ContentTag**

### Typical Fields
- Source URL  
- Title  
- Description  
- Thumbnail  
- Tags  
- Category  
- Saved date  

---

## 4. Scraping Flow

1. User pastes a link  
2. Server detects platform (Instagram/TikTok)  
3. Playwright extracts:  
   - Title  
   - Description  
   - Hashtags  
   - Publish date  
   - Thumbnail  
4. NLP assigns category  
5. Data is stored in the database  

---

## 5. Automatic Categorization (NLP)

### Example categories:
- Recipes  
- Restaurants  
- Travel  
- Style  
- Inspirational  
- Professional content  

Methods:
- Keyword extraction  
- Embeddings (optional)  
- Regex-based tagging  

---

## 6. Screens (UI/UX)

### Home Screen (Dashboard)
- Search bar  
- Category filters  
- Grid of saved content  
- “Add Content” button  

### Add Content Screen
- URL input field  
- Validation  
- Preview extracted data  
- Save  

### Content Details Screen
- Large thumbnail  
- Description  
- Tags  
- Category selection  
- Notes  
- Link to original post  

### Search Screen
- Full search field  
- Live results  
- Tag/category filters  

### Profile Screen
- User info  
- Number of saved items  
- Delete account  
- Logout  

---

## 7. Authentication
- NextAuth  
- Google login  
- Email Magic Link  

---

## 8. QA / Testing
- Broken links  
- Private posts  
- Responsive UI  
- Search accuracy  
- Category detection validation  

---

## 9. Suggested Development Workflow
1. DB setup + Prisma schema  
2. Scraper API  
3. NLP module  
4. UI screens  
5. Full integration  
6. QA  
7. Deployment  

---
