---
applyTo: '**/Dotnet/**'
---

# .NET Web API Guidelines

## Architecture & Structure

- Use minimal APIs for simple endpoints, controller-based APIs for complex scenarios
- Organize code using feature folders or clean architecture layers
- Implement dependency injection for all services
- Use `Program.cs` for service registration and middleware configuration

## Best Practices

### Controllers/Endpoints

- Return `IActionResult` or `ActionResult<T>` from controller actions
- Use attribute routing with versioning: `[Route("api/v1/[controller]")]`
- Apply appropriate HTTP method attributes: `[HttpGet]`, `[HttpPost]`, etc.
- Use `[FromBody]`, `[FromQuery]`, `[FromRoute]` for explicit binding

### Models & Validation

- Use Data Annotations or FluentValidation for input validation
- Separate DTOs from domain entities
- Use records for immutable DTOs: `public record CreateUserDto(string Name, string Email);`

### Services & Repository Pattern

- Define interfaces in separate files
- Use async/await for I/O operations
- Register services with appropriate lifetimes (Scoped, Transient, Singleton)

### Error Handling

- Implement global exception handling middleware
- Use `ProblemDetails` for consistent error responses
- Log errors with structured logging (ILogger)

### Database & EF Core

- Use repository pattern or direct DbContext injection
- Always use async methods: `ToListAsync()`, `FirstOrDefaultAsync()`
- Implement migrations for schema changes
- Use `.AsNoTracking()` for read-only queries

## Code Style

```csharp
// Example service pattern
public interface IUserService
{
    Task<UserDto?> GetUserByIdAsync(int id);
    Task<IEnumerable<UserDto>> GetAllUsersAsync();
}

public class UserService : IUserService
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<UserService> _logger;

    public UserService(ApplicationDbContext context, ILogger<UserService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<UserDto?> GetUserByIdAsync(int id)
    {
        return await _context.Users
            .AsNoTracking()
            .Where(u => u.Id == id)
            .Select(u => new UserDto(u.Id, u.Name, u.Email))
            .FirstOrDefaultAsync();
    }
}
```

## Naming Conventions

- PascalCase for classes, methods, properties
- camelCase for parameters and local variables
- Prefix interfaces with `I`
- Use meaningful names: `GetUserByIdAsync` not `GetUser`
