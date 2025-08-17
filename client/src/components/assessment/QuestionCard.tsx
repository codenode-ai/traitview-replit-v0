import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { TestQuestion } from "@/types";

interface QuestionCardProps {
  question: TestQuestion;
  value?: number;
  onValueChange: (value: number) => void;
  className?: string;
}

export function QuestionCard({ question, value, onValueChange, className }: QuestionCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          {question.text}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            <span>Discordo Totalmente</span>
            <span>Concordo Totalmente</span>
          </div>

          <RadioGroup
            value={value?.toString() || ""}
            onValueChange={(stringValue) => onValueChange(parseInt(stringValue))}
            className="flex justify-center space-x-8"
          >
            {[1, 2, 3, 4, 5].map((scaleValue) => (
              <div key={scaleValue} className="flex flex-col items-center space-y-2">
                <RadioGroupItem
                  value={scaleValue.toString()}
                  id={`q${question.id}-${scaleValue}`}
                  className="w-6 h-6"
                  data-testid={`answer-${question.id}-${scaleValue}`}
                />
                <Label
                  htmlFor={`q${question.id}-${scaleValue}`}
                  className="text-sm font-medium cursor-pointer"
                >
                  {scaleValue}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
