import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Eye
} from "lucide-react";

interface EscrowTransaction {
  id: string;
  buyer: string;
  seller: string;
  product: string;
  value: string;
  status: "active" | "completed" | "dispute" | "pending_release";
  progress: number;
  daysRemaining: number;
  milestones: {
    name: string;
    completed: boolean;
  }[];
}

const escrowTransactions: EscrowTransaction[] = [
  {
    id: "ESC001",
    buyer: "Pacific Battery Materials",
    seller: "Nordic Minerals Corp",
    product: "Lithium Hydroxide 25MT",
    value: "R1,250,000",
    status: "active",
    progress: 75,
    daysRemaining: 5,
    milestones: [
      { name: "Contract Signed", completed: true },
      { name: "Payment Deposited", completed: true },
      { name: "Goods Shipped", completed: true },
      { name: "Delivery Confirmed", completed: false }
    ]
  },
  {
    id: "ESC002",
    buyer: "European Battery Co",
    seller: "Rare Earth Solutions Ltd",
    product: "Rare Earth Mix 50MT",
    value: "R3,500,000",
    status: "pending_release",
    progress: 100,
    daysRemaining: 0,
    milestones: [
      { name: "Contract Signed", completed: true },
      { name: "Payment Deposited", completed: true },
      { name: "Goods Shipped", completed: true },
      { name: "Delivery Confirmed", completed: true }
    ]
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-info text-info-foreground">Active</Badge>;
    case "completed":
      return <Badge className="bg-success text-success-foreground">Completed</Badge>;
    case "dispute":
      return <Badge variant="destructive">Dispute</Badge>;
    case "pending_release":
      return <Badge className="bg-warning text-warning-foreground">Pending Release</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
};

export const EscrowMonitoring = () => {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Shield className="h-5 w-5 text-info" />
          Smart Contract Escrow Monitoring
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Track secure transactions and milestone completion
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          {escrowTransactions.map((transaction) => (
            <div key={transaction.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-foreground">{transaction.product}</h4>
                  <p className="text-sm text-muted-foreground">
                    {transaction.buyer} ← {transaction.seller}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{transaction.value}</p>
                  {getStatusBadge(transaction.status)}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm font-medium text-foreground">
                    {transaction.progress}% Complete
                  </span>
                </div>
                <Progress value={transaction.progress} className="h-2" />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                {transaction.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    {milestone.completed ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className={`text-xs ${
                      milestone.completed ? "text-success" : "text-muted-foreground"
                    }`}>
                      {milestone.name}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {transaction.daysRemaining > 0 ? (
                    <>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {transaction.daysRemaining} days remaining
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <span className="text-sm text-warning">
                        Ready for release
                      </span>
                    </>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Contract
                  </Button>
                  {transaction.status === "pending_release" && (
                    <Button 
                      size="sm"
                      className="bg-success text-success-foreground hover:bg-success/90"
                    >
                      Release Escrow
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};