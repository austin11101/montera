import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Bell, FileText, Plus, Settings, User, LogOut } from "lucide-react";
import monterraLogo from "@/assets/monterra-logo.png";
import { DashboardSwitcher } from "@/components/DashboardSwitcher";
import { useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={monterraLogo} 
                alt="Monterra" 
                className="h-8 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold text-foreground">Monterra</h1>
                <p className="text-sm text-muted-foreground">Critical Minerals Marketplace</p>
              </div>
            </div>
            <StatusBadge variant="verified" className="ml-4">
              <User className="h-3 w-3 mr-1" />
              Verified Buyer
            </StatusBadge>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Welcome back, <span className="font-medium">Monterra Mining Co.</span>
            </p>
            <p className="text-sm text-muted-foreground">Manage your critical minerals trading operations</p>
          </div>

          <div className="flex items-center gap-3">
            <DashboardSwitcher />
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Listing
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center">
                  3
                </span>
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
              <div className="w-8 h-8 rounded-full bg-monterra-blue text-white flex items-center justify-center text-sm font-medium">
                SC
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}