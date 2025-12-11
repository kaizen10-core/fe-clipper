import { useAuth } from "../contexts/AuthContext";

export function HomePage() {
  const { isAuthenticated } = useAuth();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome</h1>
          <p className="text-muted-foreground">
            This is the home page. You're successfully authenticated!
          </p>
        </div>
      </div>
    </div>
  );
}

