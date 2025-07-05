# Frontend Documentation - React Solver UI

## Overview
The frontend is a modern React TypeScript application that provides an intuitive interface for solving LeetCode problems using AI. It communicates with the Spring Boot backend to process problem descriptions and display generated solutions.

## Technology Stack

### Core Technologies
- **React 18.2.0** - Modern JavaScript library for building user interfaces
- **TypeScript 4.9.0** - Adds static type checking to JavaScript for better development experience
- **React Scripts 5.0.1** - Build tooling and development server for React applications

### UI Framework & Styling
- **Tailwind CSS 2.2.19** - Utility-first CSS framework for rapid UI development
- **Google Fonts (Inter)** - Modern, clean typography
- **Custom CSS** - Additional styling for specific components

### Development Tools
- **React DOM 18.2.0** - React package for working with the DOM
- **Web Vitals 2.1.0** - Library for measuring real user performance metrics
- **ESLint** - Code linting and quality assurance
- **Jest** - Testing framework (included with React Scripts)

## Project Structure

```
frontend/react-solver-ui/
├── public/
│   └── index.html              # Main HTML template
├── src/
│   ├── components/
│   │   ├── ProblemSolver.tsx   # Input form for problem details
│   │   └── SolutionDisplay.tsx # Display component for AI solutions
│   ├── App.tsx                 # Main application component
│   ├── index.tsx              # Application entry point
│   ├── index.css              # Global styles and Tailwind imports
│   └── react-app-env.d.ts     # TypeScript environment declarations
├── package.json               # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── Dockerfile                # Container configuration
└── README.md                 # Project documentation
```

## Component Architecture

### App.tsx (Main Component)
- **Purpose**: Root component that manages application state and coordinates between child components
- **State Management**:
  - `solution`: Stores the AI-generated solution response
  - `loading`: Boolean flag for loading states
  - `error`: Error message handling
- **Key Functions**:
  - `handleSolve()`: Async function that communicates with backend API
  - Error handling and user feedback
  - State coordination between components

### ProblemSolver.tsx (Input Component)
- **Purpose**: User input interface for LeetCode problems
- **Features**:
  - Dual input options: URL/ID or detailed description
  - Form validation and user guidance
  - Loading state management
  - Responsive design with Tailwind CSS
- **Props Interface**:
  ```typescript
  interface ProblemSolverProps {
    onSolve: (problemDetails: any) => void;
    loading: boolean;
  }
  ```

### SolutionDisplay.tsx (Output Component)
- **Purpose**: Displays AI-generated solutions with rich formatting
- **Features**:
  - Syntax-highlighted code display
  - Copy-to-clipboard functionality
  - Detailed explanations with HTML rendering
  - Time and space complexity analysis
- **Props Interface**:
  ```typescript
  interface SolutionDisplayProps {
    solution: {
      code: string;
      explanation: string;
      complexityAnalysis: string;
    } | null;
  }
  ```

## Key Features

### 1. Responsive Design
- Mobile-first approach using Tailwind CSS
- Flexible grid layouts and responsive typography
- Cross-device compatibility

### 2. Type Safety
- Full TypeScript implementation
- Strict type checking enabled
- Interface definitions for all props and state

### 3. User Experience
- Loading states and progress indicators
- Error handling with user-friendly messages
- Copy-to-clipboard functionality
- Clean, intuitive interface design

### 4. API Integration
- RESTful communication with Spring Boot backend
- Proxy configuration for development (port 3000 → 8080)
- JSON request/response handling
- Error response processing

## Configuration Files

### package.json
```json
{
  "name": "frontend",
  "proxy": "http://localhost:8080",
  "dependencies": {
    "react": "^18.2.0",
    "typescript": "^4.9.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test"
  }
}
```

### tsconfig.json
- Configured for modern JavaScript (ES6+)
- Strict type checking enabled
- JSX support with React 18
- Module resolution for Node.js

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Development Workflow

### Local Development
1. **Install Dependencies**: `npm install`
2. **Start Development Server**: `npm start`
3. **Access Application**: http://localhost:3000
4. **Backend Communication**: Proxied to http://localhost:8080

### Build Process
1. **Production Build**: `npm run build`
2. **Output**: Optimized static files in `build/` directory
3. **Deployment**: Serve static files with any web server

### Docker Development
1. **Build Image**: `docker build -t react-solver-ui .`
2. **Run Container**: `docker run -p 3000:3000 react-solver-ui`

## API Communication

### Endpoint Integration
- **Backend URL**: `http://localhost:8080/api/solve`
- **Method**: POST
- **Content-Type**: application/json
- **Request Body**:
  ```json
  {
    "problemUrl": "string",
    "problemDescription": "string"
  }
  ```
- **Response Format**:
  ```json
  {
    "code": "string",
    "explanation": "string",
    "complexityAnalysis": "string"
  }
  ```

### Error Handling
- Network error detection
- HTTP status code validation
- User-friendly error messages
- Graceful fallback states

## Styling Architecture

### Tailwind CSS Classes
- **Layout**: `flex`, `grid`, `container`, `mx-auto`
- **Spacing**: `p-4`, `m-8`, `space-y-6`
- **Colors**: `bg-purple-600`, `text-gray-900`, `border-gray-200`
- **Typography**: `text-3xl`, `font-bold`, `leading-relaxed`
- **Effects**: `shadow-xl`, `rounded-lg`, `hover:scale-105`

### Custom Styles
- Google Fonts integration
- Gradient backgrounds
- Smooth transitions and animations
- Responsive breakpoints

## Performance Considerations

### Optimization Features
- React 18 concurrent features
- Code splitting with React.lazy (ready for implementation)
- Memoization opportunities with React.memo
- Bundle size optimization with tree shaking

### Best Practices
- TypeScript for compile-time error detection
- ESLint for code quality
- Proper component separation
- Efficient state management

## Future Enhancements

### Planned Features
- User authentication integration
- Problem history and favorites
- Multiple programming language support
- Advanced filtering and search
- Real-time collaboration features

### Technical Improvements
- State management with Redux Toolkit
- React Query for API caching
- Component testing with React Testing Library
- Storybook for component documentation
- Progressive Web App (PWA) capabilities

## Troubleshooting

### Common Issues
1. **Port Conflicts**: Ensure port 3000 is available
2. **Proxy Issues**: Verify backend is running on port 8080
3. **TypeScript Errors**: Check type definitions and imports
4. **Build Failures**: Clear node_modules and reinstall dependencies

### Debug Commands
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for outdated packages
npm outdated

# Run with verbose logging
npm start --verbose
```

This documentation provides a comprehensive overview of the frontend architecture, making it easy for new developers to understand and contribute to the project.