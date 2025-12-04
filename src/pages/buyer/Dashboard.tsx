import { VerificationCard } from "@/components/buyer/VerificationCard";
import { StatsCard } from "@/components/buyer/StatsCard";
import { MineralsGrid } from "@/components/buyer/MineralsGrid";
import { Button } from "@/components/ui/button";
import { Upload, Package, DollarSign, Clock } from "lucide-react";

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Verification Section */}
      <VerificationCard />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Active Listings"
          value="12"
          change="+2"
          trend="up"
          icon={Package}
        />
        <StatsCard
          title="Total Trade Value"
          value="R2.4M"
          change="+15%"
          trend="up"
          icon={DollarSign}
        />
        <StatsCard
          title="Pending Escrow"
          value="R485K"
          subtitle="3 trades"
          icon={Clock}
        />
        <StatsCard
          title="Avg. Settlement"
          value="5.2 days"
          change="-0.8d"
          trend="up"
          icon={Clock}
        />
      </div>

      {/* Action Section */}
      <div className="flex justify-center">
        <Button className="bg-monterra-gold hover:bg-monterra-gold/90 text-monterra-navy font-medium">
          <Upload className="h-4 w-4 mr-2" />
          Upload Documents
        </Button>
      </div>

      {/* Minerals Section */}
      <MineralsGrid />
    </div>
  );
}

