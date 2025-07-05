# Backend Documentation - Java AI Solver

## Overview
The backend is a Spring Boot application that provides RESTful APIs for solving LeetCode problems using AI. It integrates with Google's Gemini API to generate intelligent solutions, explanations, and complexity analysis for programming problems.

## Technology Stack

### Core Technologies
- **Java 17** - Modern Java LTS version with enhanced features
- **Spring Boot 3.2.5** - Enterprise-grade framework for rapid application development
- **Maven 3.9+** - Dependency management and build automation tool

### Spring Framework Components
- **Spring Web** - RESTful web services and MVC architecture
- **Spring Boot Starter Web** - Auto-configuration for web applications
- **Spring Boot DevTools** - Development-time features (hot reload, debugging)
- **Spring Boot Test** - Comprehensive testing framework integration

### External Dependencies
- **Lombok 1.18.30** - Boilerplate code reduction through annotations
- **Jackson Databind** - JSON serialization/deserialization
- **Java HTTP Client** - Built-in HTTP client for external API calls
- **SLF4J + Logback** - Logging framework (included with Spring Boot)

### AI Integration
- **Google Gemini 2.0 Flash API** - Large Language Model for code generation
- **Custom RAG Implementation** - Retrieval-Augmented Generation patterns

## Project Structure

```
backend/java-ai-solver/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/leetcode/solver/
│   │   │       ├── LeetcodeAiSolverApplication.java    # Main application class
│   │   │       ├── config/
│   │   │       │   └── AppConfig.java                  # CORS and web configuration
│   │   │       ├── controller/
│   │   │       │   └── SolverController.java           # REST API endpoints
│   │   │       ├── model/
│   │   │       │   ├── ProblemRequest.java             # Request DTO
│   │   │       │   └── SolutionResponse.java           # Response DTO
│   │   │       └── service/
│   │   │           └── AISolverService.java            # Business logic & AI integration
│   │   └── resources/
│   │       └── application.properties                  # Configuration properties
│   └── test/
│       └── java/
│           └── com/example/leetcode/solver/            # Test classes
├── target/                                             # Maven build output
├── pom.xml                                            # Maven configuration
├── DockerFile                                         # Container configuration
└── README.md                                          # Project documentation
```

## Core Components Architecture

### 1. Main Application Class
**File**: `LeetcodeAiSolverApplication.java`

```java
package com.example.leetcode.solver;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class LeetcodeAiSolverApplication {
    public static void main(String[] args) {
        SpringApplication.run(LeetcodeAiSolverApplication.class, args);
    }
}
```

**Purpose**: Bootstrap class that initializes the Spring Boot application
**Key Features**:
- `@SpringBootApplication`: Combines `@Configuration`, `@EnableAutoConfiguration`, and `@ComponentScan`
- Auto-configuration for web server, JSON processing, and dependency injection
- Component scanning for all classes in the package hierarchy

### 2. REST Controller Layer
**File**: `SolverController.java`

```java
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class SolverController {
    
    @Autowired
    private AISolverService aiSolverService;
    
    @PostMapping("/solve")
    public ResponseEntity<?> solveProblem(@RequestBody ProblemRequest request) {
        // Implementation details
    }
}
```

**Purpose**: Handles HTTP requests and responses for the API endpoints
**Key Features**:
- `@RestController`: Combines `@Controller` and `@ResponseBody` for RESTful services
- `@RequestMapping("/api")`: Base URL mapping for all endpoints
- `@CrossOrigin`: Enables CORS for frontend communication
- `@PostMapping("/solve")`: Maps HTTP POST requests to the solve endpoint
- `@RequestBody`: Automatically deserializes JSON request body to Java object
- `ResponseEntity<?>`: Provides full control over HTTP response (status, headers, body)

**API Endpoint Details**:
- **URL**: `POST /api/solve`
- **Request Body**: JSON containing problem URL or description
- **Response**: JSON with generated code, explanation, and complexity analysis
- **Error Handling**: Returns appropriate HTTP status codes with error messages

### 3. Service Layer
**File**: `AISolverService.java`

