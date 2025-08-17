import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layouts/AppLayout";
import { StatCard } from "@/components/ui/stat-card";
import { CompetencyChart } from "@/components/charts/CompetencyChart";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, CheckCircle, Clock, Percent, Plus, UserPlus, Edit, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { DashboardStats } from "@/types";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Visão geral das avaliações comportamentais
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Colaboradores Ativos"
          value={stats?.activeEmployees || 0}
          icon={Users}
          iconColor="text-primary-600"
          bgColor="bg-primary-100"
        />
        <StatCard
          title="Avaliações Completas"
          value={stats?.completedAssessments || 0}
          icon={CheckCircle}
          iconColor="text-green-600"
          bgColor="bg-green-100"
        />
        <StatCard
          title="Pendentes"
          value={stats?.pendingAssessments || 0}
          icon={Clock}
          iconColor="text-yellow-600"
          bgColor="bg-yellow-100"
        />
        <StatCard
          title="Taxa Conclusão"
          value={`${stats?.completionRate || 0}%`}
          icon={Percent}
          iconColor="text-teal-600"
          bgColor="bg-teal-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Assessments */}
        <Card>
          <CardHeader>
            <CardTitle>Avaliações Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Empty state - no mock data as per guidelines */}
              <div className="text-center py-8 text-gray-500">
                <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p>Nenhuma avaliação encontrada</p>
                <p className="text-sm">Crie uma nova avaliação para começar</p>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <Link href="/reports">
                <a className="text-sm font-medium text-primary hover:text-primary/80" data-testid="link-view-all-reports">
                  Ver todos →
                </a>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Competency Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Competência</CardTitle>
            <CardDescription>
              Análise das competências mais avaliadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CompetencyChart />
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
          <CardDescription>
            Acesse rapidamente as funcionalidades mais utilizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/assessments">
              <a 
                className="flex flex-col items-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                data-testid="quick-action-create-assessment"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Plus className="text-primary w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-900">Nova Avaliação</span>
                <span className="text-xs text-gray-500 mt-1">Criar avaliação para colaboradores</span>
              </a>
            </Link>

            <Link href="/employees">
              <a 
                className="flex flex-col items-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors"
                data-testid="quick-action-add-employee"
              >
                <div className="h-12 w-12 bg-teal-100 rounded-lg flex items-center justify-center mb-3">
                  <UserPlus className="text-teal-600 w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-900">Adicionar Colaborador</span>
                <span className="text-xs text-gray-500 mt-1">Cadastrar novo funcionário</span>
              </a>
            </Link>

            <Link href="/tests">
              <a 
                className="flex flex-col items-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors"
                data-testid="quick-action-create-test"
              >
                <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-3">
                  <Edit className="text-yellow-600 w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-900">Criar Teste</span>
                <span className="text-xs text-gray-500 mt-1">Desenvolver teste customizado</span>
              </a>
            </Link>

            <Link href="/reports">
              <a 
                className="flex flex-col items-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
                data-testid="quick-action-view-reports"
              >
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                  <TrendingUp className="text-green-600 w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-900">Ver Relatórios</span>
                <span className="text-xs text-gray-500 mt-1">Analisar resultados</span>
              </a>
            </Link>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
