import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Package,
  Plane,
  Ship,
  AlertTriangle,
  Thermometer,
  Navigation,
  Calendar,
  Phone,
  FileText,
  Eye
} from "lucide-react";

const DeliveryTracking = () => {
  const [selectedShipment, setSelectedShipment] = useState("SHIP-001");

  const shipments = [
    {
      id: "SHIP-001",
      orderId: "ORD-001",
      commodity: "Copper Cathode",
      quantity: "500 tons",
      origin: "Johannesburg, SA",
      destination: "Cape Town, SA",
      carrier: "Monterra Logistics",
      trackingNumber: "MT-875432",
      status: "in_transit",
      progress: 75,
      estimatedDelivery: "2024-01-15",
      currentLocation: "Bloemfontein, SA",
      lastUpdate: "2 hours ago",
      temperature: "22°C",
      humidity: "45%",
      route: [
        { location: "Johannesburg, SA", time: "2024-01-08 09:00", status: "completed", type: "pickup" },
        { location: "Bloemfontein, SA", time: "2024-01-09 14:30", status: "completed", type: "transit" },
        { location: "Kimberley, SA", time: "2024-01-10 08:15", status: "current", type: "transit" },
        { location: "Cape Town, SA", time: "2024-01-15 16:00", status: "pending", type: "delivery" }
      ],
      documents: ["Bill of Lading", "Certificate of Analysis", "Insurance Certificate"],
      iot: {
        gps: true,
        temperature: true,
        shock: true,
        humidity: true
      }
    },
    {
      id: "SHIP-002",
      orderId: "ORD-003",
      commodity: "Rare Earth Elements",
      quantity: "100 tons",
      origin: "Durban, SA",
      destination: "Johannesburg, SA",
      carrier: "African Freight Lines",
      trackingNumber: "AFL-234567",
      status: "preparing",
      progress: 15,
      estimatedDelivery: "2024-01-25",
      currentLocation: "Durban Port, SA",
      lastUpdate: "4 hours ago",
      temperature: "18°C",
      humidity: "38%",
      route: [
        { location: "Durban Port, SA", time: "2024-01-12 10:00", status: "current", type: "preparation" },
        { location: "Pietermaritzburg, SA", time: "2024-01-20 12:00", status: "pending", type: "transit" },
        { location: "Johannesburg, SA", time: "2024-01-25 15:00", status: "pending", type: "delivery" }
      ],
      documents: ["Commercial Invoice", "Packing List", "Export Permit"],
      iot: {
        gps: true,
        temperature: true,
        shock: false,
        humidity: true
      }
    }
  ];

  const selectedShipmentData = shipments.find(s => s.id === selectedShipment);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "current": return "text-primary";
      case "in_transit": return "text-primary";
      case "preparing": return "text-status-pending";
      case "pending": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in_transit": return { variant: "default" as const, label: "In Transit" };
      case "preparing": return { variant: "secondary" as const, label: "Preparing" };
      case "delivered": return { variant: "default" as const, label: "Delivered" };
      case "delayed": return { variant: "destructive" as const, label: "Delayed" };
      default: return { variant: "outline" as const, label: "Unknown" };
    }
  };

  const getRouteIcon = (type: string) => {
    switch (type) {
      case "pickup": return Package;
      case "transit": return Truck;
      case "delivery": return CheckCircle2;
      case "preparation": return Clock;
      default: return MapPin;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Delivery Tracking</h2>
          <p className="text-muted-foreground">Real-time tracking of your shipments</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          Contact Logistics
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Shipment List */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="font-medium text-foreground">Active Shipments</h3>
          {shipments.map((shipment) => {
            const statusBadge = getStatusBadge(shipment.status);
            return (
              <Card 
                key={shipment.id} 
                className={`cursor-pointer transition-colors ${selectedShipment === shipment.id ? 'border-primary' : 'border-border/50 hover:border-primary/20'}`}
                onClick={() => setSelectedShipment(shipment.id)}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{shipment.commodity}</span>
                      <Badge variant={statusBadge.variant} className="text-xs">
                        {statusBadge.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{shipment.trackingNumber}</p>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{shipment.progress}%</span>
                      </div>
                      <Progress value={shipment.progress} className="h-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Tracking */}
        <div className="lg:col-span-3 space-y-6">
          {selectedShipmentData && (
            <>
              {/* Shipment Overview */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {selectedShipmentData.commodity}
                        <Badge variant={getStatusBadge(selectedShipmentData.status).variant}>
                          {getStatusBadge(selectedShipmentData.status).label}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span>Tracking: {selectedShipmentData.trackingNumber}</span>
                        <span>•</span>
                        <span>{selectedShipmentData.quantity}</span>
                        <span>•</span>
                        <span>Order: {selectedShipmentData.orderId}</span>
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Shipment Progress</span>
                      <span className="text-sm text-muted-foreground">{selectedShipmentData.progress}% Complete</span>
                    </div>
                    <Progress value={selectedShipmentData.progress} className="h-3" />
                  </div>

                  {/* Key Information */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">From</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedShipmentData.origin}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">To</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedShipmentData.destination}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">ETA</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedShipmentData.estimatedDelivery}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Carrier</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedShipmentData.carrier}</p>
                    </div>
                  </div>

                  {/* Current Status */}
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-primary">Current Location</p>
                        <p className="text-sm text-muted-foreground">{selectedShipmentData.currentLocation}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Last Update</p>
                        <p className="text-sm font-medium">{selectedShipmentData.lastUpdate}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Route Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Route Timeline
                  </CardTitle>
                  <CardDescription>Detailed tracking of shipment journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedShipmentData.route.map((stop, index) => {
                      const Icon = getRouteIcon(stop.type);
                      const isLast = index === selectedShipmentData.route.length - 1;
                      
                      return (
                        <div key={index} className="relative flex items-start gap-4">
                          {/* Timeline line */}
                          {!isLast && (
                            <div className="absolute left-6 top-8 w-0.5 h-8 bg-border"></div>
                          )}
                          
                          {/* Icon */}
                          <div className={`p-2 rounded-full ${stop.status === 'completed' ? 'bg-success/10' : stop.status === 'current' ? 'bg-primary/10' : 'bg-muted/50'}`}>
                            <Icon className={`w-4 h-4 ${getStatusColor(stop.status)}`} />
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className={`font-medium ${getStatusColor(stop.status)}`}>
                                {stop.location}
                              </p>
                              <Badge variant={stop.status === 'completed' ? 'default' : stop.status === 'current' ? 'secondary' : 'outline'}>
                                {stop.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{stop.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* IoT Monitoring & Documents */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* IoT Monitoring */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Thermometer className="w-5 h-5" />
                      Live Monitoring
                    </CardTitle>
                    <CardDescription>Real-time sensor data</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Temperature</span>
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        </div>
                        <p className="text-lg font-bold text-foreground mt-1">{selectedShipmentData.temperature}</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Humidity</span>
                          <CheckCircle2 className="w-4 h-4 text-success" />
                        </div>
                        <p className="text-lg font-bold text-foreground mt-1">{selectedShipmentData.humidity}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Active Sensors</p>
                      <div className="flex gap-2 flex-wrap">
                        {Object.entries(selectedShipmentData.iot).map(([sensor, active]) => (
                          <Badge key={sensor} variant={active ? "default" : "outline"}>
                            {sensor.toUpperCase()}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Documents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Shipment Documents
                    </CardTitle>
                    <CardDescription>Available documentation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {selectedShipmentData.documents.map((document, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:border-primary/20 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{document}</span>
                        </div>
                        <Button size="sm" variant="ghost">
                          Download
                        </Button>
                      </div>
                    ))}
                    
                    <Button variant="outline" className="w-full mt-4">
                      Request Additional Documents
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeliveryTracking;