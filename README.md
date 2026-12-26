# Justin Wong - Portfolio

A terminal-inspired portfolio website built with React and deployed on GitHub Pages.

## Features

- Dark CLI-themed interface
- ASCII art landing page
- **Sliding sidebar navigation** with command terminal
- **URL-based routing** - URLs reflect current page
- Navigation via terminal commands OR sidebar links
- Command history in sidebar
- Markdown-rendered resume, blog posts, and guides
- Responsive design
- GitHub Pages deployment

## Navigation

### Keyboard Navigation

- `←` (Left Arrow) - Open sidebar
- `→` (Right Arrow) or `Esc` - Close sidebar
- `↑` (Up Arrow) - Navigate up in sidebar menu
- `↓` (Down Arrow) - Navigate down in sidebar menu
- `Enter` - Select focused menu item

### Terminal Commands

Navigate using these CLI commands in the sidebar terminal:

- `cd /about` - View about page
- `cd /resume` - View resume
- `cd /blog` - View blog posts
- `cd /guides` - View guides
- `cd ~` - Return to home
- `clear` - Clear terminal output
- `help` - Show available commands

## Local Development

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## Adding Content

### Resume

Edit the file at `/public/content/resume.md`

### Blog Posts

Add markdown files to `/public/content/blog/` and update the posts list in `src/pages/BlogPage.jsx`

### Guides

Add markdown files to `/public/content/guides/` and update the guides list in `src/pages/GuidesPage.jsx`

### Holiday photo book

The book is a standalone page at `/holiday-photo-book/`, built from its own HTML entry (`holiday-photo-book/index.html`). When running `yarn dev` or `yarn preview`, include the trailing slash.

To change the photos:

1. Resize them to about 1600px on the long edge, strip EXIF/GPS metadata, and save them as JPG, PNG, WebP or AVIF (browsers can't show iPhone HEIC files).
2. Put them in `src/holiday-book/photos/`.
3. Edit `src/holiday-book/bookData.js`, which holds the title, labels, captions, and each photo's filename and pixel size.

The build fails if `bookData.js` names a photo that isn't in the folder. This repository and site are public, so anyone can see photos committed here.

## Deployment

This site automatically deploys to GitHub Pages when you push to the main branch.

Make sure GitHub Pages is enabled in your repository settings:

1. Go to Settings > Pages
2. Set Source to "GitHub Actions"

## Technologies

- React 18
- React Router DOM
- Vite
- marked (lightweight markdown parser)
- DOMPurify (sanitization)
- GitHub Pages

## License

MIT
