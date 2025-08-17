import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/layouts/AppLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Plus, Edit, Trash2, Wand2 } from "lucide-react";
import { Test } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

export default function Tests() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  
  const { data: tests = [], isLoading } = useQuery<Test[]>({
    queryKey: ["/api/tests"],
  });

  const seedTestsMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/seed/tests");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tests"] });
      toast({
        title: "Sucesso",
        description: "Testes oficiais criados com sucesso",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao criar testes oficiais",
        variant: "destructive",
      });
    },
  });

  const deleteTestMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/tests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tests"] });
      toast({
        title: "Sucesso",
        description: "Teste removido com sucesso",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao remover teste",
        variant: "destructive",
      });
    },
  });

  const columns = [
    {
      header: "Código",
      accessor: "code" as keyof Test,
    },
    {
      header: "Nome",
      accessor: "name" as keyof Test,
    },
    {
      header: "Categoria",
      accessor: "category" as keyof Test,
    },
    {
      header: "Tipo",
      accessor: (test: Test) => (
        <Badge variant={test.type === "official" ? "default" : "secondary"}>
          {test.type === "official" ? "Oficial" : "Customizado"}
        </Badge>
      ),
    },
    {
      header: "Perguntas",
      accessor: (test: Test) => `${test.questions?.length || 0} perguntas`,
    },
    {
      header: "Ações",
      accessor: (test: Test) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            data-testid={`edit-test-${test.id}`}
          >
            <Edit className="w-4 h-4" />
          </Button>
          {test.type !== "official" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => deleteTestMutation.mutate(test.id)}
              disabled={deleteTestMutation.isPending}
              data-testid={`delete-test-${test.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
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
          <h1 className="text-2xl font-bold text-gray-900">Biblioteca de Testes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie testes oficiais e crie testes customizados
          </p>
        </div>
        <div className="flex gap-3">
          {user?.role === "admin" && tests.filter(t => t.type === "official").length === 0 && (
            <Button 
              variant="outline" 
              onClick={() => seedTestsMutation.mutate()}
              disabled={seedTestsMutation.isPending}
              data-testid="seed-tests-button"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Criar Testes Oficiais
            </Button>
          )}
          <Button data-testid="create-test-button">
            <Plus className="w-4 h-4 mr-2" />
            Novo Teste
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Testes</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={tests}
            columns={columns}
            searchable
            searchPlaceholder="Buscar testes..."
            emptyMessage="Nenhum teste encontrado. Clique em 'Novo Teste' para criar ou 'Criar Testes Oficiais' se for administrador."
          />
        </CardContent>
      </Card>
    </AppLayout>
  );
}
