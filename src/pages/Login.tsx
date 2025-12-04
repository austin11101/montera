import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield, ShoppingBag, User, LogIn, AlertCircle } from "lucide-react";
import monterraLogo from "@/assets/monterra-logo.png";

interface LoginCredentials {
  username: string;
  password: string;
  dashboard: "admin" | "buyer" | "seller";
}

const validCredentials: LoginCredentials[] = [
  { username: "Iceadmin", password: "ice2025", dashboard: "admin" },
  { username: "Iceseller", password: "ice2025", dashboard: "seller" },
  { username: "Icebuyer", password: "ice2025", dashboard: "buyer" },
];

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const credential = validCredentials.find(
        (cred) =>
          cred.username.toLowerCase() === username.trim().toLowerCase() &&
          cred.password === password
      );

      if (credential) {
        // Store login state
        sessionStorage.setItem("isAuthenticated", "true");
        sessionStorage.setItem("userRole", credential.dashboard);
        sessionStorage.setItem("username", credential.username);

        // Redirect to appropriate dashboard
        navigate(`/${credential.dashboard}`);
      } else {
        setError("Invalid username or password. Please try again.");
      }
      setIsLoading(false);
    }, 300);
  };

  const getDashboardInfo = (dashboard: "admin" | "buyer" | "seller") => {
    switch (dashboard) {
      case "admin":
        return {
          icon: Shield,
          title: "Admin Dashboard",
          description: "Manage KYC, listings, escrow, and disputes",
        };
      case "buyer":
        return {
          icon: ShoppingBag,
          title: "Buyer Dashboard",
          description: "Browse listings and manage trades",
        };
      case "seller":
        return {
          icon: User,
          title: "Seller Dashboard",
          description: "Manage listings and track orders",
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Info */}
        <div className="hidden md:block space-y-8">
          <div className="flex items-center gap-4">
            <img
              src={monterraLogo}
              alt="Monterra Logo"
              className="h-16 w-16"
            />
            <div>
              <h1 className="text-4xl font-bold text-foreground">Monterra</h1>
              <p className="text-lg text-muted-foreground">
                Critical Minerals Marketplace
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xl font-semibold text-foreground">
              Access your dashboard
            </p>
            <p className="text-muted-foreground">
              Log in to manage your critical minerals trading operations
            </p>
          </div>

          <div className="grid gap-4">
            {validCredentials.map((cred) => {
              const info = getDashboardInfo(cred.dashboard);
              const Icon = info.icon;
              return (
                <div
                  key={cred.dashboard}
                  className="flex items-center gap-4 p-4 rounded-lg border bg-card"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{info.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {info.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="font-mono">{cred.username}</span> /{" "}
                      <span className="font-mono">{cred.password}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side - Login Form */}
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-2 text-center">
            <div className="flex justify-center mb-4">
              <img
                src={monterraLogo}
                alt="Monterra Logo"
                className="h-12 w-12"
              />
            </div>
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription>
              Sign in to your Monterra account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={isLoading}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="h-11"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Signing in..."
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>

              {/* Demo Credentials */}
              <div className="pt-4 border-t">
                <p className="text-xs text-center text-muted-foreground mb-3">
                  Demo Credentials:
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center p-2 rounded bg-muted">
                    <span className="font-medium">Admin:</span>
                    <code className="text-primary">Iceadmin / ice2025</code>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-muted">
                    <span className="font-medium">Seller:</span>
                    <code className="text-primary">Iceseller / ice2025</code>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-muted">
                    <span className="font-medium">Buyer:</span>
                    <code className="text-primary">Icebuyer / ice2025</code>
                  </div>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;

