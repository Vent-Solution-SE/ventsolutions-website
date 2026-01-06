# VentSolutions Website

Professional ventilation services website built with React, Vite, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## 🌿 Branch Structure

This project follows a Git Flow workflow:

- **`main`** - Production-ready code. Always stable and deployable.
- **`develop`** - Development branch. All feature branches merge here first.

### Working with Branches

1. **For new features:**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   # Make your changes
   git push -u origin feature/your-feature-name
   ```

2. **For bug fixes:**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b fix/your-bug-description
   # Make your changes
   git push -u origin fix/your-bug-description
   ```

3. **Merging to develop:**
   - Create a Pull Request from your feature/fix branch to `develop`
   - After review and approval, merge the PR

4. **Releasing to production:**
   - Create a Pull Request from `develop` to `main`
   - After testing and approval, merge to `main`
   - Tag the release: `git tag -a v1.0.0 -m "Release version 1.0.0"`

## 📁 Project Structure

```
ventsolutions-website/
├── public/          # Static assets
├── src/
│   ├── assets/     # Images and media files
│   ├── components/ # React components
│   │   └── ui/     # shadcn/ui components
│   ├── hooks/      # Custom React hooks
│   ├── lib/        # Utility functions
│   └── pages/      # Page components
├── index.html
└── package.json
```

## 🎨 Development

The development server runs on `http://localhost:8080` by default.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🤝 Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Test thoroughly
4. Create a Pull Request to `develop`
5. Wait for review and approval

## 📄 License

Private project - All rights reserved
