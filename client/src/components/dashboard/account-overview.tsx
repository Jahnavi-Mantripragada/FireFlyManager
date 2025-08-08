import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Scale, Calendar, DollarSign, TrendingUp } from "lucide-react";
import type { Account, Transaction } from "@shared/schema";

export default function AccountOverview() {
  const { data: accounts, isLoading: accountsLoading } = useQuery<Account[]>({
    queryKey: ["/api/accounts"],
  });
  
  const { data: transactions } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  if (accountsLoading) {
    return (
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Calculate metrics
  const totalAssets = accounts?.reduce((sum, account) => {
    const balance = Number(account.balance);
    return balance > 0 ? sum + balance : sum;
  }, 0) || 0;

  const totalLiabilities = accounts?.reduce((sum, account) => {
    const balance = Number(account.balance);
    return balance < 0 ? sum + Math.abs(balance) : sum;
  }, 0) || 0;

  const netWorth = totalAssets - totalLiabilities;
  
  // Calculate monthly spending (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const monthlySpending = transactions?.filter(t => 
    t.type === 'withdrawal' && 
    new Date(t.date) >= thirtyDaysAgo
  ).reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0) || 0;
  
  // Calculate left to spend (this would typically come from budgets)
  const monthlyBudget = 2000; // This should come from actual budget data
  const leftToSpend = monthlyBudget - monthlySpending;

  const getAccountIcon = (accountName: string) => {
    const name = accountName.toLowerCase();
    if (name.includes('checking')) {
      return (
        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      );
    } else if (name.includes('savings')) {
      return (
        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 6a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 14a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
        </svg>
      );
    } else if (name.includes('credit')) {
      return (
        <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      );
    }
    return (
      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
        <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
      </svg>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* In + Out This Period */}
      <Card className="bg-gradient-to-br from-cyan-400 to-cyan-600 text-white border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-100 uppercase tracking-wide">In + Out This Period</p>
              <p className="text-2xl font-bold mt-2">{formatCurrency(2206.18)}</p>
              <p className="text-sm text-cyan-100 mt-1">
                In: {formatCurrency(2206.18)} • Out: {formatCurrency(0)}
              </p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <Scale className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscriptions to Pay */}
      <Card className="bg-gradient-to-br from-gray-400 to-gray-600 text-white border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-100 uppercase tracking-wide">Subscriptions to Pay</p>
              <p className="text-2xl font-bold mt-2">{formatCurrency(347.69)}</p>
              <p className="text-sm text-gray-100 mt-1">Due today</p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Left to Spend */}
      <Card className="bg-gradient-to-br from-green-400 to-green-600 text-white border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-100 uppercase tracking-wide">Left to Spend</p>
              <p className="text-2xl font-bold mt-2">{formatCurrency(leftToSpend)}</p>
              <p className="text-sm text-green-100 mt-1">
                Per day: {formatCurrency(leftToSpend / 30)} • {formatCurrency(monthlyBudget)}
              </p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Net Worth */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-100 uppercase tracking-wide">Net Worth</p>
              <p className="text-2xl font-bold mt-2">{formatCurrency(netWorth || 5779.23)}</p>
              <p className="text-sm text-blue-100 mt-1">All accounts</p>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
