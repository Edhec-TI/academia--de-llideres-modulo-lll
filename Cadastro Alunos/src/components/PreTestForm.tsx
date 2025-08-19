import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import SuccessPopup from "./SuccessPopup";
import { BR_STATES } from "@/constants/brazil";
import { formatCpf, formatTelefone, unmask } from "@/lib/utils";

// Zod Schema
const VALID_UFS = BR_STATES.map(s => s.uf) as [string, ...string[]];

const formSchema = z.object({
    nomeCompleto: z.string().min(3, { message: "Nome completo é obrigatório." }),
    telefone: z.string().refine(val => unmask(val).length === 11, { message: "Telefone deve ter 11 dígitos (DDD + número)." }),
    email: z.string().email({ message: "Formato de email inválido." }),
    cpf: z.string().refine(val => unmask(val).length === 11, { message: "CPF deve ter 11 dígitos." }),
    idade: z.string().refine(val => {
        const num = parseInt(val, 10);
        return !isNaN(num) && num >= 1 && num <= 99;
    }, { message: "Idade deve ser um número entre 1 e 99." }),
    cidadeResidencia: z.string().min(1, { message: "Cidade é obrigatória." }),
    uf: z.enum(VALID_UFS, { errorMap: () => ({ message: "Selecione um estado válido." }) }),
    escolaridade: z.string().min(1, { message: "Escolaridade é obrigatória." }),
    funcao: z.string().min(1, { message: "Função é obrigatória." }),
    funcaoOutros: z.string().optional(),
    empresa: z.string().min(1, { message: "Empresa é obrigatória." }),
    cidadeTreinamento: z.string().min(1, { message: "Cidade do treinamento é obrigatória." }),
    estadoTreinamento: z.enum(VALID_UFS, { errorMap: () => ({ message: "Selecione um estado válido." }) }),
    estadoEmocional: z.string({ required_error: "Selecione seu estado emocional." })
}).refine(data => {
    if (data.funcao === "Outros") {
        return data.funcaoOutros && data.funcaoOutros.trim().length > 0;
    }
    return true;
}, {
    message: "Por favor, especifique sua função.",
    path: ["funcaoOutros"],
});

type FormValues = z.infer<typeof formSchema>;

