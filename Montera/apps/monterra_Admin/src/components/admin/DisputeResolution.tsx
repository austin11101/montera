import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  AlertTriangle, 
  MessageSquare, 
  FileText, 
  Gavel,
  Clock,
  DollarSign
} from "lucide-react";

interface Dispute {
  id: string;
  tradeId: string;
  product: string;
  buyer: string;
  seller: string;
  disputeType: string;
  value: string;
  submittedDate: string;
  status: "open" | "under_review" | "resolved";
  description: string;
  priority: "high" | "medium" | "low";
}

const disputes: Dispute[] = [
  {
    id: "DSP001",
    tradeId: "TRD-2024-001",
    product: "Cobalt Sulfate 10MT",
    buyer: "Tesla Materials Inc",
    seller: "Congo Mining Ltd",
    disputeType: "Quality Discrepancy",
    value: "R2,150,000",
    submittedDate: "2024-08-26",
    status: "open",
    description: "Delivered cobalt sulfate does not meet agreed purity specifications (98.5% vs 97.2% delivered)",
    priority: "high"
  },
  {
    id: "DSP002",
    tradeId: "TRD-2024-002",
    product: "Nickel Sulfate 15MT",
    buyer: "Battery Solutions Co",
    seller: "Australian Nickel Corp",
    disputeType: "Delivery Delay",
    value: "R1,850,000",
    submittedDate: "2024-08-24",
    status: "under_review",
    description: "Shipment delayed by 10 days due to port congestion, buyer claims compensation for production delays",
    priority: "medium"
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "open":
      return <Badge variant="destructive">Open</Badge>;
    case "under_review":
      return <Badge className="bg-warning text-warning-foreground">Under Review</Badge>;
    case "resolved":
      return <Badge className="bg-success text-success-foreground">Resolved</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
};

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case "high":
      return <Badge variant="destructive">High Priority</Badge>;
    case "medium":
      return <Badge className="bg-warning text-warning-foreground">Medium</Badge>;
    case "low":
      return <Badge variant="outline">Low</Badge>;
    default:
      return <Badge variant="secondary">Normal</Badge>;
  }
};

export const DisputeResolution = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dispute Resolution</h1>
          <p className="text-muted-foreground mt-1">
            Manage and resolve trade disputes between buyers and sellers
          </p>
        </div>
        <Badge variant="destructive">
          {disputes.filter(d => d.status === "open").length} Open Disputes
        </Badge>
      </div>

      <div className="space-y-4">
        {disputes.map((dispute) => (
          <Card key={dispute.id} className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  {dispute.disputeType} - {dispute.product}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  {getPriorityBadge(dispute.priority)}
                  {getStatusBadge(dispute.status)}
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Trade Parties</p>
                  <p className="font-medium text-foreground">
                    {dispute.buyer} ← {dispute.seller}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Trade Value</p>
                    <p className="font-medium text-foreground">{dispute.value}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Submitted</p>
                    <p className="font-medium text-foreground">{dispute.submittedDate}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Dispute Description</p>
                <div className="bg-muted p-3 rounded border-l-4 border-l-destructive">
                  <p className="text-sm text-foreground">{dispute.description}</p>
                </div>
              </div>
              
              {dispute.status === "under_review" && (
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Admin Resolution Notes</p>
                  <Textarea 
                    placeholder="Enter your resolution notes and decision rationale..."
                    className="min-h-[100px]"
                  />
                </div>
              )}
              
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    View Evidence
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Parties
                  </Button>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    Partial Settlement
                  </Button>
                  <Button variant="outline" size="sm">
                    Full Refund
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-success text-success-foreground hover:bg-success/90"
                  >
                    <Gavel className="h-4 w-4 mr-2" />
                    Issue Ruling
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};