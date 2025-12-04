import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Wallet, 
  FileText, 
  TrendingUp, 
  BarChart3 
} from "lucide-react";

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}

interface AdminNavigationProps {
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

export const AdminNavigation = ({ 
  activeTab = "dashboard", 
  onTabChange 
}: AdminNavigationProps) => {
  const navigationItems: NavigationItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="h-4 w-4" />,
      active: activeTab === "dashboard"
    },
    {
      id: "wallet",
      label: "Wallet",
      icon: <Wallet className="h-4 w-4" />,
      active: activeTab === "wallet"
    },
    {
      id: "listings",
      label: "Listings",
      icon: <FileText className="h-4 w-4" />,
      active: activeTab === "listings"
    },
    {
      id: "trades",
      label: "Trades",
      icon: <TrendingUp className="h-4 w-4" />,
      active: activeTab === "trades"
    },
    {
      id: "reports",
      label: "Reports",
      icon: <BarChart3 className="h-4 w-4" />,
      active: activeTab === "reports"
    }
  ];

  return (
    <nav className="bg-card border-t border-border px-6 py-4">
      <div className="flex justify-center">
        <div className="flex space-x-2">
          {navigationItems.map((item) => (
            <Button
              key={item.id}
              variant={item.active ? "default" : "ghost"}
              size="sm"
              className={`flex items-center space-x-2 ${
                item.active 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => onTabChange?.(item.id)}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};