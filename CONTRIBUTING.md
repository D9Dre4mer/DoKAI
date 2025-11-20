# Contributing to DoKAI

Thank you for your interest in contributing to DoKAI!

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Start development server: `npm run dev`

## Code Style

- Follow TypeScript best practices
- Use functional components with hooks
- Follow existing code formatting (ESLint + Prettier)
- Write meaningful commit messages

## Project Structure

```
DoKAI/
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── Sidebar.tsx   # Navigation sidebar
│   │   ├── MindmapView.tsx # Mindmap visualization
│   │   └── ...
│   ├── App.tsx           # Main application
│   └── main.tsx          # Entry point
├── public/               # Static assets
└── ...
```

## Making Changes

1. **Code Quality**
   - Run linter: `npm run lint`
   - Fix TypeScript errors: `npm run build`
   - Test in both light and dark modes

2. **Testing**
   - Test all features manually
   - Verify responsive design
   - Check browser compatibility

3. **Commit Guidelines**
   ```
   feat: Add new feature
   fix: Fix bug
   docs: Update documentation
   style: Format code
   refactor: Refactor code
   test: Add tests
   ```

## Pull Request Process

1. Update README.md if needed
2. Ensure all checks pass
3. Request review from maintainers
4. Address feedback promptly

## Questions?

Open an issue for discussion before making large changes.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
