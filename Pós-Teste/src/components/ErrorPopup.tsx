import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react"; // Ícone de erro

interface ErrorPopupProps {
  onClose: () => void;
  message: string;
  title: string;
}

const ErrorPopup = ({ onClose, message, title }: ErrorPopupProps) => (
  <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center animate-fade-in">
    <Card className="bg-slate-800/90 border-slate-700 max-w-md w-full shadow-2xl text-center">
      <CardHeader>
        <div className="mx-auto bg-red-500/20 rounded-full p-3 w-fit mb-4">
          <XCircle size={48} className="text-red-500" />
        </div>
        <CardTitle className="text-white text-2xl font-bold">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-5 p-6 pt-0">
        <p className="text-gray-300 text-base">
          {message}
        </p>
        <Button
          onClick={onClose}
          className="mt-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-2"
        >
          Entendido
        </Button>
      </CardContent>
    </Card>
  </div>
);

export default ErrorPopup;