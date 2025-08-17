import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/layouts/AppLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { Assessment } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Assessments() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: assessments = [], isLoading } = useQuery<Assessment[]>({
    queryKey: ["/api/assessments"],
  });

  const deleteAssessmentMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/assessments/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments"] });
      toast({
        title: "Sucesso",
        description: "Avaliação removida com sucesso",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao remover avaliação",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return <Badge variant="secondary">Rascunho</Badge>;
      case "active":
        return <Badge variant="default">Ativa</Badge>;
      case "completed":
        return <Badge variant="outline">Concluída</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const columns = [
    {
      header: "Nome",
      accessor: "name" as keyof Assessment,
    },
    {
      header: "Descrição",
      accessor: "description" as keyof Assessment,
      className: "max-w-md truncate",
    },
    {
      header: "Status",
      accessor: (assessment: Assessment) => getStatusBadge(assessment.status),
    },
    {
      header: "Testes",
      accessor: (assessment: Assessment) => `${assessment.testIds?.length || 0} testes`,
    },
    {
      header: "Criado em",
      accessor: (assessment: Assessment) => 
        new Date(assessment.createdAt).toLocaleDateString("pt-BR"),
    },
    {
      header: "Ações",
      accessor: (assessment: Assessment) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            data-testid={`view-assessment-${assessment.id}`}
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            data-testid={`edit-assessment-${assessment.id}`}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => deleteAssessmentMutation.mutate(assessment.id)}
            disabled={deleteAssessmentMutation.isPending}
            data-testid={`delete-assessment-${assessment.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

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
          <h1 className="text-2xl font-bold text-gray-900">Avaliações</h1>
          <p className="mt-1 text-sm text-gray-600">
            Crie e gerencie avaliações comportamentais
          </p>
        </div>
        <Button data-testid="create-assessment-button">
          <Plus className="w-4 h-4 mr-2" />
          Nova Avaliação
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Avaliações</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={assessments}
            columns={columns}
            searchable
            searchPlaceholder="Buscar avaliações..."
            emptyMessage="Nenhuma avaliação encontrada. Clique em 'Nova Avaliação' para criar."
          />
        </CardContent>
      </Card>
    </AppLayout>
  );
}
