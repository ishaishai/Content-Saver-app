export interface Content {
  id: number
  title: string
  description?: string
  thumbnail?: string
  source_url: string
  platform: string
  saved_date: string
  category?: {
    id: number
    name: string
    slug: string
  }
  tags: Array<{ name: string }>
}

export interface Category {
  id: number
  name: string
  slug: string
}
