import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import SuccessDialog from "./SuccessDialog";
import ErrorPopup from "./ErrorPopup";
import { supabase } from "@/integrations/supabase/client";

// Perguntas para mapeamento
const questionList = [
  {
    text: "1) Como podemos usar a cultura MAKE dentro do ambiente de trabalho, para gerar conhecimento e domínio de processos seguros na prevenção de acidentes do Trabalho?",
    options: [
      "Trabalho em grupo com foco na prevenção de acidentes do trabalho.",
      "Trabalho em grupo com simuladores digitais.",
      "Aprender fazendo, construção e manuseio de protótipos de segurança, criação de oficinas e práticas seguras em grupo.",
      "Realização de pré-teste e pós-teste para aferição de retenção de aprendizagem.",
    ],
  },
  {
    text: "2) Qual a importância de entendermos o estudo sobre o choque de gerações para modelagem de comportamentos de risco dos empregados.",
    options: [
      "Valorizar a adversidade e precisão nos estímulos e feedback de modelagem de comportamento.",
      "Entender como eles pensam e agem para prevenção de acidentes.",
      "Entender que a geração Y precisa de cuidados especiais para prevenção de acidentes.",
      "Que a geração X tem paradigmas muito fortes para serem quebrados.",
    ],
  },
  {
    text: "3) Assinale a característica de uma LIDERANÇA GENUÍNA E VERDADEIRA, para prevenção da vida?",
    options: [
      "Gestão é priorização da manutenção de ambiente saudável, seguro e sustentável.",
      "Nunca deixar o empregado exposto a um risco sem a devida medida de controle.",
      "Não ser complacente ao comportamento de risco e coerência entre o discurso e a prática na prevenção de acidentes.",
      "Todas estão certas.",
    ],
  },
  {
    text: "4) Como podemos definir andragogia associada na saúde e segurança do trabalho?",
    options: [
      "É a ciência de aprendizado em saúde e segurança do trabalho.",
      "São métodos de aprendizagem em saúde e segurança do trabalho.",
      "É a ciência que estuda a educação de adultos na prevenção da saúde e segurança no trabalho.",
      "É a ciência de educação comportamental em saúde e segurança do trabalho.",
    ],
  },
  {
    text: "5) O que é comunicação segundo a visão de CHIAVENATO associada ao trabalho seguro?",
    options: [
      "É o processo de falar claramente para empregado os riscos da tarefa.",
      "A informação simplesmente transmitida, mas não INTERPRETADA, não foi comunicada.",
      "É o processo de transmitir informações pautadas nos procedimentos seguros.",
      "É usar meios de comunicação moderna para garantir que a informação chegue ao destinatário.",
    ],
  },
  {
    text: "6) Quais os passos para realizar DDS andragógico de qualidade e eficiente na prevenção da vida.?",
    options: [
      "a) Aquecimento – Revisão – Conexão – Discussão – Combinados - Encerramento.",
      "b) Acolhimento – Questionamento - Tarefa do dia – Discussão - Encerramento.",
      "c) Reflexão de abertura – Tema do dia – agradecimento – Reflexão - Fechamento",
      "d) Recepção – Tema planejado anualmente – Discussão - Encerramento",
    ],
  },
  {
    text: "7) No Band of Brothers qual a lição que tivemos da estratégia do Tenente Winters, associado a segurança do trabalho?",
    options: [
      "Cuidar da tropa e cumprir a missão.",
      "b) Cumprir a missão e gerar resultados.",
      "c) Gerar resultados sustentável.",
      "d) Não se acovardar diante a um risco.",
    ],
  },
  {
    text: "8) Qual o pilar que serve como base de sustentação da Liderança, conforme os 12 Pilares da Liderança do Brigadeiro William Cohen?",
    options: [
      "a) Conheça o seu negócio.",
      "b) Confiança.",
      "c) Autenticidade.",
      "d) Integridade.",
    ],
  },
  {
    text: "9) Qual a classificação dos 5 pilares da Inteligência Emocional associado a segurança do trabalho?",
    options: [
      "a) Feedback – Motivação – Relacionamento – Reflexão - Observação.",
      "b) Autoconhecimento – Autorregulação – Motivação – Empatia - Habilidades Sociais.",
      "c) Conhecimento – Abordagem – Relacionamento – Respeito - Comunicação.",
      "d) Leitura Corporal – Reflexão – Respeito – Feedback – Repreensão.",
    ],
  },
  {
    text: "10) Descreva as etapas do Diálogo Comportamental, uma ferramenta que reeduca no comportamento seguro em campo.",
    options: [
      "a) Apresentação – Abordagem – Debate – Conclusão - Registro.",
      "b) Abordagem – Feedback – Agradecimento – Fechamento.",
      "c) Planejamento – Apresentação - Observação – Abordagem/reflexão – Compromisso - Registro.",
      "d) Apresentação – Feedback – Apontar o problema – Compromisso - Registro",
    ],
  },
];

