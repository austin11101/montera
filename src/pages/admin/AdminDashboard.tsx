import { useState } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminNavigation } from "@/components/admin/AdminNavigation";
import { KYCStatusCard } from "@/components/admin/KYCStatusCard";
import { MetricsGrid } from "@/components/admin/MetricsGrid";
import { KYCManagement } from "@/components/admin/KYCManagement";
import { ListingValidation } from "@/components/admin/ListingValidation";
import { EscrowMonitoring } from "@/components/admin/EscrowMonitoring";
import { DisputeResolution } from "@/components/admin/DisputeResolution";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <KYCStatusCard />
            <MetricsGrid />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <KYCManagement />
              <EscrowMonitoring />
            </div>
          </div>
        );
      case "listings":
        return <ListingValidation />;
      case "trades":
        return <DisputeResolution />;
      case "wallet":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Wallet Management</h2>
            <p className="text-muted-foreground">Custodial wallet and transaction management features coming soon.</p>
          </div>
        );
      case "reports":
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Reports & Analytics</h2>
            <p className="text-muted-foreground">Comprehensive reporting dashboard coming soon.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      
      <main className="container mx-auto px-6 py-8">
        {renderContent()}
      </main>
      
      <AdminNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default AdminDashboard;

