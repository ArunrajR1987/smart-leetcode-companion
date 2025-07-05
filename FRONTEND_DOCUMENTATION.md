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

### Markdown Processing & Content Rendering
- **react-markdown 10.1.0** - React component for rendering Markdown content as JSX
- **remark-gfm 4.0.0** - Plugin for GitHub Flavored Markdown support (tables, strikethrough, task lists)

### Development Tools
- **React DOM 18.2.0** - React package for working with the DOM
- **Web Vitals 2.1.0** - Library for measuring real user performance metrics
- **ESLint** - Code linting and quality assurance
- **Jest** - Testing framework (included with React Scripts)
- **TypeScript 4.9.0** - Static type checking for enhanced development experience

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
├── Dockerfile                # Multi-stage container configuration
├── postcss.config.js         # PostCSS configuration for Tailwind
├── tailwind.config.js        # Tailwind CSS configuration
└── README.md                 # Project documentation

# Root level containerization
├── docker-compose.yml        # Multi-service orchestration configuration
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
- **Purpose**: Displays AI-generated solutions with rich formatting and markdown rendering
- **Features**:
  - Syntax-highlighted code display with copy functionality
  - **Markdown-powered explanations** using ReactMarkdown
  - **GitHub Flavored Markdown** support for enhanced formatting
  - Time and space complexity analysis with rich text rendering
  - Interactive content with proper link handling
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
- **Markdown Implementation**:
  ```tsx
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {solution.explanation}
  </ReactMarkdown>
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

### 4. Advanced Markdown Rendering
- **Dynamic Content Processing**: Real-time rendering of AI-generated markdown content
- **GitHub Flavored Markdown Support**: Enhanced formatting with tables, task lists, and strikethrough
- **Code Syntax Highlighting**: Proper formatting for code blocks with language detection
- **Interactive Elements**: Clickable links, formatted lists, and structured content display

### 4. API Integration
- RESTful communication with Spring Boot backend
- Proxy configuration for development (port 3000 → 8080)
- JSON request/response handling
- Error response processing

### 5. Advanced Content Rendering
- **Markdown Processing**: Dynamic rendering of AI-generated explanations and complexity analysis
- **GitHub Flavored Markdown**: Support for tables, code blocks, strikethrough, and task lists
- **Syntax Highlighting**: Code blocks with proper formatting and copy functionality
- **Rich Text Display**: HTML-safe rendering of formatted content from backend responses

## Configuration Files

### package.json
```json
{
  "name": "frontend",
  "proxy": "http://localhost:8080",
  "dependencies": {
    "react": "^18.2.0",
    "typescript": "^4.9.0",
    "react-markdown": "^10.1.0",
    "remark-gfm": "^4.0.0"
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

### Dockerfile (Multi-stage Production Build)
```dockerfile
# Stage 1: Build the React application
FROM node:18-alpine AS build

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
RUN npm install

COPY . ./

RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### docker-compose.yml (Multi-service Orchestration)
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend/react-solver-ui
      dockerfile: Dockerfile
    ports:
      - "3000:80" # Map host port 3000 to container's port 80 (Nginx)
    volumes:
      - ./frontend/react-solver-ui:/app # Mount for live development
      - /app/node_modules # Exclude node_modules from host mount
    environment:
      - NODE_ENV=development # Or production
    depends_on:
      - backend

  backend:
    build:
      context: ./backend/java-ai-solver
      dockerfile: Dockerfile
    ports:
      - "8080:8080" # Map host port 8080 to container's port 8080
    environment:
      - GEMINI_API_KEY=your_api_key_here
    depends_on:
      - frontend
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

#### Single Container (Frontend Only)
1. **Build Image**: `docker build -t react-solver-ui .`
2. **Run Container**: `docker run -p 3000:80 react-solver-ui`

#### Multi-Service with Docker Compose
1. **Start All Services**: `docker-compose up --build`
2. **Run in Background**: `docker-compose up -d`
3. **Stop Services**: `docker-compose down`
4. **View Logs**: `docker-compose logs -f frontend`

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

### Markdown Styling Integration
- **Prose Classes**: Tailwind Typography plugin compatibility
- **Code Block Styling**: Custom syntax highlighting with `bg-gray-800` and `text-white`
- **Content Spacing**: Proper margin and padding for rendered markdown elements
- **Responsive Text**: Adaptive font sizes for different screen sizes

## Library-Specific Implementation Details

### React Markdown Configuration
```tsx
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Basic implementation
<ReactMarkdown remarkPlugins={[remarkGfm]}>
  {markdownContent}
</ReactMarkdown>

// With custom styling
<div className="prose max-w-none text-gray-700 leading-relaxed">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {solution.explanation}
  </ReactMarkdown>
</div>
```

### GitHub Flavored Markdown Features
- **Tables**: Automatic table rendering with proper borders and spacing
- **Strikethrough**: `~~deleted text~~` support
- **Task Lists**: `- [x] completed task` and `- [ ] pending task`
- **Autolinks**: Automatic URL detection and linking
- **Code Fencing**: Enhanced code block support with language detection

### Syntax Examples

#### Basic Markdown Rendering
```tsx
// Simple text rendering
<ReactMarkdown>{"# Heading\n\nThis is **bold** text."}</ReactMarkdown>
```

#### Advanced GFM Features
```tsx
// Table rendering
const tableMarkdown = `
| Algorithm | Time Complexity | Space Complexity |
|-----------|----------------|------------------|
| Binary Search | O(log n) | O(1) |
| Quick Sort | O(n log n) | O(log n) |
`;

<ReactMarkdown remarkPlugins={[remarkGfm]}>
  {tableMarkdown}
</ReactMarkdown>
```

#### Task List Implementation
```tsx
// Interactive task lists
const taskList = `
## Solution Steps
- [x] Understand the problem
- [x] Design the algorithm
- [ ] Implement the solution
- [ ] Test edge cases
`;

<ReactMarkdown remarkPlugins={[remarkGfm]}>
  {taskList}
</ReactMarkdown>
```

### Performance Considerations
- **Lazy Loading**: Markdown content is only processed when needed
- **Memoization**: React.memo can be used to prevent unnecessary re-renders
- **Bundle Size**: react-markdown adds ~50KB to bundle size
- **Rendering Speed**: Client-side markdown processing is fast for typical content sizes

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

## Containerization & Deployment

### Docker Configuration Files

#### 1. Dockerfile (Multi-stage Production Build)
**Purpose**: Creates an optimized production container for the React application

**Key Features**:
- **Multi-stage Build**: Separates build and runtime environments
- **Build Stage**: Uses Node.js to compile React app with all dependencies
- **Runtime Stage**: Uses lightweight Nginx to serve static files
- **Size Optimization**: Final image only contains built assets and Nginx
- **Production Ready**: Optimized for deployment with proper caching headers

**Syntax Breakdown**:
```dockerfile
# Stage 1: Build environment
FROM node:18-alpine AS build  # Lightweight Node.js base image
WORKDIR /app                  # Set working directory
COPY package*.json ./         # Copy dependency files first (Docker layer caching)
RUN npm install               # Install dependencies
COPY . ./                     # Copy source code
RUN npm run build             # Create production build

# Stage 2: Production environment
FROM nginx:alpine             # Lightweight web server
COPY --from=build /app/build /usr/share/nginx/html  # Copy built files
EXPOSE 80                     # Expose HTTP port
CMD ["nginx", "-g", "daemon off;"]  # Start Nginx in foreground
```

**Benefits**:
- **Reduced Image Size**: ~150MB vs ~1GB for single-stage build
- **Security**: No development dependencies in production image
- **Performance**: Nginx serves static files efficiently
- **Caching**: Docker layer caching optimizes rebuild times

#### 2. docker-compose.yml (Service Orchestration)
**Purpose**: Orchestrates multiple services (frontend, backend, database) in a unified environment

**Key Features**:
- **Service Definition**: Defines frontend and backend services
- **Network Communication**: Automatic service discovery and networking
- **Environment Management**: Configurable environment variables
- **Volume Mounting**: Supports development and production workflows
- **Dependency Management**: Ensures proper service startup order

**Syntax Breakdown**:
```yaml
version: '3.8'                # Docker Compose file format version

services:
  frontend:
    build:
      context: ./frontend/react-solver-ui  # Build context path
      dockerfile: Dockerfile               # Dockerfile location
    ports:
      - "3000:80"                         # Host:Container port mapping
    volumes:
      - ./frontend/react-solver-ui:/app    # Source code mounting
      - /app/node_modules                  # Anonymous volume for node_modules
    environment:
      - NODE_ENV=development               # Environment variables
    depends_on:
      - backend                            # Service dependencies

  backend:
    build:
      context: ./backend/java-ai-solver
    ports:
      - "8080:8080"
    environment:
      - GEMINI_API_KEY=your_key_here       # API configuration
```

**Advanced Features**:
- **Health Checks**: Monitor service availability
- **Restart Policies**: Automatic service recovery
- **Resource Limits**: CPU and memory constraints
- **Networks**: Custom network configuration
- **Secrets Management**: Secure credential handling

### Container Deployment Strategies

#### Development Environment
```bash
# Start with live reload
docker-compose -f docker-compose.dev.yml up

# Build and start services
docker-compose up --build

# Scale services
docker-compose up --scale frontend=2
```

#### Production Environment
```bash
# Production build
docker-compose -f docker-compose.prod.yml up -d

# Update services
docker-compose pull && docker-compose up -d

# Monitor logs
docker-compose logs -f --tail=100
```

#### Cloud Deployment
- **AWS ECS**: Container orchestration service
- **Google Cloud Run**: Serverless container platform
- **Azure Container Instances**: Managed container service
- **Kubernetes**: Advanced orchestration with Helm charts

### Container Optimization Techniques

#### Build Optimization
```dockerfile
# Use .dockerignore to exclude unnecessary files
# Leverage multi-stage builds
# Optimize layer caching with proper COPY order
# Use specific base image tags (not 'latest')
```

#### Runtime Optimization
```yaml
# Resource limits in docker-compose
services:
  frontend:
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: '0.5'
        reservations:
          memory: 256M
          cpus: '0.25'
```

## Future Enhancements

### Planned Features
- User authentication integration
- Problem history and favorites
- Multiple programming language support
- Advanced filtering and search
- Real-time collaboration features
- **Enhanced Markdown Features**: Math equation rendering with KaTeX
- **Code Execution**: In-browser code testing and validation

### Technical Improvements
- State management with Redux Toolkit
- React Query for API caching
- Component testing with React Testing Library
- Storybook for component documentation
- Progressive Web App (PWA) capabilities
- **Advanced Markdown Processing**: Custom remark/rehype plugins for specialized content
- **Performance Optimization**: Virtual scrolling for large markdown documents
- **Accessibility**: Enhanced screen reader support for markdown content

### Container & DevOps Enhancements
- **CI/CD Pipeline**: Automated testing and deployment
- **Container Registry**: Private image storage and versioning
- **Monitoring**: Application performance monitoring with Prometheus
- **Security Scanning**: Vulnerability assessment for container images
- **Auto-scaling**: Horizontal pod autoscaling in Kubernetes
- **Blue-Green Deployment**: Zero-downtime deployment strategy

## Troubleshooting

### Common Issues
1. **Port Conflicts**: Ensure port 3000 is available
2. **Proxy Issues**: Verify backend is running on port 8080
3. **TypeScript Errors**: Check type definitions and imports
4. **Build Failures**: Clear node_modules and reinstall dependencies
5. **Markdown Rendering Issues**: Verify react-markdown and remark-gfm versions compatibility
6. **Content Not Displaying**: Check for proper markdown syntax and plugin configuration

### Debug Commands
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for outdated packages
npm outdated

# Run with verbose logging
npm start --verbose

# Test markdown rendering
npm list react-markdown remark-gfm
```

### Container Debugging
```bash
# Debug Docker build
docker build --no-cache -t react-solver-ui .

# Inspect running containers
docker ps -a
docker logs <container_id>

# Execute commands in container
docker exec -it <container_id> /bin/sh

# Debug docker-compose services
docker-compose logs frontend
docker-compose exec frontend /bin/sh

# Check service health
docker-compose ps
docker-compose top

# Clean up containers and images
docker-compose down --rmi all --volumes
docker system prune -a
```

### Markdown-Specific Troubleshooting
```tsx
// Debug markdown content
console.log('Markdown content:', solution.explanation);

// Test basic rendering
<ReactMarkdown>{"# Test Header\n\nBasic **bold** text."}</ReactMarkdown>

// Verify plugin loading
<ReactMarkdown 
  remarkPlugins={[remarkGfm]}
  components={{
    // Custom component debugging
    h1: ({children}) => {
      console.log('Rendering H1:', children);
      return <h1>{children}</h1>;
    }
  }}
>
  {content}
</ReactMarkdown>
```

This documentation provides a comprehensive overview of the frontend architecture, making it easy for new developers to understand and contribute to the project.