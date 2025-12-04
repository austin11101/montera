import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Truck, 
  Shield,
  FileText,
  ArrowRight,
  DollarSign,
  Package2
} from "lucide-react";

interface RecentTradesProps {
  expanded?: boolean;
}

export const RecentTrades = ({ expanded = false }: RecentTradesProps) => {
  const trades = [
    {
      id: "TRD-2024-001",
      commodity: "Copper Cathode",
      buyer: "Tesla Manufacturing",
      quantity: 250,
      unit: "tonnes",
      value: 2125000,
      status: "in_transit",
      progress: 75,
      expectedDelivery: "Dec 28, 2024",
      escrowStatus: "funded",
      trackingId: "MT-CC-789012"
    },
    {
      id: "TRD-2024-002", 
      commodity: "Lithium Carbonate",
      buyer: "CATL Battery Systems",
      quantity: 50,
      unit: "tonnes", 
      value: 750000,
      status: "contract_signed",
      progress: 25,
      expectedDelivery: "Jan 15, 2025",
      escrowStatus: "pending",
      trackingId: null
    },
    {
      id: "TRD-2023-087",
      commodity: "Rare Earth Concentrate", 
      buyer: "Siemens Energy",
      quantity: 10,
      unit: "tonnes",
      value: 450000,
      status: "delivered",
      progress: 100,
      expectedDelivery: "Dec 15, 2024",
      escrowStatus: "released",
      trackingId: "MT-RE-567890"
    },
    {
      id: "TRD-2024-003",
      commodity: "Nickel Sulfate",
      buyer: "BYD Auto",
      quantity: 75,
      unit: "tonnes",
      value: 1125000,
      status: "dispute",
      progress: 60,
      expectedDelivery: "Dec 20, 2024",
      escrowStatus: "held",
      trackingId: "MT-NS-345678"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-success text-success-foreground';
      case 'in_transit': return 'bg-status-escrow text-white';
      case 'contract_signed': return 'bg-status-pending text-white';
      case 'dispute': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'in_transit': return Truck;
      case 'contract_signed': return FileText;
      case 'dispute': return AlertCircle;
      default: return Clock;
    }
  };

  const getEscrowColor = (status: string) => {
    switch (status) {
      case 'funded': return 'text-success bg-success-muted';
      case 'released': return 'text-success bg-success-muted';
      case 'held': return 'text-destructive bg-red-50';
      case 'pending': return 'text-status-pending bg-amber-50';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatValue = (value: number) => {
    return `$${(value / 1000000).toFixed(2)}M`;
  };

  return (
    <Card className="border-border shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Trade Management
        </CardTitle>
        <CardDescription>
          Monitor your active trades and contract status
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trades.slice(0, expanded ? trades.length : 3).map((trade) => {
            const StatusIcon = getStatusIcon(trade.status);
            
            return (
              <div key={trade.id} className="p-4 rounded-lg border border-border hover:bg-muted/30 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-foreground">{trade.commodity}</h4>
                      <Badge className={getStatusColor(trade.status)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {trade.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
                      <div>Buyer: <span className="text-foreground">{trade.buyer}</span></div>
                      <div>Qty: <span className="text-foreground">{trade.quantity} {trade.unit}</span></div>
                      <div>Value: <span className="text-foreground">{formatValue(trade.value)}</span></div>
                      <div>Delivery: <span className="text-foreground">{trade.expectedDelivery}</span></div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">{trade.progress}%</span>
                  </div>
                  <Progress value={trade.progress} className="h-2" />
                </div>

                {/* Trade Details */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Escrow Status</p>
                      <Badge className={getEscrowColor(trade.escrowStatus)}>
                        {trade.escrowStatus}
                      </Badge>
                    </div>
                  </div>

                  {trade.trackingId && (
                    <div className="flex items-center gap-2">
                      <Package2 className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Tracking ID</p>
                        <p className="text-sm font-mono text-foreground">{trade.trackingId}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Trade Value</p>
                      <p className="text-sm font-medium text-foreground">{formatValue(trade.value)}</p>
                    </div>
                  </div>
                </div>

                {expanded && trade.status === 'dispute' && (
                  <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-destructive" />
                      <span className="text-sm font-medium text-destructive">Dispute Active</span>
                    </div>
                    <p className="text-xs text-red-700 mb-3">
                      Quality dispute raised by buyer. Awaiting third-party inspection results.
                    </p>
                    <Button size="sm" variant="outline" className="border-destructive text-destructive hover:bg-red-50">
                      View Dispute Details
                    </Button>
                  </div>
                )}
              </div>
            );
          })}

          {!expanded && trades.length > 3 && (
            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                +{trades.length - 3} more trades
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1">
              <FileText className="w-4 h-4 mr-2" />
              View All Contracts
            </Button>
            {expanded && (
              <Button variant="outline" className="flex-1">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trade Analytics
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};