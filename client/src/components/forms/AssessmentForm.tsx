import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Assessment, Test, Employee } from "@/types";
import { Badge } from "@/components/ui/badge";
import { randomUUID } from "crypto";

const assessmentFormSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().optional(),
  testIds: z.array(z.string()).min(1, "Selecione pelo menos um teste"),
  selectedEmployees: z.array(z.string()).min(1, "Selecione pelo menos um colaborador"),
});

type AssessmentFormData = z.infer<typeof assessmentFormSchema>;

interface AssessmentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessment?: Assessment | null;
}

export function AssessmentForm({ open, onOpenChange, assessment }: AssessmentFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEditing = !!assessment;

  const { data: tests = [], isLoading: testsLoading } = useQuery<Test[]>({
    queryKey: ["/api/tests"],
  });

  const { data: employees = [], isLoading: employeesLoading } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const form = useForm<AssessmentFormData>({
    resolver: zodResolver(assessmentFormSchema),
    defaultValues: {
      name: assessment?.name || "",
      description: assessment?.description || "",
      testIds: assessment?.testIds || [],
      selectedEmployees: [],
    },
  });

  const createAssessmentMutation = useMutation({
    mutationFn: async (data: AssessmentFormData) => {
      const { selectedEmployees, ...assessmentData } = data;
      
      if (isEditing) {
        await apiRequest("PUT", `/api/assessments/${assessment.id}`, assessmentData);
      } else {
        // Create assessment
        const response = await apiRequest("POST", "/api/assessments", assessmentData);
        const createdAssessment = await response.json();
        
        // Create responses for each selected employee and test
        const responsePromises = [];
        for (const employeeId of selectedEmployees) {
          for (const testId of data.testIds) {
            const test = tests.find(t => t.id === testId);
            if (test) {
              const accessLink = `${crypto.randomUUID()}-${Date.now()}`;
              responsePromises.push(
                apiRequest("POST", "/api/responses", {
                  assessmentId: createdAssessment.id,
                  employeeId,
                  testId,
                  testVersion: test.version,
                  accessLink,
                  status: "pending",
                })
              );
            }
          }
        }
        
        await Promise.all(responsePromises);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assessments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/responses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Sucesso",
        description: isEditing 
          ? "Avaliação atualizada com sucesso" 
          : "Avaliação criada com sucesso",
      });
      onOpenChange(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: isEditing 
          ? "Falha ao atualizar avaliação" 
          : "Falha ao criar avaliação",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: AssessmentFormData) => {
    createAssessmentMutation.mutate(data);
  };

  const handleClose = () => {
    form.reset();
    onOpenChange(false);
  };

  if (testsLoading || employeesLoading) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[600px]">
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto" data-testid="assessment-form-dialog">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar Avaliação" : "Nova Avaliação"}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? "Atualize as informações da avaliação abaixo."
              : "Crie uma nova avaliação selecionando testes e colaboradores."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informações Básicas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da Avaliação *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Ex: Avaliação Q1 2024 - Liderança" 
                          {...field} 
                          data-testid="input-assessment-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Descreva o objetivo desta avaliação" 
                          {...field} 
                          data-testid="input-assessment-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Test Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Seleção de Testes</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="testIds"
                  render={() => (
                    <FormItem>
                      <FormLabel>Selecione os testes *</FormLabel>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {tests.map((test) => (
                          <FormField
                            key={test.id}
                            control={form.control}
                            name="testIds"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={test.id}
                                  className="flex flex-row items-start space-x-3 space-y-0 p-3 border rounded-lg"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(test.id)}
                                      onCheckedChange={(checked) => {
                                        const updatedValue = checked
                                          ? [...(field.value || []), test.id]
                                          : field.value?.filter((value) => value !== test.id);
                                        field.onChange(updatedValue);
                                      }}
                                      data-testid={`checkbox-test-${test.id}`}
                                    />
                                  </FormControl>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <FormLabel className="font-medium">
                                        {test.name}
                                      </FormLabel>
                                      <Badge variant={test.type === "official" ? "default" : "secondary"}>
                                        {test.type === "official" ? "Oficial" : "Custom"}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600">{test.description}</p>
                                    <p className="text-xs text-gray-500">
                                      {test.questions?.length || 0} perguntas • {test.category}
                                    </p>
                                  </div>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Employee Selection - Only show for new assessments */}
            {!isEditing && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Seleção de Colaboradores</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="selectedEmployees"
                    render={() => (
                      <FormItem>
                        <FormLabel>Selecione os colaboradores *</FormLabel>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {employees.map((employee) => (
                            <FormField
                              key={employee.id}
                              control={form.control}
                              name="selectedEmployees"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={employee.id}
                                    className="flex flex-row items-start space-x-3 space-y-0 p-3 border rounded-lg"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(employee.id)}
                                        onCheckedChange={(checked) => {
                                          const updatedValue = checked
                                            ? [...(field.value || []), employee.id]
                                            : field.value?.filter((value) => value !== employee.id);
                                          field.onChange(updatedValue);
                                        }}
                                        data-testid={`checkbox-employee-${employee.id}`}
                                      />
                                    </FormControl>
                                    <div className="flex-1">
                                      <FormLabel className="font-medium">
                                        {employee.name}
                                      </FormLabel>
                                      <p className="text-sm text-gray-600">{employee.email}</p>
                                      <p className="text-xs text-gray-500">
                                        {employee.position} • {employee.department}
                                      </p>
                                    </div>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            <div className="flex justify-end space-x-2 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleClose}
                data-testid="button-cancel-assessment"
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={createAssessmentMutation.isPending}
                data-testid="button-save-assessment"
              >
                {createAssessmentMutation.isPending && (
                  <LoadingSpinner size="sm" className="mr-2" />
                )}
                {isEditing ? "Atualizar" : "Criar"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
