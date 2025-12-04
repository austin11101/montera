import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Package,
  Clock,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Eye,
  MessageSquare,
  FileText,
  MapPin,
  Calendar,
  DollarSign,
  Shield,
  User,
  Phone
} from "lucide-react";

const ActiveOrders = () => {
  const [selectedOrderTab, setSelectedOrderTab] = useState("active");

  const orders = [
    {
      id: "ORD-001",
      commodity: "Copper Cathode",
      seller: "Monterra Mining Co.",
      quantity: "500 tons",
      totalValue: 875000,
      status: "in_transit",
      progress: 75,
      escrowStatus: "funded",
      estimatedDelivery: "2024-01-15",
      trackingNumber: "MT-875432",
      orderDate: "2024-01-08",
      location: "Johannesburg → Cape Town",
      contract: "CONTRACT-001.pdf"
    },
    {
      id: "ORD-002",
      commodity: "Lithium Carbonate",
      seller: "African Lithium Ltd.",
      quantity: "200 tons",
      totalValue: 1250000,
      status: "escrow_pending",
      progress: 25,
      escrowStatus: "pending",
      estimatedDelivery: "2024-01-20",
      trackingNumber: null,
      orderDate: "2024-01-10",
      location: "Cape Town → Durban",
      contract: "CONTRACT-002.pdf"
    },
    {
      id: "ORD-003",
      commodity: "Rare Earth Elements",
      seller: "Rare Minerals SA",
      quantity: "100 tons",
      totalValue: 1250000,
      status: "contract_signed",
      progress: 50,
      escrowStatus: "funded",
      estimatedDelivery: "2024-01-25",
      trackingNumber: null,
      orderDate: "2024-01-12",
      location: "Durban → Johannesburg",
      contract: "CONTRACT-003.pdf"
    }
  ];

  const completedOrders = [
    {
      id: "ORD-C001",
      commodity: "Platinum Group Metals",
      seller: "Platinum Works",
      quantity: "50 tons",
      totalValue: 1437500,
      status: "delivered",
      deliveredDate: "2024-01-05",
      orderDate: "2023-12-20",
      rating: 5
    },
    {
      id: "ORD-C002",
      commodity: "Gold Concentrate",
      seller: "Gold Mining Corp",
      quantity: "25 tons",
      totalValue: 2125000,
      status: "delivered",
      deliveredDate: "2023-12-28",
      orderDate: "2023-12-15",
      rating: 4
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "text-success";
      case "in_transit": return "text-primary";
      case "contract_signed": return "text-status-pending";
      case "escrow_pending": return "text-status-escrow";
      default: return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered": return { variant: "default" as const, label: "Delivered" };
      case "in_transit": return { variant: "default" as const, label: "In Transit" };
      case "contract_signed": return { variant: "secondary" as const, label: "Contract Signed" };
      case "escrow_pending": return { variant: "secondary" as const, label: "Awaiting Escrow" };
      default: return { variant: "outline" as const, label: "Unknown" };
    }
  };

  const getEscrowColor = (status: string) => {
    switch (status) {
      case "funded": return "text-success";
      case "pending": return "text-status-escrow";
      case "released": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  const formatValue = (amount: number) => {
    return `R${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Order Management</h2>
          <p className="text-muted-foreground">Track and manage your commodity orders</p>
        </div>
        <Button className="flex items-center gap-2">
          <Package className="w-4 h-4" />
          New Order
        </Button>
      </div>

      <Tabs value={selectedOrderTab} onValueChange={setSelectedOrderTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Orders (3)</TabsTrigger>
          <TabsTrigger value="completed">Completed (2)</TabsTrigger>
          <TabsTrigger value="disputes">Disputes (0)</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          {orders.map((order) => {
            const statusBadge = getStatusBadge(order.status);
            return (
              <Card key={order.id} className="border-border/50 hover:border-primary/20 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {order.commodity}
                        <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span>Order ID: {order.id}</span>
                        <span>•</span>
                        <span>{order.quantity}</span>
                        <span>•</span>
                        <span>{formatValue(order.totalValue)}</span>
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Order Progress</span>
                      <span className="font-medium">{order.progress}%</span>
                    </div>
                    <Progress value={order.progress} className="h-2" />
                  </div>

                  {/* Order Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Seller</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.seller}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Route</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.location}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Delivery</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.estimatedDelivery}</p>
                    </div>
                  </div>

                  {/* Escrow Status */}
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className={`w-4 h-4 ${getEscrowColor(order.escrowStatus)}`} />
                      <span className="font-medium">Escrow Status</span>
                    </div>
                    <Badge variant={order.escrowStatus === 'funded' ? 'default' : 'secondary'}>
                      {order.escrowStatus === 'funded' ? 'Funded' : 'Pending'}
                    </Badge>
                  </div>

                  {/* Tracking */}
                  {order.trackingNumber && (
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-primary" />
                        <span className="font-medium">Tracking Number</span>
                      </div>
                      <span className="font-mono text-sm">{order.trackingNumber}</span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      View Contract
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Track Shipment
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Contact Seller
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          {completedOrders.map((order) => (
            <Card key={order.id} className="border-border/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {order.commodity}
                      <Badge variant="default">Delivered</Badge>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-1">
                      <span>Order ID: {order.id}</span>
                      <span>•</span>
                      <span>{order.quantity}</span>
                      <span>•</span>
                      <span>{formatValue(order.totalValue)}</span>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Delivered</p>
                    <p className="text-sm font-medium">{order.deliveredDate}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{order.seller}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-muted-foreground">Rating:</span>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((star) => (
                        <div key={star} className={`w-4 h-4 ${star <= order.rating ? 'text-primary' : 'text-muted-foreground'}`}>★</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Review Seller
                  </Button>
                  <Button variant="outline" size="sm">
                    Reorder
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="disputes" className="space-y-6">
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Active Disputes</h3>
              <p className="text-muted-foreground mb-4">
                Great! You have no ongoing disputes. All your orders are proceeding smoothly.
              </p>
              <Button variant="outline">Learn About Dispute Resolution</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ActiveOrders;