import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold">404</CardTitle>
          <CardDescription className="text-lg">
            Page not found
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground">
            The page you're looking for doesn't exist.
          </p>
          <div className="flex flex-col gap-2">
            <Button asChild>
              <Link to="/login">
                <Home className="w-4 h-4 mr-2" />
                Back to Login
              </Link>
            </Button>
            <div className="flex gap-2">
              <Button asChild variant="outline" className="flex-1">
                <Link to="/admin">Admin</Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to="/buyer">Buyer</Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to="/seller">Seller</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;

