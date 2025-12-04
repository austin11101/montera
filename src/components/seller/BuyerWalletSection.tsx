import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wallet, 
  CreditCard, 
  Lock, 
  TrendingDown,
  TrendingUp,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from "lucide-react";

const BuyerWalletSection = () => {
  const [activeWalletTab, setActiveWalletTab] = useState("balance");

  const transactions = [
    {
      id: "TXN-B001", 
      type: "sent", 
      amount: 875000, 
      currency: "ZAR", 
      to: "Escrow Lock - Copper Cathode", 
      time: "1 hour ago",
      status: "completed"
    },
    {
      id: "TXN-B002", 
      type: "locked", 
      amount: 1250000, 
      currency: "ZAR", 
      to: "Escrow Hold - Lithium Carbonate", 
      time: "2 days ago",
      status: "pending"
    },
    {
      id: "TXN-B003", 
      type: "sent", 
      amount: 2100000, 
      currency: "ZAR", 
      to: "Escrow Lock - Rare Earth Elements", 
      time: "3 days ago",
      status: "completed"
    },
    {
      id: "TXN-B004", 
      type: "deposit", 
      amount: 5000000, 
      currency: "ZAR", 
      to: "Bank Wire Transfer", 
      time: "1 week ago",
      status: "completed"
    }
  ];

  const formatAmount = (amount: number, currency: string) => {
    return `${currency === 'ZAR' ? 'R' : ''}${amount.toLocaleString()}`;
  };

  const getTransactionIcon = (type: string, status: string) => {
    if (status === "pending") return Clock;
    if (status === "failed") return XCircle;
    
    switch (type) {
      case "sent": return ArrowUpRight;
      case "locked": return Lock;
      case "deposit": return ArrowDownLeft;
      default: return Wallet;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "pending": return "text-status-pending";
      case "failed": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "sent": return "text-destructive";
      case "locked": return "text-status-escrow";
      case "deposit": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Wallet Management</h2>
          <p className="text-muted-foreground">Manage your funds and payments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Funds
          </Button>
          <Button className="flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            Fund Order
          </Button>
        </div>
      </div>

      <Tabs value={activeWalletTab} onValueChange={setActiveWalletTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="balance">Balance</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="funding">Funding</TabsTrigger>
        </TabsList>

        <TabsContent value="balance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Available Balance */}
            <Card className="border-success/20 bg-success/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Wallet className="w-5 h-5 text-success" />
                  <span className="text-sm text-muted-foreground">Available Balance</span>
                </div>
                <p className="text-3xl font-bold text-success">R2,847,500</p>
                <p className="text-sm text-success/80 mt-2">Ready for purchases</p>
                <Button size="sm" className="mt-4 w-full">
                  Make Purchase
                </Button>
              </CardContent>
            </Card>

            {/* Locked in Escrow */}
            <Card className="border-status-escrow/20 bg-status-escrow/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-5 h-5 text-status-escrow" />
                  <span className="text-sm text-muted-foreground">Locked in Escrow</span>
                </div>
                <p className="text-3xl font-bold text-status-escrow">R3,225,000</p>
                <p className="text-sm text-status-escrow/80 mt-2">5 active orders</p>
                <Button size="sm" variant="outline" className="mt-4 w-full">
                  View Orders
                </Button>
              </CardContent>
            </Card>

            {/* Total Spent */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingDown className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Total Spent (30d)</span>
                </div>
                <p className="text-3xl font-bold text-primary">R8,750,000</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <p className="text-sm text-success">+22% from last month</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Activity
                <Button variant="ghost" size="sm">View All</Button>
              </CardTitle>
              <CardDescription>Your latest wallet transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.slice(0, 5).map((transaction) => {
                  const Icon = getTransactionIcon(transaction.type, transaction.status);
                  return (
                    <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/20 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${transaction.type === 'deposit' ? 'bg-success/10' : transaction.type === 'locked' ? 'bg-status-escrow/10' : 'bg-destructive/10'}`}>
                          <Icon className={`w-4 h-4 ${getTransactionColor(transaction.type)}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{transaction.to}</p>
                          <p className="text-sm text-muted-foreground">{transaction.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'deposit' ? '+' : '-'}{formatAmount(transaction.amount, transaction.currency)}
                        </p>
                        <Badge variant={transaction.status === 'completed' ? 'default' : transaction.status === 'pending' ? 'secondary' : 'destructive'}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Complete record of all wallet transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.map((transaction) => {
                  const Icon = getTransactionIcon(transaction.type, transaction.status);
                  return (
                    <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:border-primary/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${transaction.type === 'deposit' ? 'bg-success/10' : transaction.type === 'locked' ? 'bg-status-escrow/10' : 'bg-destructive/10'}`}>
                          <Icon className={`w-5 h-5 ${getTransactionColor(transaction.type)}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{transaction.to}</p>
                          <p className="text-sm text-muted-foreground">ID: {transaction.id}</p>
                          <p className="text-xs text-muted-foreground">{transaction.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-medium ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'deposit' ? '+' : '-'}{formatAmount(transaction.amount, transaction.currency)}
                        </p>
                        <Badge variant={transaction.status === 'completed' ? 'default' : transaction.status === 'pending' ? 'secondary' : 'destructive'}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="funding" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Bank Transfer
                </CardTitle>
                <CardDescription>Add funds via bank wire transfer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="font-medium text-foreground">Account Details</p>
                  <p className="text-sm text-muted-foreground mt-1">Bank: Monterra Escrow Services</p>
                  <p className="text-sm text-muted-foreground">Account: 4021-5567-8891-2</p>
                  <p className="text-sm text-muted-foreground">Reference: BUYER-{new Date().getFullYear()}-001</p>
                </div>
                <Button className="w-full">
                  Copy Account Details
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="w-5 h-5" />
                  Cryptocurrency
                </CardTitle>
                <CardDescription>Add funds using stablecoins</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">USDC</span>
                    <Badge variant="outline">Supported</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">USDT</span>
                    <Badge variant="outline">Supported</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">DAI</span>
                    <Badge variant="outline">Supported</Badge>
                  </div>
                </div>
                <Button className="w-full">
                  Add Crypto Funds
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BuyerWalletSection;