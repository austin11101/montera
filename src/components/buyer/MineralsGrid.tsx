import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Package } from "lucide-react";

interface Mineral {
  id: string;
  name: string;
  grade: string;
  price: string;
  location: string;
  seller: string;
  rating: number;
  quantity: string;
  esgScore: string;
  image: string;
}

const minerals: Mineral[] = [
  {
    id: "1",
    name: "Lithium Carbonate",
    grade: "99.5% Li2CO3",
    price: "$24,500/ton",
    location: "Australia",
    seller: "MineralCorp Ltd",
    rating: 4.8,
    quantity: "500 tons",
    esgScore: "A+",
    image: "🔋"
  },
  {
    id: "2",
    name: "Copper Concentrate",
    grade: "28% Cu",
    price: "$8,200/ton",
    location: "Chile",
    seller: "AndeanMining Co",
    rating: 4.6,
    quantity: "1,200 tons",
    esgScore: "A",
    image: "⚡"
  },
  {
    id: "3",
    name: "Rare Earth Elements",
    grade: "Mixed REE",
    price: "$45,000/ton",
    location: "Canada",
    seller: "NorthStar Mining",
    rating: 4.9,
    quantity: "150 tons",
    esgScore: "A+",
    image: "🌟"
  },
  {
    id: "4",
    name: "Cobalt Hydroxide",
    grade: "20% Co",
    price: "$32,800/ton",
    location: "DRC",
    seller: "Congo Minerals",
    rating: 4.3,
    quantity: "300 tons",
    esgScore: "B+",
    image: "⚙️"
  },
  {
    id: "5",
    name: "Nickel Sulfate",
    grade: "22% Ni",
    price: "$18,400/ton",
    location: "Indonesia",
    seller: "Pacific Resources",
    rating: 4.7,
    quantity: "800 tons",
    esgScore: "A-",
    image: "🔧"
  },
  {
    id: "6",
    name: "Graphite Flakes",
    grade: "95% C",
    price: "$3,200/ton",
    location: "Madagascar",
    seller: "Carbon Solutions",
    rating: 4.5,
    quantity: "2,000 tons",
    esgScore: "A",
    image: "⚫"
  }
];

export function MineralsGrid() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Available Minerals</h2>
          <p className="text-muted-foreground">Browse and purchase critical minerals from verified sellers</p>
        </div>
        <Button variant="outline">
          <Package className="h-4 w-4 mr-2" />
          View All Listings
        </Button>
      </div>

      {/* Minerals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {minerals.map((mineral) => (
          <Card key={mineral.id} className="hover:shadow-lg transition-shadow border border-border bg-card">
            <CardContent className="p-6 space-y-4">
              {/* Header with emoji and ESG score */}
              <div className="flex items-start justify-between">
                <div className="text-3xl">{mineral.image}</div>
                <Badge 
                  variant="secondary" 
                  className="bg-monterra-green/10 text-monterra-green border-monterra-green/20"
                >
                  ESG: {mineral.esgScore}
                </Badge>
              </div>

              {/* Mineral Info */}
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-card-foreground">{mineral.name}</h3>
                <p className="text-sm text-muted-foreground">Grade: {mineral.grade}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{mineral.location}</span>
                </div>
              </div>

              {/* Seller and Rating */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{mineral.seller}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-monterra-gold text-monterra-gold" />
                  <span className="text-sm font-medium">{mineral.rating}</span>
                </div>
              </div>

              {/* Price and Quantity */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-monterra-blue">{mineral.price}</span>
                  <span className="text-sm text-muted-foreground">{mineral.quantity} available</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1 bg-monterra-gold hover:bg-monterra-gold/90 text-monterra-navy">
                  Place Bid
                </Button>
                <Button variant="outline" className="flex-1">
                  Add to Watchlist
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}