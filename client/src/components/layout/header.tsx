import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import NewTransactionModal from "@/components/modals/new-transaction-modal";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { user } = useAuth();
  const [showNewModal, setShowNewModal] = useState(false);

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setShowNewModal(true)}
                className="bg-firefly-600 hover:bg-firefly-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                New Transaction
              </Button>
              <div className="relative">
                <div className="flex items-center text-sm font-medium text-gray-700">
                  {user?.profileImageUrl && (
                    <img
                      className="w-8 h-8 rounded-full object-cover mr-2"
                      src={user.profileImageUrl}
                      alt="User avatar"
                    />
                  )}
                  <span>{user?.firstName || user?.email || "User"}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.location.href = '/api/logout'}
                    className="ml-4 text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                    </svg>
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <NewTransactionModal 
        open={showNewModal}
        onOpenChange={setShowNewModal}
      />
    </>
  );
}
