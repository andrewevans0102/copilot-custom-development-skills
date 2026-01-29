# Copilot Custom Development Skills

This project serves as a companion to my upcoming blog post "How to implement Claude-like Skills inside Microsoft Copilot" on LogRocket's Blog.

The goal is to demonstrate a way to perform similar behaviors to [Claude's Skills Feature](https://code.claude.com/docs/en/skills) in GitHub Copilot.

## Claude Skills Example

If you look at the `.claude` folder there is a skill file defined for code review. This is in line with how to utilize for use with [Claude Code](https://code.claude.com/docs/en/overview).

To test this out, install Claude Code and then at the project root start a Claude Code session with `claude` in a terminal. Then ask it to "can you do a code review of the JavaScript folder?" and it will attempt to do a Code Review of the `JavaScript` folder.

## GitHub Copilot Example

Within the `.github` folder, there are modular GitHub Copilot instructions organized by language and framework. This means that you should be able to start a Copilot session and it should automatically enforce the specified rules based on the file you're editing. I've created "hello world" style programs for .NET, Python, and TypeScript projects.

### Directory Structure

```
.github/
├── copilot-instructions.md                              # Main instructions file (always loaded)
└── instructions/                                        # Language-specific guidelines (auto-loaded by applyTo glob)
    ├── dotnet-webapi.instructions.md                    # .NET Web API guidelines → **/Dotnet/**
    └── typescript-react.instructions.md                 # TypeScript React guidelines → **/React/**
```

### How It Works

GitHub Copilot supports two types of instruction files:

1. **`copilot-instructions.md`** — The main instructions file at `.github/copilot-instructions.md`. Copilot always loads this file and applies its guidelines to every conversation.
2. **`.instructions.md` files** — Additional instruction files placed in `.github/instructions/`. Each file includes YAML frontmatter with an `applyTo` glob pattern that tells Copilot when to include it. For example:

```markdown
---
applyTo: '**/Dotnet/**'
---

# .NET Web API Guidelines
...
```

When you edit a file that matches a glob pattern (e.g., a file under `Dotnet/`), Copilot automatically loads the corresponding `.instructions.md` file alongside the main instructions. This means the language-specific guidelines are applied without you needing to reference them manually.

### Adding New Languages/Frameworks

To add instructions for a new language or framework:

1. Create a new `.instructions.md` file in `.github/instructions/` (e.g., `go-api.instructions.md`)
2. Add YAML frontmatter with an `applyTo` glob pattern matching the relevant files
3. Write your guidelines in the body of the file

Example:
```markdown
---
applyTo: '**/Go/**'
---

# Go API Guidelines
...
```

### Customization

These files can be modified to match your team's specific coding standards and preferences. The modular structure makes it easy to:

- Add new language guidelines without modifying existing files
- Update existing guidelines without affecting others
- Share guidelines across multiple repositories
- Maintain separate guidelines for different project types

### Benefits of This Structure

- **Automatic activation**: Guidelines are loaded based on the file being edited, with no manual referencing needed
- **Maintainability**: Update guidelines for one language without touching others
- **Scalability**: Add new languages by dropping in a new `.instructions.md` file
- **Clarity**: Each file focuses on a single technology
- **Reusability**: Share specific guideline files across projects
- **Team Collaboration**: Different team members can own different language guidelines

## How to run the sample applications

There is a `package.json` file at the project root that has npm scripts that can be used to run any of the sample projects easily. Just use the following for each one:
      
- `npm run start:react` - starts the React dev server                          
- `npm run build:react` - production build for React                           
- `npm run start:dotnet` - starts the .NET Web API 