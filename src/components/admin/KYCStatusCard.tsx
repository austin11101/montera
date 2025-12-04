import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileText, CheckCircle, Clock, AlertTriangle, Upload } from "lucide-react";

interface KYCStatusItem {
  id: string;
  title: string;
  status: "completed" | "pending" | "review" | "rejected";
  icon: React.ReactNode;
}

const kycItems: KYCStatusItem[] = [
  {
    id: "company",
    title: "Company Registration",
    status: "completed",
    icon: <FileText className="h-4 w-4" />
  },
  {
    id: "mining",
    title: "Mining Licenses",
    status: "completed", 
    icon: <CheckCircle className="h-4 w-4" />
  },
  {
    id: "esg",
    title: "ESG Certifications",
    status: "pending",
    icon: <Clock className="h-4 w-4" />
  },
  {
    id: "financial",
    title: "Financial Documents",
    status: "review",
    icon: <AlertTriangle className="h-4 w-4" />
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-success text-success-foreground">Completed</Badge>;
    case "pending":
      return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
    case "review":
      return <Badge className="bg-info text-info-foreground">Review</Badge>;
    case "rejected":
      return <Badge variant="destructive">Rejected</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
};

export const KYCStatusCard = () => {
  const completedCount = kycItems.filter(item => item.status === "completed").length;
  const completionPercentage = (completedCount / kycItems.length) * 100;

  return (
    <Card className="shadow-soft">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5 text-warning" />
              KYC/AML Verification Status
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Complete your verification to access all trading features
            </p>
          </div>
          <Badge className="bg-success text-success-foreground">
            {Math.round(completionPercentage)}% Complete
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Progress value={completionPercentage} className="h-2" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {kycItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="text-muted-foreground">
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-foreground">{item.title}</span>
              </div>
              {getStatusBadge(item.status)}
            </div>
          ))}
        </div>
        
        <div className="pt-2">
          <p className="text-sm text-muted-foreground mb-3">
            Upload remaining documents to unlock full marketplace access
          </p>
          <Button className="w-full bg-warning text-warning-foreground hover:bg-warning/90">
            <Upload className="h-4 w-4 mr-2" />
            Upload Documents
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};