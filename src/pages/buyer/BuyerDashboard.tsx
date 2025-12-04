import { useState } from "react";
import { Header } from "@/components/buyer/Header";
import { Navigation } from "@/components/buyer/Navigation";
import { Dashboard } from "./Dashboard";

const BuyerDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "wallet":
        return <div className="text-center py-8 text-muted-foreground">Wallet features coming soon...</div>;
      case "listings":
        return <div className="text-center py-8 text-muted-foreground">Listings features coming soon...</div>;
      case "trades":
        return <div className="text-center py-8 text-muted-foreground">Trades features coming soon...</div>;
      case "reports":
        return <div className="text-center py-8 text-muted-foreground">Reports features coming soon...</div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-6 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default BuyerDashboard;

