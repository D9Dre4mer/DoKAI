# DoKAI Installation Guide

Quick start guide for setting up DoKAI on a new machine.

## Quick Install

```bash
# 1. Ensure Node.js 18+ is installed
node --version

# 2. Clone and navigate to project
cd DoKAI

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

Visit `http://localhost:5173` to see the application.

## Detailed Requirements

See [REQUIREMENTS.md](./REQUIREMENTS.md) for:
- System prerequisites
- Detailed installation steps
- Troubleshooting guide
- Platform-specific notes

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Need Help?

1. Check [REQUIREMENTS.md](./REQUIREMENTS.md) for troubleshooting
2. Ensure Node.js version is 18.0.0 or higher
3. Try clearing cache: `npm cache clean --force`
