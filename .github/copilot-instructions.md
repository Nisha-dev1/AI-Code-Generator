# AI Component Generator - Copilot Instructions

## Project Overview
A React + Vite web app that generates UI components using Google's Gemini API. Users describe components in natural language, select a framework (HTML/CSS, Tailwind, Bootstrap), and the AI generates production-ready code with a live preview.

## Architecture & Key Flows

### Main Data Flow
1. **Home.jsx** (core page) → User enters prompt + selects framework
2. **Google Gemini API** (`@google/genai`) → Generates component code
3. **Editor & Preview tabs** → Display generated code (Monaco Editor) and live iframe preview
4. **Download/Copy utilities** → Export as HTML file or clipboard

### Component Structure
- **App.jsx** - Router setup (React Router v7) with /profile and * (catch-all) routes
- **Home.jsx** - Main generator interface with dual-pane layout (input left, preview right)
- **Navbar.jsx** - Global navigation with theme toggle, profile link, settings dropdown
- **Profile.jsx** - Placeholder user profile page

### Critical Implementation Details
- **API Integration**: Gemini API key stored in `import.meta.env.VITE_GEMINI_API_KEY` (env var)
- **Code Extraction**: Uses regex to parse Gemini's markdown-fenced response: `/```(?:\w+)?\n?([\s\S]*?)```/`
- **Responsive Layout**: `grid-cols-1 lg:grid-cols-2` for mobile/desktop via Tailwind
- **State Management**: Minimal (React hooks only) - prompt, framework selection, code, loading, tab switching
- **Preview Rendering**: `<iframe srcDoc={code}>` for safe HTML/CSS/JS execution

## Development Workflow

### Essential Commands
```bash
npm run dev        # Start Vite dev server (HMR enabled)
npm run build      # Production build to dist/
npm run lint       # Run ESLint on src/**/*.{js,jsx}
npm run preview    # Preview production build locally
```

### Key Dependencies
- **React 19.1** with React Router 7.9 for routing
- **Vite 7.1** for fast builds and dev server
- **Tailwind CSS 3.4** with `@tailwindcss/vite` plugin for styling
- **Monaco Editor** (`@monaco-editor/react`) for code display
- **React Select** for framework dropdown with dark-mode styled options
- **React Toastify** for toast notifications
- **React Icons** for UI icons

### Environment Setup
- Create `.env.local` with `VITE_GEMINI_API_KEY=your_api_key`
- Vite exposes env vars via `import.meta.env.VITE_*` (not process.env)

## Code Patterns & Conventions

### Styling
- **Tailwind-first**: Use utility classes; avoid inline styles (exceptions: react-select theme overrides)
- **Dark mode**: Applied globally via `document.documentElement.classList` in Navbar
- **Color palette**: Dark theme with purples (#purple-500/600) for CTAs, grays for text
- **Component spacing**: Consistent px-6/px-16 padding in grid layouts, mt-5/mt-3 for vertical rhythm

### State Management
- **Hooks pattern**: `useState` for local component state; no context/redux needed currently
- **Loading states**: Boolean flags (loading, outputScreen) with spinner feedback via ClipLoader
- **Tab switching**: Controlled component pattern with onClick handlers

### Error Handling
- **API errors**: Wrapped in try-catch; toast.error() for user feedback
- **Validation**: Check `!prompt.trim()` before API calls; toast warnings for empty inputs
- **Copy/Download**: Verify `code.trim()` exists before executing

### Generated Code Standards
- Prompts require frameworks to generate **single HTML file** (no external imports)
- Regex extraction handles markdown code blocks with optional language tags
- Generated code runs in iframe sandbox via srcDoc attribute

## Integration Points

### Gemini API Usage
- **Model**: `gemini-2.5-flash` (latest)
- **Endpoint**: `ai.models.generateContent()`
- **Prompt engineering**: System message emphasizes "modern, animated, responsive" UI with **no explanations, only code**

### External Libraries
- **react-toastify**: Notifications appear on screen; no custom toast wrappers
- **react-select**: Styled with Tailwind-compatible theme object (backgroundColor, colors, padding)
- **react-icons**: Icons imported individually (e.g., `BsStars`, `FaUser`) to enable tree-shaking

## Known Issues & TODOs
- Route path has typo: `/profil e` (space in URL) - fix to `/profile`
- Profile page is placeholder; awaiting implementation
- Settings dropdown in Navbar is UI-only; no backend
- No error recovery for malformed code generation
- No code validation before preview iframe execution

## Common Tasks

### Adding a New Page
1. Create file in `src/pages/NewPage.jsx`
2. Import in App.jsx
3. Add route: `<Route path="/newpage" element={<NewPage />} />`
4. Use `useNavigate()` from react-router-dom for navigation

### Modifying Generated Code Extraction
Update the regex and `extractCode()` function in Home.jsx if Gemini response format changes.

### Styling New Components
Use Tailwind utility classes matching the existing dark palette (bg-[#141319], text-gray-400, etc.).

## Quick Debugging
- Check `import.meta.env.VITE_GEMINI_API_KEY` is loaded (browser console)
- Monitor iframe content with `srcDoc` logging in React DevTools
- Test markdown extraction with sample API responses in browser console
