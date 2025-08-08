import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Budget } from "@shared/schema";

export default function BudgetOverview() {
  const { data: budgets, isLoading } = useQuery<Budget[]>({
    queryKey: ["/api/budgets"],
  });

  if (isLoading) {
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Budget Overview</h2>
          <Link href="/budgets">
            <a className="text-firefly-600 hover:text-firefly-700 text-sm font-medium">View all budgets</a>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-2 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!budgets || budgets.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Budget Overview</h2>
          <Link href="/budgets">
            <a className="text-firefly-600 hover:text-firefly-700 text-sm font-medium">Create budgets</a>
          </Link>
        </div>
        <Card>
          <CardContent className="text-center py-8">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            <p className="text-gray-500">No budgets yet</p>
            <p className="text-sm text-gray-400 mt-1">Create budgets to track your spending</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Budget Overview</h2>
        <Link href="/budgets">
          <a className="text-firefly-600 hover:text-firefly-700 text-sm font-medium">View all budgets</a>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.slice(0, 3).map((budget) => {
          const budgetAmount = Number(budget.amount);
          const spent = 0; // TODO: Calculate actual spending
          const percentage = budgetAmount > 0 ? (spent / budgetAmount) * 100 : 0;
          const remaining = budgetAmount - spent;
          
          const getProgressColor = () => {
            if (percentage >= 100) return 'bg-red-500';
            if (percentage >= 80) return 'bg-yellow-500';
            return 'bg-green-500';
          };

          return (
            <Card key={budget.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-900">{budget.name}</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {budget.period}
                  </span>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">${spent.toFixed(2)}</span>
                    <span className="text-gray-600">/ ${budgetAmount.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${getProgressColor()}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <p className={`text-xs ${
                  remaining >= 0 ? 'text-gray-500' : 'text-red-600'
                }`}>
                  {remaining >= 0 
                    ? `$${remaining.toFixed(2)} remaining`
                    : `$${Math.abs(remaining).toFixed(2)} over budget`
                  }
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
