import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Bell, 
  Settings, 
  LogOut, 
  Mountain,
  Shield,
  User
} from "lucide-react";
import { DashboardSwitcher } from "@/components/DashboardSwitcher";
import { useNavigate } from "react-router-dom";

interface NavHeaderProps {
  userType?: 'seller' | 'buyer';
}

export const NavHeader = ({ userType = 'seller' }: NavHeaderProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-primary-glow">
              <Mountain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-foreground">Monterra</h2>
              <p className="text-xs text-muted-foreground">Critical Minerals Marketplace</p>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex items-center gap-4">
            <DashboardSwitcher />
            {/* Verification Status */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-success-muted text-success border-success/20">
                <Shield className="w-3 h-3 mr-1" />
                {userType === 'seller' ? 'Verified Seller' : 'Verified Buyer'}
              </Badge>
            </div>

            {/* Notifications */}
            <Button variant="outline" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              <Badge className="absolute -top-2 -right-2 px-1.5 py-0.5 text-xs bg-destructive text-destructive-foreground">
                3
              </Badge>
            </Button>

            {/* Settings */}
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-3 border-l border-border">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {userType === 'seller' ? 'Sarah Chen' : 'Michael Zhang'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {userType === 'seller' ? 'Operations Manager' : 'Procurement Director'}
                </p>
              </div>
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {userType === 'seller' ? 'SC' : 'MZ'}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Logout */}
            <Button 
              variant="outline" 
              size="sm" 
              className="text-muted-foreground hover:text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};