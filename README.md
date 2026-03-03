# Recruiter Bingo

Interactive bingo card for LinkedIn with auto-generated OG preview images.

## Deploy to Vercel (free)

1. Push this folder to GitHub
2. Go to vercel.com, import the repo, click Deploy
3. Or use CLI: npm i -g vercel and then vercel

## How sharing works

User checks cells and clicks Share on LinkedIn.
Selections are encoded into URL like yoursite.com/s/1100101010010100110101011
LinkedIn crawls the URL, finds OG meta tags, shows bingo card as preview.
No manual image upload needed.

## Structure

- public/index.html - The interactive game
- api/og.jsx - Edge function that generates 1080x1080 OG images
- api/share.js - Returns HTML with OG meta tags plus redirect to game
- vercel.json - URL rewrites: /s/bits maps to /api/share?b=bits
- package.json - Just needs @vercel/og dependency
