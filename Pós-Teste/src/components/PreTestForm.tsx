import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import SuccessPopup from "./SuccessPopup";
import ErrorPopup from "./ErrorPopup"; // Importar o novo componente
import { supabase } from "@/integrations/supabase/client";

function formatCpfMask(cpf: string) {
  const numbers = cpf.replace(/\D/g, "").slice(0, 11);
  return numbers
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1-$2');
}

// Utilitário para obter a data atual formatada YYYY-MM-DD
function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Utilitário para obter hora atual HH:mm:ss
function getCurrentTimeString() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

const PreTestForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isCpfValid, setIsCpfValid] = useState(false);
  const [isCpfLoading, setIsCpfLoading] = useState(false);
  const [cpfValidated, setCpfValidated] = useState(false);

  const [formData, setFormData] = useState({
    nomeCompleto: "",
    cpf: "",
    pergunta01: "",
    pergunta02: "",
    pergunta03: "",
    pergunta04: "",
    pergunta05: "",
    pergunta06: "",
    pergunta07: "",
    pergunta08: "",
    pergunta09: "",
    pergunta10: "",
  });

  // NOVAS PERGUNTAS, conforme a ordem e requisitos do supabase
  const questions = [
    {
      id: "pergunta01",
      title:
        "1) Como podemos usar a cultura MAKE dentro do ambiente de trabalho, para gerar conhecimento e domínio de processos seguros na prevenção de acidentes do Trabalho?",
      options: [
        "Trabalho em grupo com foco na prevenção de acidentes do trabalho.",
        "Trabalho em grupo com simuladores digitais.",
        "Aprender fazendo, construção e manuseio de protótipos de segurança, criação de oficinas e práticas seguras em grupo.",
        "Realização de pré-teste e pós-teste para aferição de retenção de aprendizagem.",
      ],
    },
    {
      id: "pergunta02",
      title:
        "2) Qual a importância de entendermos o estudo sobre o choque de gerações para modelagem de comportamentos de risco dos empregados.",
      options: [
        "Valorizar a adversidade e precisão nos estímulos e feedback de modelagem de comportamento.",
        "Entender como eles pensam e agem para prevenção de acidentes.",
        "Entender que a geração Y precisa de cuidados especiais para prevenção de acidentes.",
        "Que a geração X tem paradigmas muito fortes para serem quebrados.",
      ],
    },
    {
      id: "pergunta03",
      title:
        "3) Assinale a característica de uma LIDERANÇA GENUÍNA E VERDADEIRA, para prevenção da vida?",
      options: [
        "Gestão é priorização da manutenção de ambiente saudável, seguro e sustentável.",
        "Nunca deixar o empregado exposto a um risco sem a devida medida de controle.",
        "Não ser complacente ao comportamento de risco e coerência entre o discurso e a prática na prevenção de acidentes.",
        "Todas estão certas.",
      ],
    },
    {
      id: "pergunta04",
      title:
        "4) Como podemos definir andragogia associada na saúde e segurança do trabalho?",
      options: [
        "É a ciência de aprendizado em saúde e segurança do trabalho.",
        "São métodos de aprendizagem em saúde e segurança do trabalho.",
        "É a ciência que estuda a educação de adultos na prevenção da saúde e segurança no trabalho.",
        "É a ciência de educação comportamental em saúde e segurança do trabalho.",
      ],
    },
    {
      id: "pergunta05",
      title:
        "5) O que é comunicação segundo a visão de CHIAVENATO associada ao trabalho seguro?",
      options: [
        "É o processo de falar claramente para empregado os riscos da tarefa.",
        "A informação simplesmente transmitida, mas não INTERPRETADA, não foi comunicada.",
        "É o processo de transmitir informações pautadas nos procedimentos seguros.",
        "É usar meios de comunicação moderna para garantir que a informação chegue ao destinatário.",
      ],
    },
    {
      id: "pergunta06",
      title:
        "6) Quais os passos para realizar DDS andragógico de qualidade e eficiente na prevenção da vida.?",
      options: [
        "a) Aquecimento – Revisão – Conexão – Discussão – Combinados - Encerramento.",
        "b) Acolhimento – Questionamento - Tarefa do dia – Discussão - Encerramento.",
        "c) Reflexão de abertura – Tema do dia – agradecimento – Reflexão - Fechamento",
        "d) Recepção – Tema planejado anualmente – Discussão - Encerramento",
      ],
    },
    {
      id: "pergunta07",
      title:
        "7) No Band of Brothers qual a lição que tivemos da estratégia do Tenente Winters, associado a segurança do trabalho?",
      options: [
        "Cuidar da tropa e cumprir a missão.",
        "b) Cumprir a missão e gerar resultados.",
        "c) Gerar resultados sustentáveis.",
        "d) Não se acovardar diante a um risco.",
      ],
    },
    {
      id: "pergunta08",
      title:
        "8) Qual o pilar que serve como base de sustentação da Liderança, conforme os 12 Pilares da Liderança do Brigadeiro William Cohen?",
      options: [
        "a) Conheça o seu negócio.",
        "b) Confiança.",
        "c) Autenticidade.",
        "d) Integridade.",
      ],
    },
    {
      id: "pergunta09",
      title:
        "9) Qual a classificação dos 5 pilares da Inteligência Emocional associado a segurança do trabalho?",
      options: [
        "a) Feedback – Motivação – Relacionamento – Reflexão - Observação.",
        "b) Autoconhecimento – Autorregulação – Motivação – Empatia - Habilidades Sociais.",
        "c) Conhecimento – Abordagem – Relacionamento – Respeito - Comunicação.",
        "d) Leitura Corporal – Reflexão – Respeito – Feedback – Repreensão.",
      ],
    },
    {
      id: "pergunta10",
      title:
        "10) Descreva as etapas do Diálogo Comportamental, uma ferramenta que reeduca no comportamento seguro em campo.",
      options: [
        "a) Apresentação – Abordagem – Debate – Conclusão - Registro.",
        "b) Abordagem – Feedback – Agradecimento – Fechamento.",
        "c) Planejamento – Apresentação - Observação – Abordagem/reflexão – Compromisso - Registro.",
        "d) Apresentação – Feedback – Apontar o problema – Compromisso - Registro",
      ],
    },
  ];
  const totalQuestions = questions.length;

  const handleInputChange = (field: string, value: string) => {
    if (field === "cpf") {
      const onlyNumbers = value.replace(/\D/g, "").slice(0, 11);
      setFormData((prev) => ({
        ...prev,
        cpf: onlyNumbers,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const validateForm = () => {
    const requiredFields = [
      "nomeCompleto",
      "cpf",
      "pergunta01",
      "pergunta02",
      "pergunta03",
      "pergunta04",
      "pergunta05",
      "pergunta06",
      "pergunta07",
      "pergunta08",
      "pergunta09",
      "pergunta10",
    ];
    for (const field of requiredFields) {
      if (
        !formData[field as keyof typeof formData] ||
        formData[field as keyof typeof formData] === ""
      ) {
        return false;
      }
    }

    // Validar formato do CPF (apenas números, 11 dígitos)
    const cpfRegex = /^\d{11}$/;
    if (!cpfRegex.test(formData.cpf)) {
      toast({
        title: "CPF Inválido",
        description: "Digite somente números no formato 123.456.789-10",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  // Update: MAP fields to pos_teste table columns
  const toPosTesteColumns = () => {
    return {
      nome_aluno: formData.nomeCompleto,
      cpf: formData.cpf,
      pergunta01: formData.pergunta01,
      pergunta02: formData.pergunta02,
      pergunta03: formData.pergunta03,
      pergunta04: formData.pergunta04,
      pergunta05: formData.pergunta05,
      pergunta06: formData.pergunta06,
      pergunta07: formData.pergunta07,
      pergunta08: formData.pergunta08,
      pergunta09: formData.pergunta09,
      pergunta10: formData.pergunta10,
      carimbo_data_hora: `${getTodayString()} ${getCurrentTimeString()}`,
      data_treinamento: getTodayString(),
      hora_treinamento: getCurrentTimeString(),
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast({
        title: "Formulário Incompleto",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      // Insert into Supabase
      const insertData = toPosTesteColumns();
      const { error } = await supabase.from("pos_teste").insert(insertData);

      if (error) {
        console.error("Supabase insert error:", error);
        toast({
          title: "Erro ao Enviar",
          description: "Ocorreu um erro ao enviar o formulário. Tente novamente.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      toast({
        title: "Formulário Enviado com Sucesso!",
        description: "Seus dados foram salvos com sucesso.",
      });

      setShowSuccess(true);

      setFormData({
        nomeCompleto: "",
        cpf: "",
        pergunta01: "",
        pergunta02: "",
        pergunta03: "",
        pergunta04: "",
        pergunta05: "",
        pergunta06: "",
        pergunta07: "",
        pergunta08: "",
        pergunta09: "",
        pergunta10: "",
      });
      setCurrentQuestionIdx(0);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Erro ao Enviar",
        description: "Ocorreu um erro ao enviar o formulário. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Funções para navegação entre perguntas
  const nextQuestion = () => {
    if (currentQuestionIdx < totalQuestions - 1) setCurrentQuestionIdx(idx => idx + 1);
  };
  const prevQuestion = () => {
    if (currentQuestionIdx > 0) setCurrentQuestionIdx(idx => idx - 1);
  };

  // Elementos de perguntas
  const question = questions[currentQuestionIdx];
  const questionKey = question.id as keyof typeof formData;

  // Progresso (percentual)
  const progress = Math.round(((currentQuestionIdx + 1) / totalQuestions) * 100);

  // Função para fechar o popup de sucesso
  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  const handleCpfBlur = async () => {
    const cpf = formData.cpf;
    if (cpf.length !== 11) {
      // Não validar se o CPF não estiver completo
      return;
    }

    setIsCpfLoading(true);
    setCpfValidated(false);
    try {
      const { data, error } = await supabase
        .from("Cadastro_Alunos_Mod_lll")
        .select("cpf")
        .eq("cpf", cpf)
        .single();

      if (error || !data) {
        setIsCpfValid(false);
        setShowError(true);
      } else {
        setIsCpfValid(true);
        toast({
          title: "CPF Validado",
          description: "Seu CPF foi encontrado, você pode continuar.",
          variant: "default",
        });
      }
    } catch (err) {
      setIsCpfValid(false);
      setShowError(true);
      console.error("Erro ao validar CPF:", err);
    } finally {
      setIsCpfLoading(false);
      setCpfValidated(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {showSuccess && <SuccessPopup onClose={handleCloseSuccess} />}
      {showError && (
        <ErrorPopup
          title="CPF não cadastrado"
          message="Para continuar, é necessário que você tenha preenchido o formulário de cadastro de alunos. Por favor, procure o instrutor na sala para realizar o seu cadastro e tente novamente."
          onClose={() => setShowError(false)}
        />
      )}
      {/* Header */}
      <div className="text-center mb-8">
        <div className="mb-6">
          <img
            src="/lovable-uploads/bfe99935-ef7a-4881-9dae-69218e33d49d.png"
            alt="Academia de Líderes Logo"
            className="mx-auto h-20 md:h-24 mb-4"
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-snug">
          ACADEMIA DE LÍDERES MODULO III
        </h1>
        <div>
          <span className="block text-yellow-400 text-lg md:text-xl font-bold">
            Pós Teste
            <br />
           
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Dados Pessoais */}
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
                  handleInputChange("nomeCompleto", e.target.value)
                }
                className="bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="cpf" className="text-gray-300">
                CPF *
              </Label>
              <Input
                id="cpf"
                inputMode="numeric"
                autoComplete="off"
                value={formatCpfMask(formData.cpf)}
                onChange={(e) => handleInputChange("cpf", e.target.value)}
                onBlur={handleCpfBlur} // Adicionado onBlur
                placeholder="123.456.789-10"
                className="bg-slate-700 border-slate-600 text-white"
                maxLength={14}
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Seção de Avaliação com navegação e progresso */}
        <fieldset disabled={!isCpfValid || isCpfLoading} className="disabled:opacity-50 disabled:cursor-not-allowed">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">
              Seção de Avaliação
            </CardTitle>
            {/* Barra de Progresso */}
            <div className="mt-4">
              <span className="text-gray-300 text-sm">{`Pergunta ${currentQuestionIdx + 1} de ${totalQuestions}`}</span>
              <div className="mt-2">
                <Progress value={progress} className="h-2 bg-slate-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4 p-4 bg-slate-700/30 rounded-lg animate-fade-in">
              <h3 className="text-white font-medium text-sm md:text-base leading-relaxed">
                {question.title} *
              </h3>
              <RadioGroup
                value={formData[questionKey] as string}
                onValueChange={(value) =>
                  handleInputChange(question.id, value)
                }
                className="space-y-3"
              >
                {question.options
                  .filter((option) => option && option.trim() !== '')
                  .map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-start space-x-3">
                    <RadioGroupItem
                      value={option}
                      id={`${question.id}-${optionIndex}`}
                      className="border-white text-white mt-1 flex-shrink-0"
                    />
                    <Label
                      htmlFor={`${question.id}-${optionIndex}`}
                      className="text-gray-300 text-sm leading-relaxed cursor-pointer flex-1"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Navegação entre perguntas */}
            <div className="flex justify-between gap-4 pt-2">
              <Button
                type="button"
                onClick={prevQuestion}
                disabled={currentQuestionIdx === 0}
                variant="secondary"
                className="px-6 py-2"
              >
                Anterior
              </Button>
              {currentQuestionIdx < totalQuestions - 1 ? (
                <Button
                  type="button"
                  onClick={nextQuestion}
                  disabled={!formData[questionKey]}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-2"
                >
                  Próxima
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={isSubmitting || !formData[questionKey]}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-2"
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
          </CardContent>
        </Card>
        </fieldset>
      </form>
    </div>
  );
};

export default PreTestForm;
