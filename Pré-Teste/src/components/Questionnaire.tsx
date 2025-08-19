
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import QuestionCard from "./QuestionCard";
import { useFormContext } from "react-hook-form";
import React, { useCallback } from "react";

interface Question {
  text: string;
  options: string[];
}

interface QuestionnaireProps {
  questionList: Question[];
  currentQuestion: number;
  setCurrentQuestion: (questionIndex: number) => void;
  isSubmitting: boolean;
  isQuestionAnswered: (questionIndex: number) => boolean;
  onSubmit: () => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = React.memo(
  ({
    questionList,
    currentQuestion,
    setCurrentQuestion,
    isSubmitting,
    isQuestionAnswered,
    onSubmit,
  }) => {
    const { watch, setValue } = useFormContext();

    const handleNext = useCallback(() => {
      setCurrentQuestion(currentQuestion + 1);
    }, [currentQuestion, setCurrentQuestion]);

    const handlePrev = useCallback(() => {
      setCurrentQuestion(currentQuestion - 1);
    }, [currentQuestion, setCurrentQuestion]);

    const currentAnswer = watch(`resposta_${currentQuestion}`);
    const currentConviction = watch(`conviccao_${currentQuestion}`);

    const onAnswerChange = useCallback(
      (value: string) => {
        setValue(`resposta_${currentQuestion}`, value, { shouldValidate: true });
      },
      [currentQuestion, setValue]
    );

    const onConvictionChange = useCallback(
      (value: number[]) => {
        setValue(`conviccao_${currentQuestion}`, value, { shouldValidate: true });
      },
      [currentQuestion, setValue]
    );

    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-xl">
            Seção de Avaliação - Pré Teste
          </CardTitle>
          <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 mt-4">
            <p className="text-yellow-400 font-medium">
              Ao responder, considere que cada questão possui uma única alternativa correta.
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <QuestionCard
            question={questionList[currentQuestion]}
            index={currentQuestion}
            currentAnswer={currentAnswer}
            currentConviction={currentConviction}
            onAnswerChange={onAnswerChange}
            onConvictionChange={onConvictionChange}
          />
          <div className="flex justify-between items-center mt-6 gap-2">
            <Button
              type="button"
              disabled={currentQuestion === 0}
              onClick={handlePrev}
              className="bg-slate-600 text-white hover:bg-slate-700 px-6"
            >
              Anterior
            </Button>
            {currentQuestion < questionList.length - 1 ? (
              <Button
                type="button"
                onClick={handleNext}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8"
                disabled={!isQuestionAnswered(currentQuestion)}
              >
                Próxima
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isSubmitting || !isQuestionAnswered(currentQuestion)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 flex items-center"
                onClick={onSubmit}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar Formulário"
                )}
              </Button>
            )}
          </div>
          <div className="text-xs text-gray-500 text-center mt-3">
            Você pode revisar as respostas voltando pelas perguntas
          </div>
        </CardContent>
      </Card>
    );
  }
);

Questionnaire.displayName = "Questionnaire";

export default Questionnaire;
