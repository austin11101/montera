import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, Bell, LogOut } from "lucide-react";
import monterraLogo from "@/assets/monterra-logo.png";
import { DashboardSwitcher } from "@/components/DashboardSwitcher";
import { useNavigate } from "react-router-dom";

interface AdminHeaderProps {
  adminName?: string;
  adminRole?: string;
  notificationCount?: number;
}

export const AdminHeader = ({ 
  adminName = "Sarah Chen", 
  adminRole = "Operations Manager",
  notificationCount = 3 
}: AdminHeaderProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };
  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <img 
              src={monterraLogo} 
              alt="Monterra Logo" 
              className="h-10 w-10"
            />
            <div>
              <h1 className="text-xl font-bold text-primary">Monterra</h1>
              <p className="text-sm text-muted-foreground">Critical Minerals Marketplace</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-success text-success-foreground border-success">
            Verified Admin
          </Badge>
        </div>

        <div className="flex items-center space-x-4">
          <DashboardSwitcher />
          <Button variant="ghost" size="sm" className="text-warning">
            Generate Report
          </Button>
          <Button variant="default" size="sm" className="bg-primary text-primary-foreground">
            New Listing
          </Button>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {notificationCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {notificationCount}
                </Badge>
              )}
            </Button>
            
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>

            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="bg-primary text-primary-foreground">SC</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-medium text-foreground">{adminName}</p>
                <p className="text-muted-foreground">{adminRole}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};