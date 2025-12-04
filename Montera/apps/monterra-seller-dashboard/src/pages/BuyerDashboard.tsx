import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ShoppingCart, 
  DollarSign, 
  Truck, 
  Clock,
  Search,
  Filter,
  Eye,
  Heart,
  MapPin,
  Star,
  CheckCircle2,
  AlertCircle,
  Package2,
  CreditCard,
  FileText,
  TrendingUp
} from "lucide-react";
import { NavHeader } from "@/components/NavHeader";
import BuyerWalletSection from "@/components/BuyerWalletSection";
import CommodityMarketplace from "@/components/CommodityMarketplace";
import ActiveOrders from "@/components/ActiveOrders";
import DeliveryTracking from "@/components/DeliveryTracking";

const BuyerDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const metrics = [
    { label: "Active Orders", value: "8", icon: ShoppingCart, change: "+3", trend: "up" },
    { label: "Total Spend", value: "R3.8M", icon: DollarSign, change: "+22%", trend: "up" },
    { label: "In Transit", value: "R1.2M", icon: Truck, change: "5 shipments", trend: "neutral" },
    { label: "Avg. Delivery", value: "7.5 days", icon: Clock, change: "-1.2d", trend: "up" }
  ];

  const recentActivity = [
    {
      id: "ACT-001",
      type: "order_placed",
      title: "Order placed for Copper Cathode",
      description: "500 tons Grade A from Verified Supplier",
      amount: "R875,000",
      time: "1 hour ago",
      status: "pending"
    },
    {
      id: "ACT-002", 
      type: "delivery_confirmed",
      title: "Delivery confirmed",
      description: "Lithium Carbonate shipment received",
      amount: "R1,250,000",
      time: "2 days ago",
      status: "completed"
    },
    {
      id: "ACT-003",
      type: "escrow_funded",
      title: "Escrow funded",
      description: "Rare Earth Elements trade secured",
      amount: "R2,100,000", 
      time: "3 days ago",
      status: "active"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "pending": return "text-status-pending";
      case "active": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "order_placed": return ShoppingCart;
      case "delivery_confirmed": return CheckCircle2;
      case "escrow_funded": return CreditCard;
      default: return FileText;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavHeader userType="buyer" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Buyer Dashboard</h1>
          <p className="text-muted-foreground">Manage your commodity purchases and orders</p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label} className="border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                      <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    </div>
                    <Icon className="w-8 h-8 text-primary/70" />
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <TrendingUp className={`w-4 h-4 mr-1 ${metric.trend === 'up' ? 'text-success' : 'text-muted-foreground'}`} />
                    <span className={metric.trend === 'up' ? 'text-success' : 'text-muted-foreground'}>
                      {metric.change}
                    </span>
                    <span className="text-muted-foreground ml-1">from last month</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Activity */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Your latest marketplace actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border/50 hover:border-primary/20 transition-colors">
                        <Icon className={`w-5 h-5 mt-0.5 ${getStatusColor(activity.status)}`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground">{activity.title}</p>
                          <p className="text-sm text-muted-foreground">{activity.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm font-medium text-primary">{activity.amount}</span>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                        </div>
                        <Badge variant={activity.status === 'completed' ? 'default' : 'secondary'}>
                          {activity.status}
                        </Badge>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package2 className="w-5 h-5" />
                      Order Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Pending Orders</span>
                      <span className="font-medium">5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">In Transit</span>
                      <span className="font-medium">3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Delivered</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm font-medium">Total Orders</span>
                      <span className="font-bold">32</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      Buyer Rating
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                      <div className="flex justify-center mb-2">
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">Based on 47 transactions</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="marketplace">
            <CommodityMarketplace />
          </TabsContent>

          <TabsContent value="orders">
            <ActiveOrders />
          </TabsContent>

          <TabsContent value="deliveries">
            <DeliveryTracking />
          </TabsContent>

          <TabsContent value="wallet">
            <BuyerWalletSection />
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Purchase Reports & Analytics</CardTitle>
                <CardDescription>Track your buying performance and spending patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Detailed Reports Coming Soon</h3>
                  <p className="text-muted-foreground mb-4">
                    Access comprehensive purchase analytics, spending reports, and supplier performance metrics.
                  </p>
                  <Button variant="outline">Request Early Access</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default BuyerDashboard;