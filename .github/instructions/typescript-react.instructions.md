---
applyTo: '**/React/**'
---

# TypeScript React Guidelines

## Architecture & Structure

- Use functional components with hooks
- Organize by feature or domain, not by file type
- Co-locate related files (component, styles, tests)
- Separate business logic from presentation

## Best Practices

### Components

- Use function components with TypeScript
- Define prop types with interfaces
- Use `React.FC` sparingly; prefer explicit return types
- Keep components small and focused
- Extract reusable logic into custom hooks

### Props & Types

- Define interfaces for all props
- Use composition over prop drilling
- Make props readonly when possible
- Use discriminated unions for variant components

### State Management

- Use `useState` for local state
- Use `useReducer` for complex state logic
- Implement Context API for global state
- Consider Zustand or Redux Toolkit for larger apps

### Hooks

- Follow rules of hooks (top-level only, React functions only)
- Create custom hooks for reusable logic
- Name custom hooks with `use` prefix
- Memoize expensive computations with `useMemo`
- Use `useCallback` for stable function references

### Performance

- Use `React.memo()` for expensive components
- Implement code splitting with `React.lazy()` and `Suspense`
- Avoid inline object/array creation in render
- Use keys properly in lists

### Error Handling

- Implement error boundaries for graceful failures
- Handle async errors in components
- Provide user feedback for errors

## Code Style

```typescript
// Example: Type-safe React component with hooks
interface UserCardProps {
  userId: number;
  onDelete?: (id: number) => void;
}

interface User {
  id: number;
  name: string;
  email: string;
}

export const UserCard = ({ userId, onDelete }: UserCardProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/users/${userId}`);

        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const handleDelete = useCallback(() => {
    if (onDelete && user) {
      onDelete(user.id);
    }
  }, [onDelete, user]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return null;

  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      {onDelete && (
        <button onClick={handleDelete}>Delete</button>
      )}
    </div>
  );
};
```

## Naming Conventions

- PascalCase for component names
- camelCase for functions, variables, and props
- Use descriptive event handler names: `handleClick`, `onSubmit`
- Prefix boolean props with `is`, `has`, `should`: `isLoading`, `hasError`

## Project Structure

```
src/
├── components/
│   ├── common/
│   └── features/
├── hooks/
├── services/
├── types/
├── utils/
└── App.tsx
```
