import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { Budget } from "@shared/schema";

export default function BudgetOverview() {
  const { data: budgets, isLoading } = useQuery<Budget[]>({
    queryKey: ["/api/budgets"],
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Sample budget data for demonstration
  const sampleBudgets = [
    { name: 'Groceries (Euro)', budgeted: 400, spent: 300, color: '#22c55e' },
    { name: 'Car (Euro)', budgeted: 300, spent: 140, color: '#f59e0b' },
    { name: 'Going out (Euro)', budgeted: 150, spent: 300, color: '#ef4444' },
  ];

  const chartData = sampleBudgets.map(budget => ({
    name: budget.name.replace(' (Euro)', ''),
    Budgeted: budget.budgeted,
    Spent: budget.spent,
    Remaining: Math.max(0, budget.budgeted - budget.spent),
    Overspent: budget.spent > budget.budgeted ? budget.spent - budget.budgeted : 0,
  }));

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Budgets and spending</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 animate-pulse bg-gray-200 rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">Budgets and spending</CardTitle>
          <Link href="/budgets">
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Go to your budgets
            </button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                className="text-xs text-gray-600"
              />
              <YAxis 
                tickFormatter={formatCurrency}
                axisLine={false}
                tickLine={false}
                className="text-xs text-gray-600"
              />
              <Tooltip 
                formatter={(value: any, name: string) => [formatCurrency(value), name]}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px'
                }}
              />
              <Legend />
              <Bar 
                dataKey="Budgeted" 
                stackId="a"
                fill="#94a3b8" 
                radius={[4, 4, 0, 0]}
                name="Budget"
              />
              <Bar 
                dataKey="Spent" 
                stackId="b"
                fill="#60a5fa"
                radius={[4, 4, 0, 0]}
                name="Spent"
              />
              <Bar 
                dataKey="Overspent" 
                stackId="b"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
                name="Overspent"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Budget breakdown below chart */}
        <div className="mt-6 space-y-4">
          {sampleBudgets.map((budget, index) => {
            const percentage = (budget.spent / budget.budgeted) * 100;
            const isOverspent = budget.spent > budget.budgeted;
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{budget.name}</span>
                  <span className="text-sm text-gray-500">
                    {formatCurrency(budget.spent)} / {formatCurrency(budget.budgeted)}
                  </span>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        isOverspent ? 'bg-red-500' : percentage >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  {isOverspent && (
                    <div className="text-xs text-red-600 mt-1">
                      Overspent by {formatCurrency(budget.spent - budget.budgeted)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