```java
@Service
public class AISolverService {
    
    @Value("${gemini.api.key}")
    private String geminiApiKey;
    
    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    public SolutionResponse generateSolution(String problemDescription) throws Exception {
        // AI integration implementation
    }
}
```

**Purpose**: Contains business logic and external API integration
**Key Features**:
- `@Service`: Marks class as a service component for dependency injection
- `@Value("${gemini.api.key}")`: Injects configuration property value
- **HttpClient**: Java 11+ built-in HTTP client for API calls
- **ObjectMapper**: Jackson library for JSON processing
- **RAG Pattern**: Implements conceptual Retrieval-Augmented Generation

**AI Integration Process**:
1. **Prompt Engineering**: Constructs detailed prompts for optimal AI responses
2. **API Communication**: Sends HTTP requests to Gemini API
3. **Response Processing**: Parses and extracts structured information
4. **Error Handling**: Manages API failures and timeouts

### 4. Data Transfer Objects (DTOs)
**Files**: `ProblemRequest.java`, `SolutionResponse.java`

```java
// ProblemRequest.java
@Data
public class ProblemRequest {
    private String problemUrl;
    private String problemDescription;
}

// SolutionResponse.java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SolutionResponse {
    private String code;
    private String explanation;
    private String complexityAnalysis;
}
```

**Purpose**: Define data structures for API communication
**Key Features**:
- `@Data`: Lombok annotation generating getters, setters, toString, equals, hashCode
- `@NoArgsConstructor`: Generates default constructor
- `@AllArgsConstructor`: Generates constructor with all fields
- **Type Safety**: Ensures proper data validation and serialization

### 5. Configuration Layer
**File**: `AppConfig.java`

```java
@Configuration
public class AppConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

**Purpose**: Configures cross-cutting concerns and web-specific settings
**Key Features**:
- `@Configuration`: Marks class as a source of bean definitions
- `WebMvcConfigurer`: Interface for customizing Spring MVC configuration
- **CORS Configuration**: Enables cross-origin requests from frontend
- **Security Settings**: Configures allowed origins, methods, and headers

## Dependency Management (pom.xml)

### Parent Configuration
```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.5</version>
    <relativePath/>
</parent>
```

**Purpose**: Inherits Spring Boot's dependency management and plugin configuration
**Benefits**: Automatic version management, common plugin configurations, dependency resolution

### Key Dependencies

#### Core Spring Boot Dependencies
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```
- **Purpose**: Web application starter with embedded Tomcat
- **Includes**: Spring MVC, Jackson, Validation, Embedded Tomcat
- **Auto-configuration**: Automatic setup of web server and JSON processing

#### Development Tools
```xml
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>
```
- **Purpose**: Reduces boilerplate code through annotations
- **Features**: `@Data`, `@Getter`, `@Setter`, `@NoArgsConstructor`, `@AllArgsConstructor`
- **Compile-time**: Generates code during compilation, not runtime

#### JSON Processing
```xml
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
</dependency>
```
- **Purpose**: JSON serialization and deserialization
- **Features**: Object mapping, custom serializers, date handling
- **Integration**: Automatic integration with Spring Boot's web layer

#### Testing Framework
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>
```
- **Purpose**: Comprehensive testing support
- **Includes**: JUnit 5, Mockito, AssertJ, Hamcrest, Spring Test
- **Features**: Integration testing, mocking, test slices

### Build Configuration

#### Maven Compiler Plugin
```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-compiler-plugin</artifactId>
    <configuration>
        <annotationProcessorPaths>
            <path>
                <groupId>org.projectlombok</groupId>
                <artifactId>lombok</artifactId>
                <version>1.18.30</version>
            </path>
        </annotationProcessorPaths>
    </configuration>
</plugin>
```

**Purpose**: Configures Java compilation with annotation processing
**Features**: Lombok annotation processing, Java 17 compilation, incremental compilation

#### Spring Boot Maven Plugin
```xml
<plugin>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-maven-plugin</artifactId>
    <configuration>
        <excludes>
            <exclude>
                <groupId>org.projectlombok</groupId>
                <artifactId>lombok</artifactId>
            </exclude>
        </excludes>
    </configuration>
