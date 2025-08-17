import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { PublicAssessmentData, QuestionAnswer, TestQuestion } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function PublicAssessmentPage() {
  const [, params] = useRoute("/assessment/:accessLink");
  const { toast } = useToast();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  const { data, isLoading } = useQuery<PublicAssessmentData>({
    queryKey: [`/api/public/response/${params?.accessLink}`],
    enabled: !!params?.accessLink,
  });

  const updateResponseMutation = useMutation({
    mutationFn: async (updateData: any) => {
      await apiRequest("PUT", `/api/public/response/${params?.accessLink}`, updateData);
    },
    onSuccess: () => {
      toast({
        title: "Progresso salvo",
        description: "Suas respostas foram salvas automaticamente",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-xl font-bold text-gray-900 mb-2">
              Avaliação não encontrada
            </h1>
            <p className="text-gray-600">
              O link de acesso pode estar incorreto ou expirado.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { response, test, employee } = data;
  const questions = test.questions as TestQuestion[];
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerChange = (questionId: number, value: string) => {
    const numericValue = parseInt(value);
    setAnswers(prev => ({
      ...prev,
      [questionId]: numericValue
    }));

    // Auto-save progress
    const updatedAnswers: QuestionAnswer[] = Object.entries({
      ...answers,
      [questionId]: numericValue
    }).map(([qId, answer]) => ({
      questionId: parseInt(qId),
      answer,
      questionText: questions.find(q => q.id === parseInt(qId))?.text || ""
    }));

    updateResponseMutation.mutate({
      answers: updatedAnswers,
      status: "in_progress"
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    const finalAnswers: QuestionAnswer[] = Object.entries(answers).map(([questionId, answer]) => ({
      questionId: parseInt(questionId),
      answer,
      questionText: questions.find(q => q.id === parseInt(questionId))?.text || ""
    }));

    // Calculate result
    const totalScore = Object.values(answers).reduce((sum, answer) => sum + answer, 0);
    const averageScore = totalScore / Object.values(answers).length;
    
    const interpretationRange = test.interpretationRanges.find(range => 
      averageScore >= range.min && averageScore <= range.max
    );

    const result = {
      score: parseFloat(averageScore.toFixed(2)),
      range: interpretationRange?.label || "Indefinido",
      interpretation: `Pontuação média: ${averageScore.toFixed(2)}`
    };

    updateResponseMutation.mutate({
      answers: finalAnswers,
      result,
      status: "completed"
    });
  };

  const isCurrentQuestionAnswered = answers[currentQuestion.id] !== undefined;
  const allQuestionsAnswered = questions.every(q => answers[q.id] !== undefined);
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  if (response.status === "completed") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-2xl mx-4">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Avaliação Concluída!
            </h1>
            <p className="text-gray-600 mb-6">
              Obrigado por participar da avaliação comportamental.
              Seus resultados foram registrados com sucesso.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">
                {test.name}
              </h3>
              <p className="text-sm text-gray-600">
                {test.description}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-semibold">Avaliação Comportamental</h1>
          <p className="text-primary-foreground/80 mt-1">{test.name}</p>
          <div className="mt-4">
            <Progress value={progress} className="h-2 bg-primary-foreground/20" />
            <p className="text-sm text-primary-foreground/80 mt-2">
              Pergunta {currentQuestionIndex + 1} de {totalQuestions}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {currentQuestion.text}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span>Discordo Totalmente</span>
                <span>Concordo Totalmente</span>
              </div>

              <RadioGroup
                value={answers[currentQuestion.id]?.toString() || ""}
                onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
                className="flex justify-center space-x-8"
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <div key={value} className="flex flex-col items-center space-y-2">
                    <RadioGroupItem
                      value={value.toString()}
                      id={`q${currentQuestion.id}-${value}`}
                      className="w-6 h-6"
                      data-testid={`answer-${currentQuestion.id}-${value}`}
                    />
                    <Label
                      htmlFor={`q${currentQuestion.id}-${value}`}
                      className="text-sm font-medium"
                    >
                      {value}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {/* Navigation */}
              <div className="flex justify-between pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  data-testid="previous-question-button"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>

                {isLastQuestion ? (
                  <Button
                    onClick={handleComplete}
                    disabled={!allQuestionsAnswered || updateResponseMutation.isPending}
                    data-testid="complete-assessment-button"
                  >
                    {updateResponseMutation.isPending ? (
                      <LoadingSpinner size="sm" className="mr-2" />
                    ) : (
                      <CheckCircle className="w-4 h-4 mr-2" />
                    )}
                    Finalizar Avaliação
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    disabled={!isCurrentQuestionAnswered}
                    data-testid="next-question-button"
                  >
                    Próxima
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
