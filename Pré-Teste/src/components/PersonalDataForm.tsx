
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFormContext } from "react-hook-form";
import React from "react";

interface PersonalDataFormProps {
  cpfTouched: boolean;
  cpfIsValid: boolean;
  setCpfTouched: (value: boolean) => void;
  isLoading: boolean;
}

const PersonalDataForm: React.FC<PersonalDataFormProps> = React.memo(
  ({ cpfTouched, cpfIsValid, setCpfTouched, isLoading }) => {
    const { register, watch, setValue } = useFormContext();
    const cpf = watch("cpf");

    return (
      <Card className="bg-slate-800/50 border-slate-700 relative">
        {isLoading && (
          <div className="absolute inset-0 bg-slate-800/80 flex items-center justify-center z-10 rounded-lg">
            <svg
              className="animate-spin h-10 w-10 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        )}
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
              {...register("nomeCompleto")}
              className="bg-slate-700 border-slate-600 text-white"
              required
              disabled={isLoading}
            />
          </div>
          <div>
            <Label htmlFor="cpf" className="text-gray-300">
              CPF (somente números) *
            </Label>
            <Input
              id="cpf"
              value={cpf}
              onChange={(e) => {
                const raw = e.target.value.replace(/\D/g, "");
                if (raw.length <= 11) {
                  setValue("cpf", raw, { shouldValidate: true });
                }
                if (!cpfTouched) setCpfTouched(true);
              }}
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="Digite somente números. Ex: 12345678901"
              className={`bg-slate-700 border-slate-600 text-white ${
                cpfTouched && !cpfIsValid ? "border-red-500" : ""
              }`}
              maxLength={11}
              required
              onBlur={() => setCpfTouched(true)}
              disabled={isLoading}
            />
            {cpfTouched && cpf && (
              <div
                className={`mt-1 text-xs ${
                  cpfIsValid ? "text-green-400" : "text-red-400"
                }`}
              >
                {cpfIsValid
                  ? "CPF válido."
                  : "CPF deve conter exatamente 11 números."}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

PersonalDataForm.displayName = "PersonalDataForm";

export default PersonalDataForm;
