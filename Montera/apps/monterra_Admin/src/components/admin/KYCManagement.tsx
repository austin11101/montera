import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  MessageSquare
} from "lucide-react";

interface KYCApplication {
  id: string;
  companyName: string;
  applicantName: string;
  userType: "buyer" | "seller";
  status: "pending" | "approved" | "rejected" | "under_review";
  submittedDate: string;
  riskScore: number;
  documentsCount: number;
  completedDocuments: number;
}

const applications: KYCApplication[] = [
  {
    id: "KYC001",
    companyName: "Nordic Minerals Corp",
    applicantName: "Erik Andersen",
    userType: "seller",
    status: "pending",
    submittedDate: "2024-08-27",
    riskScore: 2.3,
    documentsCount: 8,
    completedDocuments: 6
  },
  {
    id: "KYC002", 
    companyName: "Pacific Battery Materials",
    applicantName: "Li Wei",
    userType: "buyer",
    status: "under_review",
    submittedDate: "2024-08-25",
    riskScore: 4.1,
    documentsCount: 12,
    completedDocuments: 10
  },
  {
    id: "KYC003",
    companyName: "Rare Earth Solutions Ltd",
    applicantName: "Maria Santos",
    userType: "seller", 
    status: "approved",
    submittedDate: "2024-08-22",
    riskScore: 1.8,
    documentsCount: 15,
    completedDocuments: 15
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "approved":
      return <Badge className="bg-success text-success-foreground">Approved</Badge>;
    case "pending":
      return <Badge className="bg-warning text-warning-foreground">Pending Review</Badge>;
    case "under_review":
      return <Badge className="bg-info text-info-foreground">Under Review</Badge>;
    case "rejected":
      return <Badge variant="destructive">Rejected</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
};

const getRiskScoreBadge = (score: number) => {
  if (score <= 2.5) {
    return <Badge className="bg-success text-success-foreground">Low Risk</Badge>;
  } else if (score <= 4.0) {
    return <Badge className="bg-warning text-warning-foreground">Medium Risk</Badge>;
  } else {
    return <Badge variant="destructive">High Risk</Badge>;
  }
};

export const KYCManagement = () => {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <FileText className="h-5 w-5 text-info" />
          KYC/AML Application Management
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Review and approve user verification documents
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {app.applicantName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">{app.companyName}</h4>
                    <p className="text-sm text-muted-foreground">{app.applicantName}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(app.status)}
                  <Badge variant="outline" className="capitalize">
                    {app.userType}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Risk Score:</span>
                  {getRiskScoreBadge(app.riskScore)}
                </div>
                
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Documents: {app.completedDocuments}/{app.documentsCount}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Submitted: {app.submittedDate}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Review Documents
                </Button>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Request Info
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-success text-success-foreground hover:bg-success/90"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};