const PreTestForm = () => {
    const { toast } = useToast();
    const [successOpen, setSuccessOpen] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nomeCompleto: "", telefone: "", email: "", cpf: "", idade: "",
            cidadeResidencia: "", uf: "", escolaridade: "", funcao: "", funcaoOutros: "",
            empresa: "", cidadeTreinamento: "", estadoTreinamento: ""
        },
    });

    const { isSubmitting } = form.formState;
    const watchFuncao = form.watch("funcao");

    const onSubmit = async (values: FormValues) => {
        try {
            const payload = {
                nome_completo: values.nomeCompleto,
                telefone: Number(unmask(values.telefone)),
                email: values.email,
                cpf: Number(unmask(values.cpf)),
                idade: parseInt(values.idade, 10),
                cidade_residencia: values.cidadeResidencia,
                estado_residencia: values.uf,
                escolaridade: values.escolaridade,
                funcao: values.funcao === "Outros" ? values.funcaoOutros : values.funcao,
                empresa: values.empresa,
                cidade_treinamento: values.cidadeTreinamento,
                estado_treinamento: values.estadoTreinamento,
                estado_emocional: values.estadoEmocional
            };

            const { error } = await supabase.from("Cadastro_Alunos_Mod_lll").insert([payload]);

            if (error) {
                // Check for unique constraint violation error (PostgreSQL error code 23505)
                if (error.code === '23505') {
                    // Prepare payload for update, excluding id_aluno and cpf
                    const updatePayload = {
                        nome_completo: values.nomeCompleto,
                        telefone: Number(unmask(values.telefone)),
                        email: values.email,
                        idade: parseInt(values.idade, 10),
                        cidade_residencia: values.cidadeResidencia,
                        estado_residencia: values.uf,
                        escolaridade: values.escolaridade,
                        funcao: values.funcao === "Outros" ? values.funcaoOutros : values.funcao,
                        empresa: values.empresa,
                        cidade_treinamento: values.cidadeTreinamento,
                        estado_treinamento: values.estadoTreinamento,
                        estado_emocional: values.estadoEmocional
                    };

                    const { error: updateError } = await supabase
                        .from("Cadastro_Alunos_Mod_lll")
                        .update(updatePayload)
                        .eq('cpf', Number(unmask(values.cpf))); // Identify record by CPF

                    if (updateError) {
                        console.error("Erro ao atualizar formulário:", updateError);
                        toast({
                            title: "Erro ao Atualizar",
                            description: "Ocorreu um erro ao tentar atualizar seus dados. Por favor, tente novamente.",
                            variant: "destructive",
                        });
                    } else {
                        setSuccessOpen(true);
                        form.reset();
                        toast({
                            title: "Sucesso!",
                            description: "Seus dados foram enviados com sucesso!",
                            variant: "default",
                        });
                    }
                } else {
                    // Handle other types of errors from the initial insert
                    console.error("Erro ao submeter formulário (outros):", error);
                    toast({
                        title: "Erro ao Enviar",
                        description: "Ocorreu um erro ao salvar seus dados. Por favor, tente novamente.",
                        variant: "destructive",
                    });
                }
            } else {
                // Original success path for new inserts
                setSuccessOpen(true);
                form.reset();
                toast({
                    title: "Sucesso!",
                    description: "Seus dados foram enviados com sucesso!",
                    variant: "default",
                });
            }

        } catch (error) {
            // This catch block handles errors thrown by `throw error;` or other synchronous errors
            console.error("Erro inesperado ao submeter formulário:", error);
            toast({
                title: "Erro Inesperado",
                description: "Ocorreu um erro inesperado. Por favor, tente novamente.",
                variant: "destructive",
            });
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <SuccessPopup open={successOpen} onClose={() => setSuccessOpen(false)} />

            <div className="text-center mb-8">
                <div className="mb-6">
                    <img alt="Academia de Líderes Logo" className="mx-auto h-20 md:h-24 mb-4" src="/lovable-uploads/158cdcd7-8c83-48fc-84e8-bc710f8da1d0.png" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Academia de Líderes Módulo III</h1>
                <h2 className="text-xl md:text-2xl font-semibold text-yellow-400 mb-3">Cadastro Alunos</h2>
                <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
                    Preencha seus dados abaixo e inicie sua jornada na Academia de Líderes
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Card className="bg-slate-800/50 border-slate-700">
                        <CardHeader><CardTitle className="text-white text-xl">Dados do Aluno</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="nomeCompleto" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Nome Completo *</FormLabel>
                                    <FormControl><Input placeholder="Digite seu nome completo" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="telefone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Telefone *</FormLabel>
                                    <FormControl><Input placeholder="(XX) XXXXX-XXXX" {...field} onChange={e => field.onChange(formatTelefone(e.target.value))} maxLength={15} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Qual seu melhor email? *</FormLabel>
                                    <FormControl><Input placeholder="seu@email.com" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="cpf" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">CPF *</FormLabel>
                                    <FormControl><Input placeholder="XXX.XXX.XXX-XX" {...field} onChange={e => field.onChange(formatCpf(e.target.value))} maxLength={14} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="idade" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Idade *</FormLabel>
                                    <FormControl><Input placeholder="Sua idade" {...field} onChange={e => field.onChange(e.target.value.replace(/\D/g, ""))} maxLength={2} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="cidadeResidencia" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Cidade de sua residência *</FormLabel>
                                    <FormControl><Input placeholder="Digite sua cidade" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="uf" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Estado/UF *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger className="bg-slate-700 border-slate-600 text-white"><SelectValue placeholder="Selecione o estado" /></SelectTrigger></FormControl>
                                        <SelectContent className="bg-slate-700 border-slate-600 z-50">{BR_STATES.map(s => <SelectItem key={s.uf} value={s.uf} className="text-white">{s.uf}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="escolaridade" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Escolaridade *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger className="bg-slate-700 border-slate-600 text-white"><SelectValue placeholder="Selecione sua escolaridade" /></SelectTrigger></FormControl>
                                        <SelectContent className="bg-slate-700 border-slate-600">
                                            <SelectItem value="fundamental-incompleto" className="text-white">Fundamental Incompleto</SelectItem>
                                            <SelectItem value="fundamental-completo" className="text-white">Fundamental Completo</SelectItem>
                                            <SelectItem value="ensino-medio-incompleto" className="text-white">Ensino Médio Incompleto</SelectItem>
                                            <SelectItem value="ensino-medio-completo" className="text-white">Ensino Médio Completo</SelectItem>
                                            <SelectItem value="ensino-tecnico" className="text-white">Ensino Técnico</SelectItem>
                                            <SelectItem value="superior-incompleto" className="text-white">Superior Incompleto</SelectItem>
                                            <SelectItem value="superior-completo" className="text-white">Superior Completo</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="funcao" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Função *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger className="bg-slate-700 border-slate-600 text-white"><SelectValue placeholder="Selecione sua função" /></SelectTrigger></FormControl>
                                        <SelectContent className="bg-slate-700 border-slate-600">
                                            <SelectItem value="lider-percebido" className="text-white">Líder Percebido</SelectItem>
                                            <SelectItem value="encarregado" className="text-white">Encarregado</SelectItem>
                                            <SelectItem value="supervisor" className="text-white">Supervisor</SelectItem>
                                            <SelectItem value="gerente" className="text-white">Gerente</SelectItem>
                                            <SelectItem value="diretor" className="text-white">Diretor</SelectItem>
                                            <SelectItem value="Outros" className="text-white">Outros</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            {watchFuncao === "Outros" && <FormField control={form.control} name="funcaoOutros" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Especifique a Função *</FormLabel>
                                    <FormControl><Input placeholder="Especifique sua função" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />}
                            <FormField control={form.control} name="empresa" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Empresa onde trabalha *</FormLabel>
                                    <FormControl><Input placeholder="Digite o nome da empresa" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="cidadeTreinamento" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Cidade onde está realizando o treinamento *</FormLabel>
                                    <FormControl><Input placeholder="Digite a cidade do treinamento" {...field} className="bg-slate-700 border-slate-600 text-white" /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="estadoTreinamento" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-gray-300">Estado/UF onde está realizando o treinamento *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger className="bg-slate-700 border-slate-600 text-white"><SelectValue placeholder="Selecione o estado" /></SelectTrigger></FormControl>
                                        <SelectContent className="bg-slate-700 border-slate-600 z-50">{BR_STATES.map(s => <SelectItem key={s.uf} value={s.uf} className="text-white">{s.uf}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    <Card className="bg-slate-800/50 border-slate-700">
                        <CardHeader><CardTitle className="text-white text-xl">Estado Emocional *</CardTitle></CardHeader>
                        <CardContent>
                            <FormField control={form.control} name="estadoEmocional" render={({ field }) => (
                                <FormItem className="space-y-3">
                                    <FormControl>
                                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <FormItem className="flex flex-col items-center space-y-3 p-4 bg-slate-600/30 rounded-lg">
                                                <img alt="Triste" src="https://static4.depositphotos.com/1016045/328/i/950/depositphotos_3282479-stock-illustration-sad-emoticon.jpg" className="w-16 h-16 rounded-full object-cover" />
                                                <FormControl><RadioGroupItem value="triste" className="border-white text-white" /></FormControl>
                                                <FormLabel className="font-normal text-gray-300 cursor-pointer">Triste</FormLabel>
                                            </FormItem>
                                            <FormItem className="flex flex-col items-center space-y-3 p-4 bg-slate-600/30 rounded-lg">
                                                <img src="https://rlv.zcache.com.br/etiqueta_engracada_do_emoji_da_expressao_neutra-rcc2643c446fc469c8c15c0d630585e2e_0ugmp_8byvr_644.webp" alt="Normal" className="w-16 h-16 rounded-full object-cover" />
                                                <FormControl><RadioGroupItem value="normal" className="border-white text-white" /></FormControl>
                                                <FormLabel className="font-normal text-gray-300 cursor-pointer">Normal</FormLabel>
                                            </FormItem>
                                            <FormItem className="flex flex-col items-center space-y-3 p-4 bg-slate-600/30 rounded-lg">
                                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3ki1JJpE1TsjrZyDhXkLQLg57gSveTHhDqQ&s" alt="Alegre" className="w-16 h-16 rounded-full object-contain" />
                                                <FormControl><RadioGroupItem value="alegre" className="border-white text-white" /></FormControl>
                                                <FormLabel className="font-normal text-gray-300 cursor-pointer">Alegre</FormLabel>
                                            </FormItem>
                                        </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    <div className="flex justify-center pt-6">
                        <Button type="submit" disabled={isSubmitting} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 text-lg">
                            {isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enviando...</>) : 'Enviar Formulário'}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};

export default PreTestForm;