import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import AccountOverview from "@/components/dashboard/account-overview";
import ChartsSection from "@/components/dashboard/charts-section";
import BudgetOverview from "@/components/dashboard/budget-overview";
import RecentTransactions from "@/components/dashboard/recent-transactions";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-firefly-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dashboard" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Welcome to Firefly III</h1>
              <p className="text-gray-600 dark:text-gray-300">
                On this page you get a quick overview of your finances. For more information, check out{" "}
                <span className="text-blue-600">Accounts</span> and of course the{" "}
                <span className="text-blue-600">Budgets</span> and{" "}
                <span className="text-blue-600">Reports</span> pages. Or just take a look around and see where you end up.
              </p>
            </div>
            
            <AccountOverview />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <div className="lg:col-span-2">
                <ChartsSection />
                <BudgetOverview />
              </div>
              <div className="lg:col-span-1">
                <RecentTransactions />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