</plugin>
```

**Purpose**: Creates executable JAR files and provides development features
**Features**: Fat JAR creation, development server, build info generation

## Configuration Management

### Application Properties
**File**: `application.properties`

```properties
# Server Configuration
server.port=8080

# Gemini API Configuration
gemini.api.key=your_api_key_here

# Logging Configuration
logging.level.com.example.leetcode.solver=DEBUG
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n

# Database Configuration (Optional)
# spring.datasource.url=jdbc:postgresql://localhost:5432/leetcode_solver_db
# spring.datasource.username=user
# spring.datasource.password=password
# spring.jpa.hibernate.ddl-auto=update
```

**Configuration Categories**:
- **Server Settings**: Port, context path, SSL configuration
- **External APIs**: API keys, endpoints, timeout settings
- **Logging**: Log levels, patterns, file output
- **Database**: Connection strings, JPA settings (for future use)

### Environment-Specific Configuration
```properties
# Development (application-dev.properties)
logging.level.root=DEBUG
gemini.api.key=${GEMINI_API_KEY:default_dev_key}

# Production (application-prod.properties)
logging.level.root=WARN
gemini.api.key=${GEMINI_API_KEY}
server.port=${PORT:8080}
```

## API Documentation

### Endpoint: POST /api/solve

#### Request Format
```json
{
    "problemUrl": "https://leetcode.com/problems/two-sum/",
    "problemDescription": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target."
}
```

#### Response Format
```json
{
    "code": "public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Implementation\n    }\n}",
    "explanation": "## Approach\n\nThis solution uses a hash map to store...",
    "complexityAnalysis": "**Time Complexity:** O(n)\n**Space Complexity:** O(n)"
}
```

#### Error Response Format
```json
{
    "timestamp": "2025-01-05T12:00:00.000+00:00",
    "status": 400,
    "error": "Bad Request",
    "message": "Problem URL/ID or Problem Description must be provided.",
    "path": "/api/solve"
}
```

## Development Workflow

### Local Development Setup
```bash
# Clone the repository
git clone <repository-url>
cd backend/java-ai-solver

# Install dependencies
mvn clean install

# Set environment variables
export GEMINI_API_KEY=your_actual_api_key

# Run the application
mvn spring-boot:run

# Alternative: Run with specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Build Process
```bash
# Clean build
mvn clean compile

# Run tests
mvn test

# Package application
mvn package

# Skip tests during build
mvn package -DskipTests

# Create executable JAR
mvn clean install
```

### Running the Application
```bash
# Using Maven
mvn spring-boot:run

# Using Java directly
java -jar target/java-ai-solver-0.0.1-SNAPSHOT.jar

# With environment variables
GEMINI_API_KEY=your_key java -jar target/java-ai-solver-0.0.1-SNAPSHOT.jar

# With specific profile
java -jar -Dspring.profiles.active=prod target/java-ai-solver-0.0.1-SNAPSHOT.jar
```

## Testing Strategy

### Unit Testing
```java
@ExtendWith(MockitoExtension.class)
class AISolverServiceTest {
    
    @Mock
    private HttpClient httpClient;
    
    @InjectMocks
    private AISolverService aiSolverService;
    
    @Test
    void testGenerateSolution() {
        // Test implementation
    }
}
```

### Integration Testing
```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestPropertySource(locations = "classpath:application-test.properties")
class SolverControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Test
    void testSolveEndpoint() {
        // Integration test implementation
    }
}
```

### Test Categories
- **Unit Tests**: Service layer logic, utility methods
- **Integration Tests**: API endpoints, database operations
- **Contract Tests**: External API interactions
- **Performance Tests**: Load testing, response time validation

## Containerization

### Docker Configuration
**File**: `DockerFile`

```dockerfile
# Multi-stage build for optimization
FROM openjdk:17-jdk-slim AS build
WORKDIR /app
COPY . .
RUN chmod +x mvnw
RUN ./mvnw clean install -DskipTests

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Benefits**:
- **Multi-stage Build**: Reduces final image size by ~60%
- **Security**: No build tools in production image
- **Performance**: Optimized for container orchestration

### Container Commands
```bash
# Build image
docker build -t leetcode-backend .

