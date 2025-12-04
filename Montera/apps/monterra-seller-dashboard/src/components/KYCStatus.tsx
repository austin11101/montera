import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  FileCheck, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  FileText,
  Building,
  Award
} from "lucide-react";

export const KYCStatus = () => {
  const kycItems = [
    { name: "Company Registration", status: "completed", icon: Building },
    { name: "Mining Licenses", status: "completed", icon: Award },
    { name: "ESG Certifications", status: "pending", icon: FileCheck },
    { name: "Financial Documents", status: "review", icon: FileText }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-success bg-success-muted';
      case 'pending': return 'text-status-pending bg-amber-50';
      case 'review': return 'text-status-escrow bg-blue-50';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'review': return AlertTriangle;
      default: return Clock;
    }
  };

  return (
    <Card className="border-accent/20 bg-gradient-to-r from-accent-muted to-card shadow-lg mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <FileCheck className="w-5 h-5 text-accent" />
              KYC/AML Verification Status
            </CardTitle>
            <CardDescription>
              Complete your verification to access all trading features
            </CardDescription>
          </div>
          <Badge className="bg-success text-success-foreground">
            75% Complete
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Progress value={75} className="w-full h-2 bg-muted" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kycItems.map((item, index) => {
              const StatusIcon = getStatusIcon(item.status);
              const ItemIcon = item.icon;
              
              return (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                  <div className="p-2 rounded-lg bg-muted">
                    <ItemIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <StatusIcon className={`w-3 h-3 ${getStatusColor(item.status).split(' ')[0]}`} />
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Upload remaining documents to unlock full marketplace access
            </div>
            <Button variant="outline" className="border-accent text-accent hover:bg-accent-muted">
              <Upload className="w-4 h-4 mr-2" />
              Upload Documents
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};