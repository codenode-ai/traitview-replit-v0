import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/layouts/AppLayout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Plus, Edit, Trash2, Upload } from "lucide-react";
import { Employee } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Employees() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: employees = [], isLoading } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const deleteEmployeeMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/employees/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      toast({
        title: "Sucesso",
        description: "Colaborador removido com sucesso",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao remover colaborador",
        variant: "destructive",
      });
    },
  });

  const columns = [
    {
      header: "Nome",
      accessor: "name" as keyof Employee,
    },
    {
      header: "Email",
      accessor: "email" as keyof Employee,
    },
    {
      header: "Cargo",
      accessor: "position" as keyof Employee,
    },
    {
      header: "Departamento",
      accessor: "department" as keyof Employee,
    },
    {
      header: "Status",
      accessor: (employee: Employee) => (
        <Badge variant={employee.active ? "default" : "secondary"}>
          {employee.active ? "Ativo" : "Inativo"}
        </Badge>
      ),
    },
    {
      header: "Ações",
      accessor: (employee: Employee) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            data-testid={`edit-employee-${employee.id}`}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => deleteEmployeeMutation.mutate(employee.id)}
            disabled={deleteEmployeeMutation.isPending}
            data-testid={`delete-employee-${employee.id}`}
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
          <h1 className="text-2xl font-bold text-gray-900">Colaboradores</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie os colaboradores da sua empresa
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" data-testid="import-csv-button">
            <Upload className="w-4 h-4 mr-2" />
            Importar CSV
          </Button>
          <Button data-testid="add-employee-button">
            <Plus className="w-4 h-4 mr-2" />
            Novo Colaborador
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Colaboradores</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={employees}
            columns={columns}
            searchable
            searchPlaceholder="Buscar colaboradores..."
            emptyMessage="Nenhum colaborador encontrado. Clique em 'Novo Colaborador' para adicionar."
          />
        </CardContent>
      </Card>
    </AppLayout>
  );
}