# Run container
docker run -p 8080:8080 -e GEMINI_API_KEY=your_key leetcode-backend

# Run with docker-compose
docker-compose up --build
```

## Security Considerations

### API Key Management
- **Environment Variables**: Store sensitive data in environment variables
- **Docker Secrets**: Use Docker secrets for container deployments
- **Cloud Secrets**: AWS Secrets Manager, Azure Key Vault for cloud deployments

### CORS Configuration
```java
@CrossOrigin(origins = {"http://localhost:3000", "https://yourdomain.com"})
```

### Input Validation
```java
@PostMapping("/solve")
public ResponseEntity<?> solveProblem(@Valid @RequestBody ProblemRequest request) {
    // Validation annotations ensure data integrity
}
```

## Performance Optimization

### HTTP Client Configuration
```java
private final HttpClient httpClient = HttpClient.newBuilder()
    .connectTimeout(Duration.ofSeconds(10))
    .build();
```

### Caching Strategy
```java
@Cacheable(value = "solutions", key = "#problemDescription.hashCode()")
public SolutionResponse generateSolution(String problemDescription) {
    // Implementation with caching
}
```

### Async Processing
```java
@Async
public CompletableFuture<SolutionResponse> generateSolutionAsync(String problemDescription) {
    // Asynchronous processing for better performance
}
```

## Monitoring and Observability

### Actuator Endpoints
```properties
# Enable health and metrics endpoints
management.endpoints.web.exposure.include=health,metrics,info
management.endpoint.health.show-details=always
```

### Logging Configuration
```java
private static final Logger logger = LoggerFactory.getLogger(AISolverService.class);

public SolutionResponse generateSolution(String problemDescription) {
    logger.info("Generating solution for problem: {}", problemDescription.substring(0, 50));
    // Implementation
}
```

### Metrics Collection
```java
@Timed(name = "solution.generation.time", description = "Time taken to generate solution")
public SolutionResponse generateSolution(String problemDescription) {
    // Implementation with timing metrics
}
```

## Future Enhancements

### Planned Features
- **Database Integration**: PostgreSQL for solution caching and user management
- **Authentication**: JWT-based user authentication and authorization
- **Rate Limiting**: API rate limiting to prevent abuse
- **Multiple AI Providers**: Support for OpenAI, Claude, and other LLMs
- **Problem Parsing**: Automatic extraction of problem details from URLs
- **Solution Validation**: Code compilation and test case validation

### Technical Improvements
- **Reactive Programming**: Spring WebFlux for better scalability
- **Microservices**: Split into multiple services (auth, solver, cache)
- **Message Queues**: Asynchronous processing with RabbitMQ/Kafka
- **API Gateway**: Centralized routing and cross-cutting concerns
- **Circuit Breaker**: Resilience patterns for external API calls

### DevOps Enhancements
- **CI/CD Pipeline**: Automated testing and deployment
- **Container Orchestration**: Kubernetes deployment with Helm charts
- **Monitoring**: Prometheus metrics and Grafana dashboards
- **Distributed Tracing**: Jaeger or Zipkin for request tracing
- **Blue-Green Deployment**: Zero-downtime deployment strategy

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill <PID>

# Or use different port
server.port=8081
```

#### Lombok Not Working
```bash
# Ensure annotation processing is enabled
mvn clean compile

# Check IDE settings for annotation processing
# IntelliJ: Settings > Build > Compiler > Annotation Processors
```

#### API Key Issues
```bash
# Verify environment variable
echo $GEMINI_API_KEY

# Check application logs
tail -f logs/application.log
```

### Debug Commands
```bash
# Enable debug logging
java -jar -Dlogging.level.com.example.leetcode.solver=DEBUG app.jar

# Profile application startup
java -jar -Dspring.profiles.active=debug app.jar

# Memory analysis
java -jar -Xmx512m -XX:+HeapDumpOnOutOfMemoryError app.jar
```

This comprehensive documentation provides everything needed for developers to understand, develop, and maintain the Spring Boot backend application effectively.