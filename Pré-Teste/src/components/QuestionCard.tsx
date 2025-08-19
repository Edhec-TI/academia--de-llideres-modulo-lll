
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import React from "react";

interface Question {
  text: string;
  options: string[];
}

interface QuestionCardProps {
  question: Question;
  index: number;
  currentAnswer: string;
  currentConviction: number[];
  onAnswerChange: (value: string) => void;
  onConvictionChange: (value: number[]) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = React.memo(
  ({
    question,
    index,
    currentAnswer,
    currentConviction,
    onAnswerChange,
    onConvictionChange,
  }) => {
    const getConvictionImage = (value: number) =>
      value <= 30
        ? "https://w1.pngwing.com/pngs/241/505/png-transparent-boy-football-soccer-soccer-ball-cartoon-soccer-kick-player-throwing-a-ball-playing-sports-football-player-thumbnail.png"
        : value >= 70
        ? "https://i.pinimg.com/474x/86/50/6a/86506a9a77cc49da93bfc2584edce5c7.jpg"
        : "https://e7.pngegg.com/pngimages/48/293/png-clipart-painted-3d-3d-3d-villain-doubt-cartoon-creative-3d-thumbnail.png";

    const getConvictionText = (value: number) =>
      value <= 30
        ? "Baixa convicção"
        : value >= 70
        ? "Estou convicto da resposta"
        : "Estou em dúvida";

    return (
      <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">
            Pergunta {index + 1} de {10} {/* Hardcoded 10 for now, will be dynamic later */}
          </span>
        </div>
        <h3 className="text-white font-medium text-base leading-relaxed">
          {question.text} *
        </h3>
        <RadioGroup
          value={currentAnswer}
          onValueChange={onAnswerChange}
          className="space-y-3"
        >
          {question.options.map((option, optionIndex) => (
            <div key={optionIndex} className="flex items-start space-x-3">
              <RadioGroupItem
                value={option}
                id={`${index}-option-${optionIndex}`}
                className="border-white text-white mt-1 flex-shrink-0"
              />
              <Label
                htmlFor={`${index}-option-${optionIndex}`}
                className="text-gray-300 text-sm leading-relaxed cursor-pointer flex-1"
              >
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {/* Convicção */}
        <div className="mt-6 p-4 bg-slate-600/30 rounded-lg">
          <Label className="text-gray-300 font-medium mb-3 block">
            Nível de Convicção *
          </Label>
          <div className="space-y-4">
            <Slider
              value={currentConviction}
              onValueChange={onConvictionChange}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex items-center justify-center space-x-4">
              <img
                src={getConvictionImage(currentConviction[0])}
                alt="Conviction level"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-center">
                <div className="text-white font-bold text-lg">
                  {currentConviction[0]}%
                </div>
                <div className="text-gray-300 text-sm">
                  {getConvictionText(currentConviction[0])}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

QuestionCard.displayName = "QuestionCard";

export default QuestionCard;
