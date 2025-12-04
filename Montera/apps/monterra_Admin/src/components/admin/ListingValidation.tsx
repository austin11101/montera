import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  CheckCircle, 
  XCircle, 
  Eye,
  MapPin,
  Shield,
  FileCheck
} from "lucide-react";

interface Listing {
  id: string;
  productName: string;
  seller: string;
  quantity: string;
  price: string;
  location: string;
  esgRating: "A" | "B" | "C";
  certifications: string[];
  status: "pending" | "approved" | "rejected";
}

const listings: Listing[] = [
  {
    id: "LST001",
    productName: "Lithium Hydroxide (Battery Grade)",
    seller: "Nordic Minerals Corp",
    quantity: "25 MT",
    price: "R1,250,000",
    location: "Cape Town, SA",
    esgRating: "A",
    certifications: ["SGS Verified", "ISO 9001", "Conflict-Free"],
    status: "pending"
  },
  {
    id: "LST002",
    productName: "Rare Earth Oxides Mix",
    seller: "Rare Earth Solutions Ltd",
    quantity: "50 MT",
    price: "R3,500,000",
    location: "Johannesburg, SA",
    esgRating: "B",
    certifications: ["SGS Verified", "ESG Compliant"],
    status: "pending"
  }
];

const getESGBadge = (rating: string) => {
  switch (rating) {
    case "A":
      return <Badge className="bg-success text-success-foreground">ESG: A</Badge>;
    case "B":
      return <Badge className="bg-warning text-warning-foreground">ESG: B</Badge>;
    case "C":
      return <Badge variant="destructive">ESG: C</Badge>;
    default:
      return <Badge variant="secondary">ESG: N/A</Badge>;
  }
};

export const ListingValidation = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Listing Validation</h1>
          <p className="text-muted-foreground mt-1">
            Review and approve seller listings before publication
          </p>
        </div>
        <Badge className="bg-warning text-warning-foreground">
          {listings.length} Pending Review
        </Badge>
      </div>

      <div className="space-y-4">
        {listings.map((listing) => (
          <Card key={listing.id} className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Package className="h-5 w-5 text-info" />
                  {listing.productName}
                </CardTitle>
                <Badge className="bg-warning text-warning-foreground">Pending Validation</Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Seller</p>
                  <p className="font-medium text-foreground">{listing.seller}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Quantity & Price</p>
                  <p className="font-medium text-foreground">{listing.quantity} • {listing.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-foreground">{listing.location}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ESG Rating</p>
                  {getESGBadge(listing.esgRating)}
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Certifications</p>
                <div className="flex flex-wrap gap-2">
                  {listing.certifications.map((cert, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1">
                      <Shield className="h-3 w-3" />
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <FileCheck className="h-4 w-4 mr-2" />
                    Request Corrections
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
                    Approve & Publish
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