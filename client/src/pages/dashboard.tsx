import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useDashboardPreferences } from "@/hooks/useDashboardPreferences";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import AccountOverview from "@/components/dashboard/account-overview";
import ChartsSection from "@/components/dashboard/charts-section";
import BudgetOverview from "@/components/dashboard/budget-overview";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import { PinnableWidget } from "@/components/dashboard/pinnable-widget";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Pin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const { preferences, isLoading: preferencesLoading } = useDashboardPreferences();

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

  // Define available widgets with their components
  const availableWidgets: Record<string, { component: JSX.Element; title: string; gridClass: string }> = {
    'metrics': { 
      component: <AccountOverview />, 
      title: 'Financial Metrics',
      gridClass: 'col-span-full'
    },
    'accounts-chart': { 
      component: <ChartsSection />, 
      title: 'Account Charts',
      gridClass: 'lg:col-span-2'
    },
    'budget-overview': { 
      component: <BudgetOverview />, 
      title: 'Budget Overview',
      gridClass: 'lg:col-span-2'
    },
    'recent-transactions': { 
      component: <RecentTransactions />, 
      title: 'Recent Transactions',
      gridClass: 'lg:col-span-1'
    }
  };

  // Get pinned and unpinned widgets
  const pinnedWidgets = preferences?.pinnedWidgets || [];
  const allWidgetIds = Object.keys(availableWidgets);
  const unpinnedWidgets = allWidgetIds.filter(id => !pinnedWidgets.includes(id));

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dashboard" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Welcome to Firefly III</h1>
                  <p className="text-gray-600 dark:text-gray-300">
                    On this page you get a quick overview of your finances. Pin your most-used widgets to keep them at the top.
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Pin className="h-4 w-4" />
                  <span>Hover over widgets to pin them</span>
                </div>
              </div>
            </div>

            {/* Pinned widgets section */}
            {pinnedWidgets.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Pin className="h-5 w-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Pinned Widgets</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {pinnedWidgets.map(widgetId => {
                    const widget = availableWidgets[widgetId];
                    if (!widget) return null;
                    return (
                      <PinnableWidget
                        key={`pinned-${widgetId}`}
                        id={widgetId}
                        title={widget.title}
                        className={widget.gridClass}
                      >
                        {widget.component}
                      </PinnableWidget>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Regular widgets section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {unpinnedWidgets.map(widgetId => {
                const widget = availableWidgets[widgetId];
                if (!widget) return null;
                return (
                  <PinnableWidget
                    key={`unpinned-${widgetId}`}
                    id={widgetId}
                    title={widget.title}
                    className={widget.gridClass}
                  >
                    {widget.component}
                  </PinnableWidget>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
