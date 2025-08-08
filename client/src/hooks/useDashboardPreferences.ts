import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export interface DashboardPreferences {
  pinnedWidgets: string[];
  widgetOrder: string[];
}

export function useDashboardPreferences() {
  const queryClient = useQueryClient();
  
  const { data: preferences, isLoading } = useQuery<DashboardPreferences>({
    queryKey: ["/api/dashboard/preferences"],
  });

  const updatePreferencesMutation = useMutation({
    mutationFn: async (newPreferences: Partial<DashboardPreferences>) => {
      return await fetch("/api/dashboard/preferences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPreferences),
      }).then(res => res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/preferences"] });
    },
  });

  const pinWidget = (widgetId: string) => {
    if (!preferences) return;
    
    const newPinnedWidgets = [...preferences.pinnedWidgets];
    if (!newPinnedWidgets.includes(widgetId)) {
      newPinnedWidgets.push(widgetId);
      updatePreferencesMutation.mutate({ pinnedWidgets: newPinnedWidgets });
    }
  };

  const unpinWidget = (widgetId: string) => {
    if (!preferences) return;
    
    const newPinnedWidgets = preferences.pinnedWidgets.filter(id => id !== widgetId);
    updatePreferencesMutation.mutate({ pinnedWidgets: newPinnedWidgets });
  };

  const reorderWidgets = (newOrder: string[]) => {
    if (!preferences) return;
    
    updatePreferencesMutation.mutate({ widgetOrder: newOrder });
  };

  const isWidgetPinned = (widgetId: string) => {
    return preferences?.pinnedWidgets.includes(widgetId) || false;
  };

  return {
    preferences,
    isLoading,
    pinWidget,
    unpinWidget,
    reorderWidgets,
    isWidgetPinned,
    isUpdating: updatePreferencesMutation.isPending,
  };
}