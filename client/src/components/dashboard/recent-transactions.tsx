import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import type { Transaction, Account } from "@shared/schema";

export default function RecentTransactions() {
  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });
  
  const { data: accounts } = useQuery<Account[]>({
    queryKey: ["/api/accounts"],
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Mock data for demonstration - should come from actual accounts
  const checkingAccount = accounts?.find(a => a.name.toLowerCase().includes('checking')) || {
    id: '1',
    name: 'Checking Account',
    balance: '417.58',
  };

  const savingsAccount = accounts?.find(a => a.name.toLowerCase().includes('savings')) || {
    id: '2', 
    name: 'Savings Account',
    balance: '2800.00',
  };

  // Mock transactions for right sidebar
  const mockTransactions = [
    { id: '1', description: 'Get some groceries', amount: 417.58, type: 'withdrawal' },
    { id: '2', description: 'Drinks with friends', amount: 449.52, type: 'withdrawal' },
    { id: '3', description: 'Cup of coffee to go', amount: 46.46, type: 'withdrawal' },
    { id: '4', description: 'Gas and electricity', amount: 416.58, type: 'withdrawal' },
    { id: '5', description: 'Cup of coffee to go', amount: 47.36, type: 'withdrawal' },
    { id: '6', description: 'Work for groceries', amount: 419.59, type: 'deposit' },
    { id: '7', description: 'Get gas', amount: 670.35, type: 'withdrawal' },
    { id: '8', description: 'More coffee', amount: 47.31, type: 'withdrawal' },
    { id: '9', description: 'Rent', amount: 899.00, type: 'withdrawal' },
    { id: '10', description: 'Doing groceries', amount: 46.49, type: 'withdrawal' },
  ];

  return (
    <div className="space-y-6">
      {/* Checking Account */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium text-blue-600">Checking Account</CardTitle>
            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-1" />
              Create
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTransactions.slice(0, 7).map((transaction, index) => (
              <div key={transaction.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className={`p-1 rounded ${
                    transaction.type === 'deposit' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'deposit' ? (
                      <ArrowDownLeft className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{transaction.description}</p>
                  </div>
                </div>
                <div className={`text-sm font-medium ${
                  transaction.type === 'deposit' ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {formatCurrency(transaction.amount)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Account Balance</span>
              <span className="text-lg font-bold text-gray-900">
                {formatCurrency(Number(checkingAccount.balance))}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Savings Account */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium text-blue-600">Savings Account</CardTitle>
            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-1" />
              Create
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <p className="text-sm text-gray-500">Save money</p>
            <div className="mt-4 pt-3 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Account Balance</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(Number(savingsAccount.balance))}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
