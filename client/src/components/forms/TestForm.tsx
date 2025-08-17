import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Test, TestQuestion, InterpretationRange } from "@/types";
import { Plus, Trash2, MoveUp, MoveDown } from "lucide-react";

const testFormSchema = z.object({
  code: z.string().min(1, "Código é obrigatório"),
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().optional(),
  category: z.string().optional(),
  questions: z.array(z.object({
    id: z.number(),
    text: z.string().min(1, "Texto da pergunta é obrigatório"),
    order: z.number(),
  })).min(10, "Mínimo de 10 perguntas obrigatório"),
  interpretationRanges: z.array(z.object({
    min: z.number().min(1).max(5),
    max: z.number().min(1).max(5),
    label: z.string().min(1, "Label é obrigatório"),
    color: z.string().min(1, "Cor é obrigatória"),
  })).min(3, "Mínimo de 3 faixas de interpretação"),
});

type TestFormData = z.infer<typeof testFormSchema>;

interface TestFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  test?: Test | null;
}

export function TestForm({ open, onOpenChange, test }: TestFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEditing = !!test;

  const form = useForm<TestFormData>({
    resolver: zodResolver(testFormSchema),
    defaultValues: {
      code: test?.code || "",
      name: test?.name || "",
      description: test?.description || "",
      category: test?.category || "",
      questions: test?.questions || [
        { id: 1, text: "", order: 1 },
        { id: 2, text: "", order: 2 },
        { id: 3, text: "", order: 3 },
        { id: 4, text: "", order: 4 },
        { id: 5, text: "", order: 5 },
        { id: 6, text: "", order: 6 },
        { id: 7, text: "", order: 7 },
        { id: 8, text: "", order: 8 },
        { id: 9, text: "", order: 9 },
        { id: 10, text: "", order: 10 },
      ],
      interpretationRanges: test?.interpretationRanges || [
        { min: 1, max: 2.5, label: "Baixo", color: "#ef4444" },
        { min: 2.6, max: 3.5, label: "Médio", color: "#f59e0b" },
        { min: 3.6, max: 5, label: "Alto", color: "#10b981" },
      ],
    },
  });

  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
    move: moveQuestion,
  } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const {
    fields: rangeFields,
    append: appendRange,
    remove: removeRange,
  } = useFieldArray({
    control: form.control,
    name: "interpretationRanges",
  });

  const createTestMutation = useMutation({
    mutationFn: async (data: TestFormData) => {
      const endpoint = isEditing ? `/api/tests/${test.id}` : "/api/tests";
      const method = isEditing ? "PUT" : "POST";
      await apiRequest(method, endpoint, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tests"] });
      toast({
        title: "Sucesso",
        description: isEditing 
          ? "Teste atualizado com sucesso" 
          : "Teste criado com sucesso",
      });
      onOpenChange(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: isEditing 
          ? "Falha ao atualizar teste" 
          : "Falha ao criar teste",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: TestFormData) => {
    // Ensure questions have proper order
    const orderedQuestions = data.questions.map((q, index) => ({
      ...q,
      id: index + 1,
      order: index + 1,
    }));

    createTestMutation.mutate({
      ...data,
      questions: orderedQuestions,
    });
  };

  const addQuestion = () => {
    const newId = questionFields.length + 1;
    appendQuestion({
      id: newId,
      text: "",
      order: newId,
    });
  };

  const addRange = () => {
    appendRange({
      min: 1,
      max: 5,
      label: "",
      color: "#6b7280",
    });
  };

  const handleClose = () => {
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto" data-testid="test-form-dialog">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar Teste" : "Novo Teste"}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? "Atualize as informações do teste abaixo."
              : "Crie um novo teste comportamental personalizado."}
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
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Código *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Ex: COM001" 
                            {...field} 
                            data-testid="input-test-code"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Categoria</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Ex: Comportamental" 
                            {...field} 
                            data-testid="input-test-category"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Nome do teste" 
                          {...field} 
                          data-testid="input-test-name"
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
                          placeholder="Descreva o objetivo deste teste" 
                          {...field} 
                          data-testid="input-test-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Questions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Perguntas ({questionFields.length})
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={addQuestion}
                    data-testid="button-add-question"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {questionFields.map((field, index) => (
                  <div key={field.id} className="flex items-start gap-2 p-4 border rounded-lg">
                    <div className="flex flex-col gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveQuestion(index, Math.max(0, index - 1))}
                        disabled={index === 0}
                        data-testid={`button-move-question-up-${index}`}
                      >
                        <MoveUp className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveQuestion(index, Math.min(questionFields.length - 1, index + 1))}
                        disabled={index === questionFields.length - 1}
                        data-testid={`button-move-question-down-${index}`}
                      >
                        <MoveDown className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name={`questions.${index}.text`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Pergunta {index + 1}</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Digite a pergunta aqui..." 
                                {...field} 
                                data-testid={`input-question-${index}`}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeQuestion(index)}
                      disabled={questionFields.length <= 10}
                      data-testid={`button-remove-question-${index}`}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                ))}
                
                {questionFields.length < 10 && (
                  <div className="text-sm text-amber-600 p-2 bg-amber-50 rounded">
                    Mínimo de 10 perguntas obrigatório. Adicione mais {10 - questionFields.length} pergunta(s).
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Interpretation Ranges */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Faixas de Interpretação ({rangeFields.length})
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={addRange}
                    data-testid="button-add-range"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {rangeFields.map((field, index) => (
                  <div key={field.id} className="flex items-end gap-2 p-4 border rounded-lg">
                    <FormField
                      control={form.control}
                      name={`interpretationRanges.${index}.min`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Mín</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="1" 
                              max="5" 
                              step="0.1" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                              data-testid={`input-range-min-${index}`}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`interpretationRanges.${index}.max`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Máx</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="1" 
                              max="5" 
                              step="0.1" 
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                              data-testid={`input-range-max-${index}`}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`interpretationRanges.${index}.label`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Label</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Ex: Alto" 
                              {...field} 
                              data-testid={`input-range-label-${index}`}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`interpretationRanges.${index}.color`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>Cor</FormLabel>
                          <FormControl>
                            <Input 
                              type="color" 
                              {...field} 
                              data-testid={`input-range-color-${index}`}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeRange(index)}
                      disabled={rangeFields.length <= 3}
                      data-testid={`button-remove-range-${index}`}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                ))}
                
                {rangeFields.length < 3 && (
                  <div className="text-sm text-amber-600 p-2 bg-amber-50 rounded">
                    Mínimo de 3 faixas de interpretação obrigatório.
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end space-x-2 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleClose}
                data-testid="button-cancel-test"
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={createTestMutation.isPending}
                data-testid="button-save-test"
              >
                {createTestMutation.isPending && (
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
