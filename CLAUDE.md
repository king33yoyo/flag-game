# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Development Servers
```bash
npm run dev:h5     # Start H5 development server on port 3000
npm run dev:mp     # Start WeChat Mini Program development
npm run dev:app    # Start App development
```

### Building
```bash
npm run build:h5   # Build for H5 platform
npm run build:mp   # Build for WeChat Mini Program
npm run build:app  # Build for App platform
```

### Code Quality
```bash
npm run type-check  # Run TypeScript type checking
npm run lint        # Run ESLint with auto-fix
```

## Architecture Overview

This is a uniapp scaffold built with Vue3 + TypeScript + Vite, supporting multi-platform development (H5, Mini Programs, App).

### Core Technology Stack
- **Framework**: Vue3 Composition API with `<script setup>` syntax
- **Language**: TypeScript with full type safety
- **Build Tool**: Vite with custom uniapp plugin
- **Styling**: SCSS with global variables and automatic imports
- **State Management**: Vue3 reactivity system (no external state management library)

### Project Structure
- `src/pages/` - Page components (each page in its own folder with `index.vue`)
- `src/components/` - Reusable Vue components using Composition API
- `src/utils/` - Utility functions split by purpose
- `src/styles/variables.scss` - Global SCSS variables (automatically imported)
- `src/static/` - Static assets (images, etc.)

### Key Architectural Patterns

#### Page Development
- Pages follow file-based routing defined in `src/pages.json`
- Each page must be registered in `pages.json` with its path and navigation config
- Use `<script setup>` syntax for better TypeScript inference
- Pages support lifecycle hooks like `onShow()`, `onPullDownRefresh()`

#### Component System
- Components use Vue3 Composition API exclusively
- Props are defined using TypeScript interfaces
- Emits are properly typed with TypeScript
- Components are self-contained with scoped styles

#### Request Handling
- Centralized request utilities in `src/utils/request.ts`
- Built-in loading states and error handling
- Supports GET, POST, PUT, DELETE with TypeScript generics
- Automatic response parsing and error code handling
- File upload support with progress tracking

#### Utility Functions
- `common.ts`: Time formatting, debounce/throttle, deep clone, platform detection
- `request.ts`: HTTP request wrapper with loading/error states
- All utilities are properly typed and exported from `index.ts`

#### Styling System
- SCSS preprocessor with automatic variable import
- Global design tokens in `variables.scss` (colors, spacing, typography)
- Component-scoped styles using Vue SFC `<style scoped>`
- Responsive design considerations for multiple platforms

### Platform-Specific Considerations

#### Multi-Platform Support
- Single codebase compiles to H5, WeChat Mini Program, Alipay Mini Program, Baidu Mini Program, and native App
- Platform-specific code can use conditional compilation with `#ifdef` directives
- Different platform configurations in `src/manifest.json`

#### TypeScript Configuration
- Strict TypeScript mode enabled
- Path aliases configured for clean imports (`@/`, `@components/`, etc.)
- Vue component type support through `vue-tsc`

#### Development Environment
- Vite dev server with HMR (port 3000)
- ESLint with Vue3 and TypeScript rules
- Automatic TypeScript compilation and type checking

### Common Development Patterns

#### Creating New Pages
1. Create folder in `src/pages/` (e.g., `user/profile/`)
2. Create `index.vue` with proper Vue3 Composition API structure
3. Add page configuration to `src/pages.json`
4. Add to tab bar if needed (for main navigation)

#### API Integration
```typescript
import { get, post } from '@/utils/request'

const data = await get<TResponse>('/api/endpoint', params)
const result = await post<TResponse>('/api/endpoint', payload)
```

#### Component Development
```typescript
interface Props {
  title: string
  type?: 'primary' | 'secondary'
}

const props = defineProps<Props>()
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
```

#### Styling Guidelines
- Use SCSS variables from `variables.scss` for consistency
- Follow BEM naming convention for classes
- Use scoped styles to prevent conflicts
- Consider platform-specific styles with conditional compilation

### Environment Configuration
- Development variables in `.env`
- Production variables in `.env.production`
- Access via `import.meta.env.VITE_*` in code