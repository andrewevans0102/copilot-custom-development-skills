var builder = WebApplication.CreateBuilder(args);

// Add Swagger services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new()
    {
        Title = "Hello World API",
        Version = "v1",
        Description = "A simple hello world API with Swagger documentation"
    });
});

var app = builder.Build();

// Enable Swagger UI in development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "Hello World API v1");
    });
}

app.MapGet("/", () => "Hello, World!")
    .WithName("GetGreeting")
    .Produces(200, typeof(string));

app.MapGet("/hello", (string? name) => 
{
    var greeting = string.IsNullOrWhiteSpace(name) ? "hello world" : $"hello {name}";
    return greeting;
})
    .WithName("GetHello")
    .Produces(200, typeof(string));

app.MapGet("/health", () => new { status = "healthy" })
    .WithName("GetHealth")
    .Produces(200);

app.MapPost("/add", (AddNumbersRequest request) => 
{
    var sum = request.Number1 + request.Number2;
    return new { sum = sum, number1 = request.Number1, number2 = request.Number2 };
})
    .WithName("AddNumbers")
    .Produces(200)
    .WithOpenApi();

app.Run();

// Request model for adding numbers
public record AddNumbersRequest(decimal Number1, decimal Number2);
