import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Wallet, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Lock, 
  Clock,
  Banknote,
  Coins
} from "lucide-react";

interface WalletSectionProps {
  expanded?: boolean;
}

export const WalletSection = ({ expanded = false }: WalletSectionProps) => {
  const transactions = [
    { 
      id: "TXN-001", 
      type: "received", 
      amount: 125000, 
      currency: "ZAR", 
      from: "Escrow Release - Copper Cathode", 
      time: "2 hours ago",
      status: "completed"
    },
    { 
      id: "TXN-002", 
      type: "locked", 
      amount: 75000, 
      currency: "ZAR", 
      from: "Escrow Lock - Lithium Carbonate", 
      time: "1 day ago",
      status: "pending"
    },
    { 
      id: "TXN-003", 
      type: "received", 
      amount: 200000, 
      currency: "ZAR", 
      from: "Escrow Release - Rare Earth Elements", 
      time: "3 days ago",
      status: "completed"
    }
  ];

  const formatAmount = (amount: number, currency: string) => {
    return `${currency === 'ZAR' ? 'R' : ''}${amount.toLocaleString()}`;
  };

  return (
    <Card className="border-border shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          Custodial Wallet
        </CardTitle>
        <CardDescription>
          Your secure trading wallet balance and transactions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Balance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-success/10 to-success/5 border border-success/20">
              <div className="flex items-center gap-2 mb-2">
                <Banknote className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground">Available Balance</span>
              </div>
              <p className="text-2xl font-bold text-success">R847,250</p>
              <p className="text-xs text-success/80 mt-1">Ready for withdrawal</p>
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-br from-status-escrow/10 to-status-escrow/5 border border-status-escrow/20">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4 text-status-escrow" />
                <span className="text-sm text-muted-foreground">Escrow Balance</span>
              </div>
              <p className="text-2xl font-bold text-status-escrow">R485,000</p>
              <p className="text-xs text-status-escrow/80 mt-1">3 pending trades</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 border-success text-success hover:bg-success-muted">
              <ArrowDownLeft className="w-4 h-4 mr-2" />
              Withdraw Funds
            </Button>
            <Button variant="outline" className="flex-1">
              <ArrowUpRight className="w-4 h-4 mr-2" />
              View History
            </Button>
          </div>

          {expanded && (
            <>
              <Separator />
              
              {/* Recent Transactions */}
              <div>
                <h4 className="font-medium text-foreground mb-3">Recent Transactions</h4>
                <div className="space-y-3">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          tx.type === 'received' 
                            ? 'bg-success-muted text-success' 
                            : 'bg-status-escrow/10 text-status-escrow'
                        }`}>
                          {tx.type === 'received' ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{tx.from}</p>
                          <p className="text-xs text-muted-foreground">{tx.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${
                          tx.type === 'received' ? 'text-success' : 'text-status-escrow'
                        }`}>
                          {tx.type === 'received' ? '+' : ''}{formatAmount(tx.amount, tx.currency)}
                        </p>
                        <Badge variant="secondary" className={
                          tx.status === 'completed' ? 'bg-success-muted text-success' : 'bg-muted text-muted-foreground'
                        }>
                          {tx.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {!expanded && (
            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Last transaction: 2 hours ago
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};