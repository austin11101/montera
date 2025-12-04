import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Package, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Eye,
  Edit3,
  MoreHorizontal,
  Leaf,
  Award
} from "lucide-react";

interface CommodityListingsProps {
  expanded?: boolean;
}

export const CommodityListings = ({ expanded = false }: CommodityListingsProps) => {
  const listings = [
    {
      id: "CU-2024-001",
      commodity: "Copper Cathode",
      grade: "99.99%",
      quantity: 500,
      unit: "tonnes",
      price: 8500,
      currency: "USD/tonne",
      location: "Perth, Australia",
      status: "live",
      views: 127,
      inquiries: 8,
      esgScore: 94,
      certifications: ["ISO 14001", "OECD Due Diligence"]
    },
    {
      id: "LI-2024-003", 
      commodity: "Lithium Carbonate",
      grade: "Battery Grade",
      quantity: 100,
      unit: "tonnes",
      price: 15000,
      currency: "USD/tonne", 
      location: "Greenbushes, Australia",
      status: "pending",
      views: 89,
      inquiries: 5,
      esgScore: 88,
      certifications: ["IRMA Standard"]
    },
    {
      id: "RE-2024-002",
      commodity: "Rare Earth Concentrate",
      grade: "TREO 65%",
      quantity: 25,
      unit: "tonnes",
      price: 45000,
      currency: "USD/tonne",
      location: "Mount Weld, Australia", 
      status: "draft",
      views: 0,
      inquiries: 0,
      esgScore: 91,
      certifications: ["OECD Due Diligence", "Conflict-Free"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-status-pending text-white';
      case 'draft': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return `$${price.toLocaleString()} ${currency.split('/')[1]}`;
  };

  return (
    <Card className="border-border shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" />
          Commodity Listings
        </CardTitle>
        <CardDescription>
          Manage your active and pending commodity listings
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {listings.slice(0, expanded ? listings.length : 2).map((listing) => (
            <div key={listing.id} className="p-4 rounded-lg border border-border hover:bg-muted/30 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-foreground">{listing.commodity}</h4>
                    <Badge className={getStatusColor(listing.status)}>
                      {listing.status}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Leaf className="w-3 h-3 text-success" />
                      <span className="text-xs text-success font-medium">ESG {listing.esgScore}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
                    <div>Grade: <span className="text-foreground">{listing.grade}</span></div>
                    <div>Qty: <span className="text-foreground">{listing.quantity} {listing.unit}</span></div>
                    <div>Price: <span className="text-foreground">{formatPrice(listing.price, listing.currency)}</span></div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span className="text-foreground">{listing.location}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Edit3 className="w-4 h-4" />
                </Button>
              </div>

              {expanded && (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{listing.views} views</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{listing.inquiries} inquiries</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{listing.certifications.length} certs</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Certifications:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {listing.certifications.map((cert, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {listing.status === 'live' && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Interest Level</span>
                    <span className="text-foreground font-medium">{Math.round((listing.inquiries / listing.views) * 100)}% conversion</span>
                  </div>
                  <Progress value={(listing.inquiries / listing.views) * 100} className="mt-2 h-2" />
                </div>
              )}
            </div>
          ))}

          {!expanded && listings.length > 2 && (
            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                +{listings.length - 2} more listings
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1">
              <Package className="w-4 h-4 mr-2" />
              Create Listing
            </Button>
            {expanded && (
              <Button variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                Bulk Upload
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};