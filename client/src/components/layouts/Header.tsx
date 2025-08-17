import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Search, Bell, Menu } from "lucide-react";

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const { user } = useAuth();

  return (
    <div className="relative z-10 flex h-16 flex-shrink-0 bg-white border-b border-gray-200 shadow-sm">
      <Button
        variant="ghost"
        size="sm"
        onClick={onMobileMenuToggle}
        className="border-r border-gray-200 px-4 text-gray-400 lg:hidden"
        data-testid="mobile-menu-toggle"
      >
        <Menu className="w-5 h-5" />
      </Button>

      <div className="flex flex-1 justify-between px-4 lg:px-6">
        <div className="flex flex-1">
          <div className="flex w-full md:ml-0">
            <div className="relative w-full max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="text-gray-400 w-4 h-4" />
              </div>
              <Input
                className="pl-10"
                placeholder="Buscar..."
                type="search"
                data-testid="header-search"
              />
            </div>
          </div>
        </div>

        <div className="ml-4 flex items-center md:ml-6">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">
              3
            </span>
          </Button>

          {/* User menu */}
          <div className="relative ml-3">
            <Button variant="ghost" size="sm" className="p-0" data-testid="user-menu-button">
              <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-medium text-sm">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </span>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
