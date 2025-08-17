import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import {
  Home,
  Users,
  ClipboardList,
  ListTodo,
  ChartBar,
  Settings,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Colaboradores", href: "/employees", icon: Users },
  { name: "Biblioteca de Testes", href: "/tests", icon: ClipboardList },
  { name: "Avaliações", href: "/assessments", icon: ListTodo },
  { name: "Relatórios", href: "/reports", icon: ChartBar },
  { name: "Configurações", href: "/settings", icon: Settings, adminOnly: true },
];

export function Sidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  return (
    <div className="hidden lg:flex lg:flex-shrink-0">
      <div className="flex w-64 flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-white border-r border-gray-200">
          <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
            {/* Logo/Brand */}
            <div className="flex flex-shrink-0 items-center px-4">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <ChartBar className="text-primary-foreground w-4 h-4" />
              </div>
              <span className="ml-3 text-xl font-semibold text-gray-900">TraitView</span>
            </div>

            {/* Navigation Menu */}
            <nav className="mt-8 flex-1 space-y-1 px-2" data-testid="sidebar-navigation">
              {navigation.map((item) => {
                // Hide admin-only items for non-admin users
                if (item.adminOnly && user?.role !== "admin") {
                  return null;
                }

                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <Link key={item.name} href={item.href}>
                    <a
                      className={cn(
                        "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                        isActive
                          ? "bg-primary/10 border-r-2 border-primary text-primary"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                      )}
                      data-testid={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Icon
                        className={cn(
                          "mr-3 w-4 h-4",
                          isActive
                            ? "text-primary"
                            : "text-gray-400 group-hover:text-gray-500"
                        )}
                      />
                      {item.name}
                    </a>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile Section */}
          <div className="flex flex-shrink-0 border-t border-gray-200 p-4">
            <div className="group block flex-shrink-0 w-full">
              <div className="flex items-center">
                <div className="h-9 w-9 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-medium text-sm">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </span>
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500 truncate capitalize">
                    {user?.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
