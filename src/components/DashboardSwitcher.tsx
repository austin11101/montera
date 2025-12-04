import { useNavigate, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Shield, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardOption {
  id: string;
  label: string;
  path: string;
  icon: React.ElementType;
  description: string;
}

const dashboards: DashboardOption[] = [
  {
    id: "admin",
    label: "Admin Dashboard",
    path: "/admin",
    icon: Shield,
    description: "KYC, listings, escrow, disputes",
  },
  {
    id: "buyer",
    label: "Buyer Dashboard",
    path: "/buyer",
    icon: ShoppingBag,
    description: "Browse listings, manage trades",
  },
  {
    id: "seller",
    label: "Seller Dashboard",
    path: "/seller",
    icon: User,
    description: "Manage listings, track orders",
  },
];

export const DashboardSwitcher = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentDashboard = dashboards.find((d) =>
    location.pathname.startsWith(d.path)
  ) || dashboards[0];

  const handleSwitch = (path: string) => {
    navigate(path);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 min-w-[180px] justify-between"
        >
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4" />
            <span className="font-medium">{currentDashboard.label}</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[240px]">
        <DropdownMenuLabel>Switch Dashboard</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {dashboards.map((dashboard) => {
          const Icon = dashboard.icon;
          const isActive = location.pathname.startsWith(dashboard.path);
          return (
            <DropdownMenuItem
              key={dashboard.id}
              onClick={() => handleSwitch(dashboard.path)}
              className={cn(
                "cursor-pointer flex items-start gap-3 p-3",
                isActive && "bg-accent"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 mt-0.5",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              />
              <div className="flex flex-col gap-0.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{dashboard.label}</span>
                  {isActive && (
                    <span className="text-xs text-primary font-medium">
                      (Current)
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {dashboard.description}
                </span>
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