const initialFormData = {
  nomeCompleto: "",
  cpf: "",
  ...Object.fromEntries(
    questionList.map((_, i) => [
      [`resposta_${i}`, ""],
      [`conviccao_${i}`, [50]],
    ]).flat()
  ),
};

const PreTestForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCpf, setIsLoadingCpf] = useState(false);
  const [cpfFound, setCpfFound] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>(initialFormData);

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const onlyDigits = value.replace(/\D/g, "");
    if (onlyDigits.length <= 11) {
      setFormData((prev) => ({ ...prev, cpf: onlyDigits }));
    }
  };

  const handleCpfBlur = async () => {
    const { cpf } = formData;
    if (cpf.length !== 11) {
      return;
    }

    setIsLoadingCpf(true);
    try {
      const { data, error } = await supabase
        .from("Cadastro_Alunos_Mod_lll")
        .select("cpf")
        .eq("cpf", cpf)
        .single();

      if (error && error.code !== "PGRST116") {
        throw error;
      }

      if (data) {
        setCpfFound(true);
        toast({
          title: "CPF encontrado!",
          description: "Você pode continuar o preenchimento do formulário.",
        });
      } else {
        setShowErrorPopup(true);
      }
    } catch (error) {
      console.error("Erro ao verificar CPF:", error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao verificar o CPF. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingCpf(false);
    }
  };

  const validateForm = () => {
    if (!formData.nomeCompleto.trim() || !formData.cpf.trim()) {
      showError("Campo obrigatório não preenchido", "Nome completo e CPF são obrigatórios.");
      return false;
    }
    for (let i = 0; i < questionList.length; i++) {
      if (!formData[`resposta_${i}`]) {
        showError("Pergunta não respondida", `Responda à pergunta ${i + 1} para continuar.`);
        return false;
      }
    }
    return true;
  };

  const showError = (title: string, description: string) =>
    toast({ title, description, variant: "destructive" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const horaFormatada = new Date().toLocaleTimeString("pt-BR", { hour12: false });

    const payload: Record<string, any> = {
      nome_aluno: formData.nomeCompleto,
      cpf: formData.cpf,
      hora_treinamento: horaFormatada,
    };

    for (let i = 0; i < questionList.length; i++) {
      let resposta = formData[`resposta_${i}`] ?? "";
      resposta = cleanOptionPrefix(resposta);
      payload[`pergunta${String(i + 1).padStart(2, "0")}`] = resposta;
      payload[`conviccaopergunta${String(i + 1).padStart(2, "0")}`] = formData[`conviccao_${i}`][0];
    }

    try {
      const { error } = await (supabase as any)
        .from("pre_teste")
        .insert([payload]);
      if (error) {
        showError("Erro ao enviar", error?.message || "Tente novamente.");
        setIsSubmitting(false);
        return;
      }

      setSuccessOpen(true);
      setFormData({ ...initialFormData });
      setCurrentQuestion(0);
      setCpfFound(false);
    } catch (err: any) {
      showError("Erro inesperado", err?.message || "Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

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

  const handleNext = () => setCurrentQuestion((prev) => prev + 1);
  const handlePrev = () => setCurrentQuestion((prev) => prev - 1);

  const isQuestionAnswered = () => {
    const ans = formData[`resposta_${currentQuestion}`];
    const convArr = formData[`conviccao_${currentQuestion}`];
    return typeof ans === "string" && ans.length > 0 && typeof convArr?.[0] === "number";
  };

  const renderSingleQuestion = (question: typeof questionList[number], index: number) => {
    const convKey = `conviccao_${index}`;
    const convValue: number = formData[convKey]?.[0] ?? 50;
    return (
      <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">
            Pergunta {index + 1} de {questionList.length}
          </span>
        </div>
        <h3 className="text-white font-medium text-base leading-relaxed">{question.text} *</h3>
        <RadioGroup
          value={formData[`resposta_${index}`]}
          onValueChange={(value) =>
            setFormData((prev) => ({ ...prev, [`resposta_${index}`]: value }))
          }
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
        <div className="mt-6 p-4 bg-slate-600/30 rounded-lg">
          <Label className="text-gray-300 font-medium mb-3 block">Nível de Convicção *</Label>
          <div className="space-y-4">
            <Slider
              value={formData[convKey]}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, [convKey]: value }))
              }
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex items-center justify-center space-x-4">
              <img
                src={getConvictionImage(convValue)}
                alt="Conviction level"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-center">
                <div className="text-white font-bold text-lg">{convValue}%</div>
                <div className="text-gray-300 text-sm">{getConvictionText(convValue)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const cleanOptionPrefix = (value: string) => {
    return value.replace(/^[A-Da-d1-9][\)\.]\s?/, "");
  };

  const isQuestionsDisabled = !cpfFound || isLoadingCpf;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <SuccessDialog open={successOpen} onOpenChange={setSuccessOpen} />
      <ErrorPopup isOpen={showErrorPopup} onClose={() => setShowErrorPopup(false)} />
      <div className="text-center mb-8">
        <div className="mb-6">
          <img
            alt="Academia de Líderes Logo"
            className="mx-auto h-20 md:h-24 mb-4"
            src="/lovable-uploads/95a83e58-34a7-43b4-a44c-ee72a3264ef3.png"
          />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
          Academia de Líderes - Módulo lll
          <br />
          <span className="block text-lg md:text-2xl font-semibold text-yellow-400 mt-2">
            Pré Teste
          </span>
        </h1>
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
          Preencha seus dados abaixo e responda todas as perguntas obrigatórias.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Dados do Aluno</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
                <Label htmlFor="nomeCompleto" className="text-gray-300">
                  Nome Completo *
                </Label>
                <Input
                  id="nomeCompleto"
                  value={formData.nomeCompleto}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, nomeCompleto: e.target.value }))
                  }
                  className="bg-slate-700 border-slate-600 text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="cpf" className="text-gray-300">
                  CPF (somente números) *
                </Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="cpf"
                    value={formData.cpf}
                    onChange={handleCpfChange}
                    onBlur={handleCpfBlur}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Digite seu CPF para validar"
                    className="bg-slate-700 border-slate-600 text-white"
                    maxLength={11}
                    required
                  />
                  {isLoadingCpf && <Loader2 className="h-6 w-6 animate-spin text-yellow-400" />}
                </div>
              </div>
          </CardContent>
        </Card>

        <fieldset disabled={isQuestionsDisabled} className={isQuestionsDisabled ? "opacity-50 cursor-not-allowed" : ""}>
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
              {renderSingleQuestion(questionList[currentQuestion], currentQuestion)}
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
                    disabled={!isQuestionAnswered()}
                  >
                    Próxima
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting || !isQuestionAnswered()}
                    className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 flex items-center"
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
        </fieldset>
      </form>
    </div>
  );
};

export default PreTestForm;
