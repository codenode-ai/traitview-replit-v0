import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { QuestionCard } from "./QuestionCard";
import { ChevronLeft, ChevronRight, CheckCircle, Save } from "lucide-react";
import { PublicAssessmentData, QuestionAnswer, TestQuestion, AssessmentResult } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface PublicAssessmentProps {
  data: PublicAssessmentData;
  accessLink: string;
}

export function PublicAssessment({ data, accessLink }: PublicAssessmentProps) {
  const { toast } = useToast();
  const { response, test, employee } = data;
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const questions = test.questions as TestQuestion[];
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  // Load existing answers if any
  useEffect(() => {
    if (response.answers) {
      const existingAnswers: Record<number, number> = {};
      response.answers.forEach((answer: QuestionAnswer) => {
        existingAnswers[answer.questionId] = answer.answer;
      });
      setAnswers(existingAnswers);
    }
  }, [response.answers]);

  const updateResponseMutation = useMutation({
    mutationFn: async (updateData: any) => {
      await apiRequest("PUT", `/api/public/response/${accessLink}`, updateData);
    },
    onSuccess: () => {
      setHasUnsavedChanges(false);
      toast({
        title: "Progresso salvo",
        description: "Suas respostas foram salvas automaticamente",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao salvar progresso",
        variant: "destructive",
      });
    },
  });

  const handleAnswerChange = (questionId: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
    setHasUnsavedChanges(true);

    // Auto-save after a short delay
    setTimeout(() => {
      saveProgress();
    }, 2000);
  };

  const saveProgress = () => {
    const updatedAnswers: QuestionAnswer[] = Object.entries(answers).map(([qId, answer]) => ({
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

    const result: AssessmentResult = {
      score: parseFloat(averageScore.toFixed(2)),
      range: interpretationRange?.label || "Indefinido",
      interpretation: `Pontuação média: ${averageScore.toFixed(2)} - ${interpretationRange?.label || "Indefinido"}`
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 rounded-lg">
        <h1 className="text-xl font-semibold">Avaliação Comportamental</h1>
        <p className="text-primary-foreground/80 mt-1">{test.name}</p>
        <p className="text-sm text-primary-foreground/70 mt-2">
          Colaborador: {employee.name}
        </p>
        <div className="mt-4">
          <Progress value={progress} className="h-2 bg-primary-foreground/20" />
          <p className="text-sm text-primary-foreground/80 mt-2">
            Pergunta {currentQuestionIndex + 1} de {totalQuestions}
          </p>
        </div>
      </div>

      {/* Question */}
      <QuestionCard
        question={currentQuestion}
        value={answers[currentQuestion.id]}
        onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
      />

      {/* Auto-save indicator */}
      {hasUnsavedChanges && (
        <div className="flex items-center justify-center text-sm text-amber-600">
          <Save className="w-4 h-4 mr-2" />
          Salvando automaticamente...
        </div>
      )}

      {/* Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              data-testid="previous-question-button"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>

            <div className="flex gap-2">
              {hasUnsavedChanges && (
                <Button
                  variant="outline"
                  onClick={saveProgress}
                  disabled={updateResponseMutation.isPending}
                  data-testid="save-progress-button"
                >
                  {updateResponseMutation.isPending ? (
                    <LoadingSpinner size="sm" className="mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Salvar
                </Button>
              )}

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

          {/* Progress indicators */}
          <div className="mt-4 flex justify-center">
            <div className="flex space-x-1">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index < currentQuestionIndex
                      ? "bg-green-500"
                      : index === currentQuestionIndex
                      ? "bg-primary"
                      : answers[questions[index].id]
                      ? "bg-blue-300"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
