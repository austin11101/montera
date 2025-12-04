import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Shield, 
  Truck,
  Eye,
  Heart,
  ShoppingCart,
  Leaf,
  Award,
  Clock,
  TrendingUp,
  TrendingDown
} from "lucide-react";

const CommodityMarketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const commodities = [
    {
      id: "COMM-001",
      name: "Copper Cathode",
      grade: "Grade A",
      quantity: "500 tons",
      price: 1750,
      priceChange: "+5.2%",
      priceChangeType: "up",
      location: "Johannesburg, SA",
      seller: "Monterra Mining Co.",
      rating: 4.9,
      certification: ["ISO 14001", "Fair Trade"],
      esg: {
        carbon: "Low",
        water: "Recycled",
        social: "Fair Labor"
      },
      delivery: "7-10 days",
      images: 3,
      verified: true,
      featured: true
    },
    {
      id: "COMM-002",
      name: "Lithium Carbonate",
      grade: "Battery Grade",
      quantity: "200 tons",
      price: 6250,
      priceChange: "-2.1%",
      priceChangeType: "down",
      location: "Cape Town, SA",
      seller: "African Lithium Ltd.",
      rating: 4.7,
      certification: ["ISO 9001", "REACH"],
      esg: {
        carbon: "Neutral",
        water: "Sustainable",
        social: "Community+"
      },
      delivery: "5-7 days",
      images: 5,
      verified: true,
      featured: false
    },
    {
      id: "COMM-003",
      name: "Rare Earth Elements",
      grade: "Mixed Concentrate",
      quantity: "100 tons",
      price: 12500,
      priceChange: "+12.8%",
      priceChangeType: "up",
      location: "Durban, SA",
      seller: "Rare Minerals SA",
      rating: 4.8,
      certification: ["ISO 14001", "CITES"],
      esg: {
        carbon: "Low",
        water: "Recycled",
        social: "Fair Labor"
      },
      delivery: "10-14 days",
      images: 4,
      verified: true,
      featured: true
    },
    {
      id: "COMM-004",
      name: "Platinum Group Metals",
      grade: "Refined",
      quantity: "50 tons",
      price: 28750,
      priceChange: "+3.4%",
      priceChangeType: "up",
      location: "Pretoria, SA",
      seller: "Platinum Works",
      rating: 4.6,
      certification: ["LBMA", "ISO 9001"],
      esg: {
        carbon: "Neutral",
        water: "Sustainable",
        social: "Community+"
      },
      delivery: "14-21 days",
      images: 6,
      verified: true,
      featured: false
    }
  ];

  const categories = [
    { id: "all", name: "All Categories", count: 4 },
    { id: "metals", name: "Base Metals", count: 2 },
    { id: "precious", name: "Precious Metals", count: 1 },
    { id: "rare", name: "Rare Elements", count: 1 }
  ];

  const filteredCommodities = commodities.filter(commodity => 
    commodity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    commodity.seller.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getESGColor = (level: string) => {
    switch (level) {
      case "Low": return "text-success";
      case "Neutral": return "text-primary";
      case "Sustainable": return "text-success";
      case "Recycled": return "text-success";
      case "Fair Labor": return "text-success";
      case "Community+": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Commodity Marketplace</h2>
          <p className="text-muted-foreground">Discover and purchase verified commodities</p>
        </div>
        <Button className="flex items-center gap-2">
          <Heart className="w-4 h-4" />
          Watchlist (12)
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search commodities, sellers, or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Advanced Filters
        </Button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className="whitespace-nowrap"
          >
            {category.name} ({category.count})
          </Button>
        ))}
      </div>

      {/* Commodity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCommodities.map((commodity) => (
          <Card key={commodity.id} className={`border-border/50 hover:border-primary/20 transition-all duration-200 ${commodity.featured ? 'ring-2 ring-primary/20' : ''}`}>
            {commodity.featured && (
              <div className="bg-primary/10 px-4 py-2 border-b">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Featured Listing</span>
                </div>
              </div>
            )}
            
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {commodity.name}
                    {commodity.verified && (
                      <Shield className="w-4 h-4 text-success" />
                    )}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-1">
                    <span>{commodity.grade}</span>
                    <span>•</span>
                    <span>{commodity.quantity}</span>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">R{commodity.price.toLocaleString()}/ton</p>
                  <div className="flex items-center gap-1">
                    {commodity.priceChangeType === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <span className={`text-sm ${commodity.priceChangeType === 'up' ? 'text-success' : 'text-destructive'}`}>
                      {commodity.priceChange}
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {commodity.images} images
                </Badge>
              </div>

              {/* Seller Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">
                      {commodity.seller.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{commodity.seller}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span className="text-xs text-muted-foreground">{commodity.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  {commodity.location}
                </div>
              </div>

              {/* ESG & Certifications */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-success" />
                  <span className="text-sm font-medium">ESG Compliance:</span>
                </div>
                <div className="flex gap-4 text-xs">
                  <span className={`${getESGColor(commodity.esg.carbon)}`}>
                    Carbon: {commodity.esg.carbon}
                  </span>
                  <span className={`${getESGColor(commodity.esg.water)}`}>
                    Water: {commodity.esg.water}
                  </span>
                  <span className={`${getESGColor(commodity.esg.social)}`}>
                    Social: {commodity.esg.social}
                  </span>
                </div>
                <div className="flex gap-1 flex-wrap">
                  {commodity.certification.map((cert) => (
                    <Badge key={cert} variant="secondary" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Delivery */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Truck className="w-4 h-4" />
                  <span>Delivery: {commodity.delivery}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Updated 2h ago</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Request Quote
                </Button>
                <Button size="sm" className="flex-1 flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Place Order
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-6">
        <Button variant="outline" className="w-full sm:w-auto">
          Load More Commodities
        </Button>
      </div>
    </div>
  );
};

export default CommodityMarketplace;