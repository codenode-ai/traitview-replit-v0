import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/layouts/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { CompetencyChart } from "@/components/charts/CompetencyChart";
import { Download, Filter, Calendar } from "lucide-react";
import { Response } from "@/types";

export default function Reports() {
  const { data: responses = [], isLoading } = useQuery<Response[]>({
    queryKey: ["/api/responses"],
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
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
          <p className="mt-1 text-sm text-gray-600">
            Análise detalhada dos resultados das avaliações
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" data-testid="filter-reports-button">
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button variant="outline" data-testid="date-range-button">
            <Calendar className="w-4 h-4 mr-2" />
            Período
          </Button>
          <Button data-testid="export-reports-button">
            <Download className="w-4 h-4 mr-2" />
            Exportar PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Competency Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Análise de Competências</CardTitle>
          </CardHeader>
          <CardContent>
            <CompetencyChart />
          </CardContent>
        </Card>

        {/* Response Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Resumo de Respostas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Total de Respostas</span>
                <span className="text-lg font-bold">{responses.length}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <span className="text-sm font-medium">Completadas</span>
                <span className="text-lg font-bold text-green-600">
                  {responses.filter(r => r.status === "completed").length}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium">Em Andamento</span>
                <span className="text-lg font-bold text-yellow-600">
                  {responses.filter(r => r.status === "in_progress").length}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Pendentes</span>
                <span className="text-lg font-bold text-gray-600">
                  {responses.filter(r => r.status === "pending").length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Relatórios Detalhados</CardTitle>
        </CardHeader>
        <CardContent>
          {responses.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Download className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum relatório disponível
              </h3>
              <p className="text-gray-500">
                Complete algumas avaliações para gerar relatórios
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Relatórios Disponíveis
              </h3>
              <p className="text-gray-500 mb-4">
                {responses.filter(r => r.status === "completed").length} avaliações completadas
              </p>
              <Button data-testid="generate-detailed-report-button">
                <Download className="w-4 h-4 mr-2" />
                Gerar Relatório Detalhado
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
}
