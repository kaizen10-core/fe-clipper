import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useAuth } from "../contexts/AuthContext";

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Settings</CardTitle>
            <CardDescription>Manage your account settings and preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Account Information</h3>
              {user && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Email:</span> {user.email}
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Preferences</h3>
              <p className="text-sm text-muted-foreground">
                Settings and preferences will be available here.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

