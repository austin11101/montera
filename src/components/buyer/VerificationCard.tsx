import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { FileText, Shield, Award, DollarSign } from "lucide-react";

interface VerificationStep {
  id: string;
  title: string;
  status: "completed" | "pending" | "review";
  icon: React.ComponentType<{ className?: string }>;
}

const verificationSteps: VerificationStep[] = [
  {
    id: "company",
    title: "Company Registration",
    status: "completed",
    icon: FileText,
  },
  {
    id: "licenses",
    title: "Mining Licenses",
    status: "completed",
    icon: Shield,
  },
  {
    id: "esg",
    title: "ESG Certifications",
    status: "pending",
    icon: Award,
  },
  {
    id: "financial",
    title: "Financial Documents",
    status: "review",
    icon: DollarSign,
  },
];

export function VerificationCard() {
  const completedSteps = verificationSteps.filter(step => step.status === "completed").length;
  const totalSteps = verificationSteps.length;
  const progressPercentage = Math.round((completedSteps / totalSteps) * 100);

  return (
    <Card className="bg-muted/50 border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-warning" />
            <CardTitle className="text-lg">KYC/AML Verification Status</CardTitle>
          </div>
          <StatusBadge variant="pending">{progressPercentage}% Complete</StatusBadge>
        </div>
        <p className="text-sm text-muted-foreground">
          Complete your verification to access all trading features
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-monterra-gold h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {verificationSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="flex items-center gap-3 p-3 rounded-lg bg-card border">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{step.title}</p>
                  <StatusBadge 
                    variant={step.status} 
                    className="mt-1"
                  >
                    {step.status === "completed" ? "Completed" : 
                     step.status === "pending" ? "Pending" : "Review"}
                  </StatusBadge>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-muted-foreground">
          Upload remaining documents to unlock full marketplace access
        </p>
      </CardContent>
    </Card>
  );
}