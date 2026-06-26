# Create blog same

![App Preview](https://imgix.cosmicjs.com/d2c490f0-713c-11f1-977c-41b9f2fbec80-autopilot-photo-1500648767791-00dcc994a43e-1782464146986.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, responsive blog built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Inspired by the Cosmic blog, this app displays posts, categories, and authors managed entirely in your Cosmic bucket.

## Features

- 📝 **Blog Homepage** with a featured hero post and a responsive grid of articles
- 🏷️ **Category Pages** filtering posts by topic (Community, Tutorials, Changelog)
- 👤 **Author Profiles** with avatars, bios, and their published posts
- 📄 **Individual Post Pages** with rich content, cover images, and metadata
- 🎨 **Modern UI** matching the clean, content-first Cosmic blog aesthetic
- ⚡ **Server Components** for fast, SEO-friendly rendering
- 📱 **Fully Responsive** design optimized for all devices

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6a3e3e426ef6172d222282ba&clone_repository=6a3e3f396ef6172d222282e1)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a blog with the same posts as Cosmic

IMPORTANT: The user provided reference URLs (https://www.cosmicjs.com/blog). External web content from these URLs is included in this message. Use the actual titles, descriptions, and content found on those pages as the basis for demo objects. Do NOT generate generic placeholder content when real content is available from the crawled pages.

The user is rebuilding an existing website and provided these design notes: Go here and grab 3 posts https://www.cosmicjs.com/blog. Factor these preferences into the content structure."

### Code Generation Prompt

> Build a Next.js application for a website called "Create blog same". The content is managed in Cosmic CMS with the following object types: categories, authors, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Create a blog with the same posts as Cosmic.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `posts`, `categories`, and `authors`

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables (these are provided automatically when cloning in Cosmic):

```bash
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with author and category
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses three object types:

- **Posts** - blog articles with `title`, `excerpt`, `content`, `cover_image`, `category`, `author`, and `published_date`
- **Categories** - topic groupings with `name` and `description`
- **Authors** - writer profiles with `name`, `avatar`, and `bio`

Connected objects (author and category on a post) are resolved using the `depth` parameter. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel

1. Push your repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify

1. Connect your repository in [Netlify](https://netlify.com)
2. Add the environment variables in Site settings
3. Deploy

<!-- README_END -->