import { useState } from "react";
import { AdminHeader } from "./AdminHeader";
import { AdminNavigation } from "./AdminNavigation";
import { KYCStatusCard } from "./KYCStatusCard";
import { MetricsGrid } from "./MetricsGrid";
import { KYCManagement } from "./KYCManagement";
import { ListingValidation } from "./ListingValidation";
import { EscrowMonitoring } from "./EscrowMonitoring";
import { DisputeResolution } from "./DisputeResolution";

export const AdminDashboard = () => {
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