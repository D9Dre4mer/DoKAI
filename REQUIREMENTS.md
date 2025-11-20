# System Requirements

## Prerequisites

Before installing DoKAI, ensure your system meets the following requirements:

### Required Software

- **Node.js**: v18.0.0 or higher (LTS recommended)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **npm**: v9.0.0 or higher (comes with Node.js)
  - Verify installation: `npm --version`

### Recommended

- **Git**: For version control
  - Download from: https://git-scm.com/
  
- **Modern Web Browser**:
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd DoKAI
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`:

**Core Dependencies:**
- `react` (^19.0.0) - UI framework
- `react-dom` (^19.0.0) - React DOM rendering
- `reactflow` (^11.11.4) - Mindmap visualization
- `framer-motion` (^11.18.0) - Animations
- `lucide-react` (^0.468.0) - Icons
- `clsx` (^2.1.1) - Utility for className management
- `tailwind-merge` (^2.6.0) - Tailwind CSS class merging

**Development Dependencies:**
- `vite` (^6.0.5) - Build tool
- `typescript` (~5.6.2) - Type checking
- `tailwindcss` (^3.4.17) - CSS framework
- `@vitejs/plugin-react` (^4.3.4) - React plugin for Vite
- ESLint and related plugins - Code linting

### 3. Verify Installation

Run the development server to verify everything is working:

```bash
npm run dev
```

The application should be accessible at `http://localhost:5173`

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. Check the terminal output for the actual URL.

### Node Version Issues

If you encounter compatibility issues, use Node Version Manager (nvm):

**Windows:**
```bash
nvm install 18
nvm use 18
```

**macOS/Linux:**
```bash
nvm install 18
nvm use 18
```

### Dependency Installation Errors

If `npm install` fails:

1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   ```

3. Reinstall:
   ```bash
   npm install
   ```

### Build Errors

If the build fails:

1. Ensure all dependencies are installed
2. Check TypeScript errors: `npm run build`
3. Clear Vite cache: `rm -rf node_modules/.vite`

## Environment Variables

DoKAI does not require environment variables for basic operation. If you need to configure API endpoints or other settings in the future, create a `.env` file in the project root:

```env
# Example (not currently used)
VITE_API_URL=http://localhost:3000
```

## Development Tools (Optional)

For the best development experience, consider installing:

- **VS Code** with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

## Platform-Specific Notes

### Windows

- Use PowerShell or Command Prompt
- Git Bash is recommended for Unix-like commands

### macOS

- Xcode Command Line Tools may be required:
  ```bash
  xcode-select --install
  ```

### Linux

- Build tools may be required:
  ```bash
  sudo apt-get install build-essential  # Debian/Ubuntu
  sudo yum groupinstall "Development Tools"  # CentOS/RHEL
  ```

## Support

For issues or questions:
1. Check the [README.md](./README.md) for usage instructions
2. Review error messages in the terminal
3. Ensure all prerequisites are met
4. Check Node.js and npm versions
