import { ReactNode } from "react";
import { Pin, PinOff } from "lucide-react";
import { useDashboardPreferences } from "@/hooks/useDashboardPreferences";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface PinnableWidgetProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function PinnableWidget({ id, title, children, className = "" }: PinnableWidgetProps) {
  const { isWidgetPinned, pinWidget, unpinWidget, isUpdating } = useDashboardPreferences();
  const { toast } = useToast();
  
  const isPinned = isWidgetPinned(id);

  const handleTogglePin = () => {
    if (isPinned) {
      unpinWidget(id);
      toast({
        title: "Widget unpinned",
        description: `${title} has been unpinned from the top of your dashboard.`,
      });
    } else {
      pinWidget(id);
      toast({
        title: "Widget pinned",
        description: `${title} has been pinned to the top of your dashboard.`,
      });
    }
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Pin/Unpin button - appears on hover */}
      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleTogglePin}
          disabled={isUpdating}
          className="h-8 w-8 p-0 bg-white/80 hover:bg-white/90 border border-gray-200 shadow-sm"
          title={isPinned ? "Unpin widget" : "Pin widget to top"}
        >
          {isPinned ? (
            <PinOff className="h-4 w-4 text-orange-600" />
          ) : (
            <Pin className="h-4 w-4 text-gray-600" />
          )}
        </Button>
      </div>
      
      {/* Pin indicator for pinned widgets */}
      {isPinned && (
        <div className="absolute top-3 left-3 z-10">
          <div className="flex items-center space-x-1 bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
            <Pin className="h-3 w-3" />
            <span>Pinned</span>
          </div>
        </div>
      )}
      
      {children}
    </div>
  );
}