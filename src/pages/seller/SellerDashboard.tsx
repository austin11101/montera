import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, 
  Wallet, 
  Package, 
  FileText, 
  TrendingUp, 
  Shield, 
  Clock, 
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  DollarSign,
  Truck
} from "lucide-react";
import { NavHeader } from "@/components/seller/NavHeader";
import { WalletSection } from "@/components/seller/WalletSection";
import { KYCStatus } from "@/components/seller/KYCStatus";
import { CommodityListings } from "@/components/seller/CommodityListings";
import { RecentTrades } from "@/components/seller/RecentTrades";

const SellerDashboard = () => {
  const metrics = [
    { label: "Active Listings", value: "12", icon: Package, change: "+2", trend: "up" },
    { label: "Total Trade Value", value: "R2.4M", icon: DollarSign, change: "+15%", trend: "up" },
    { label: "Pending Escrow", value: "R485K", icon: Shield, change: "3 trades", trend: "neutral" },
    { label: "Avg. Settlement", value: "5.2 days", icon: Clock, change: "-0.8d", trend: "up" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome back, Monterra Mining Co.
              </h1>
              <p className="text-muted-foreground">
                Manage your critical minerals trading operations
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-accent text-accent-foreground hover:bg-accent-muted">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-lg hover:shadow-xl">
                <Package className="w-4 h-4 mr-2" />
                New Listing
              </Button>
            </div>
          </div>
        </div>

        {/* KYC Alert */}
        <KYCStatus />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-lg transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        metric.trend === 'up' ? 'bg-success-muted text-success' : 'bg-muted text-muted-foreground'
                      }`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${
                    metric.trend === 'up' ? 'bg-success-muted' : 'bg-muted'
                  }`}>
                    <metric.icon className={`w-6 h-6 ${
                      metric.trend === 'up' ? 'text-success' : 'text-muted-foreground'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-muted p-1 rounded-lg">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="wallet" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              Wallet
            </TabsTrigger>
            <TabsTrigger value="listings" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              Listings
            </TabsTrigger>
            <TabsTrigger value="trades" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              Trades
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RecentTrades />
              </div>
              <div className="space-y-6">
                <WalletSection />
                <CommodityListings />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="wallet">
            <WalletSection expanded />
          </TabsContent>

          <TabsContent value="listings">
            <CommodityListings expanded />
          </TabsContent>

          <TabsContent value="trades">
            <RecentTrades expanded />
          </TabsContent>

          <TabsContent value="reports">
            <Card className="border-border shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Performance Reports
                </CardTitle>
                <CardDescription>
                  Export and analyze your trading performance data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Reports Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Advanced analytics and reporting features will be available here.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default SellerDashboard;

