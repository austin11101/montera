import { cn } from "@/lib/utils";
import { BarChart3, CreditCard, FileSearch, ShoppingCart, TrendingUp } from "lucide-react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: BarChart3,
  },
  {
    id: "wallet",
    label: "Wallet",
    icon: CreditCard,
  },
  {
    id: "listings",
    label: "Listings",
    icon: FileSearch,
  },
  {
    id: "trades",
    label: "Trades",
    icon: ShoppingCart,
  },
  {
    id: "reports",
    label: "Reports",
    icon: TrendingUp,
  },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-6">
        <div className="flex space-x-8">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex items-center gap-2 px-1 py-4 text-sm font-medium border-b-2 transition-colors",
                  activeTab === item.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}