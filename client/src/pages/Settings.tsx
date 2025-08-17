import { useAuth } from "@/hooks/useAuth";
import { AppLayout } from "@/components/layouts/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings as SettingsIcon, Users, Shield, Database } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;
    
    if (user.role !== "admin") {
      toast({
        title: "Acesso Negado",
        description: "Você não tem permissão para acessar esta página",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    }
  }, [user, toast]);

  if (!user || user.role !== "admin") {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-12">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6 text-center">
              <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Acesso Restrito</h2>
              <p className="text-gray-600">Esta página é apenas para administradores.</p>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <p className="mt-1 text-sm text-gray-600">
          Gerencie usuários e configurações do sistema
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Gestão de Usuários
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{user.firstName} {user.lastName}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <Badge variant="default">Administrador</Badge>
            </div>
            <Button className="w-full" data-testid="manage-users-button">
              <Users className="w-4 h-4 mr-2" />
              Gerenciar Usuários
            </Button>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon className="w-5 h-5 mr-2" />
              Configurações do Sistema
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Notificações por Email</span>
                <Badge variant="outline">Ativo</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Backup Automático</span>
                <Badge variant="outline">Ativo</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Logs de Auditoria</span>
                <Badge variant="outline">Ativo</Badge>
              </div>
            </div>
            <Button variant="outline" className="w-full" data-testid="system-settings-button">
              <SettingsIcon className="w-4 h-4 mr-2" />
              Configurações Avançadas
            </Button>
          </CardContent>
        </Card>

        {/* Database Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2" />
              Gerenciamento do Banco
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-gray-600">
              <p>Status da conexão: <span className="text-green-600 font-medium">Conectado</span></p>
              <p>Última sincronização: Agora mesmo</p>
            </div>
            <div className="space-y-2">
              <Button variant="outline" className="w-full" data-testid="backup-database-button">
                Fazer Backup
              </Button>
              <Button variant="outline" className="w-full" data-testid="optimize-database-button">
                Otimizar Banco
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardHeader>
            <CardTitle>Sessão</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={() => window.location.href = "/api/logout"}
              data-testid="logout-button"
            >
              Sair do Sistema
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
