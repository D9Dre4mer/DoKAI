# DoKAI

DoKAI is a modern web application for managing legal contracts and business reports with an intuitive mindmap visualization interface.

## Features

- **Mindmap Visualization**: Interactive horizontal graph showing relationships between projects and documents
- **Drag-to-Create**: Create new contracts, reports, or projects by dragging from project nodes
- **Double-Click Creation**: Quick access to creation menu by double-clicking project nodes
- **Dark Mode**: Fully supported dark theme with "Forest Green" accent color
- **Document Management**: Organize contracts and reports within projects
- **AI-Powered Generation**: Simulated AI drafting process with visual feedback
- **Integrated Editor**: Built-in document editor for refining drafts

## Tech Stack

- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Visualization**: React Flow
- **Utilities**: clsx, tailwind-merge

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

- `src/App.tsx` - Main application layout with sidebar and routing
- `src/components/Sidebar.tsx` - Left-hand navigation panel with project tree
- `src/components/MindmapView.tsx` - Horizontal visualization of projects and documents
- `src/components/DocumentCreator.tsx` - Wizard for creating new documents
- `src/components/Generator.tsx` - AI generation simulation
- `src/components/Editor.tsx` - Document editing interface
- `src/components/ui/` - Reusable UI components

## Usage

### Creating Documents

**Method 1: Drag-to-Create**
1. Drag from the green handle on the right side of a project node
2. Drop onto an empty area of the canvas
3. Select "Contract", "Report", or "New Project" from the menu

**Method 2: Double-Click**
1. Double-click on any project node
2. Select the type of item to create from the menu

### Navigation

- Use the sidebar to browse projects and documents
- Click "Mindmap Overview" to see all projects
- Click on a project to view only that project's documents
- Click on a document to open it in the editor

## License

MIT
