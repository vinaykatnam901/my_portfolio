# Portfolio

Personal portfolio built with Next.js 14 and TypeScript.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Deploy

Push to main branch. Vercel handles the rest.

## Structure

```
app/              # Next.js app router
  ├── about/      
  ├── projects/   
  ├── contact/    
  └── layout.tsx  
components/       # Reusable components
config/           # Site configuration
data/             # Static data
lib/              # Utility functions
types/            # TypeScript types
public/           # Static assets
styles/           # Global styles
```

## Stack

- Next.js 14
- TypeScript
- React 18
- CSS

## Config

Edit `config/site.ts` for site metadata and links.