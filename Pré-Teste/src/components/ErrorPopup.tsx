
import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface ErrorPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const ErrorPopup: React.FC<ErrorPopupProps> = ({ isOpen, onClose }) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="bg-slate-800/90 border-slate-700 max-w-md p-6 rounded-xl flex flex-col items-center text-center">
        <AlertDialogHeader className="flex flex-col items-center text-center">
          <img
            src="/lovable-uploads/20ad0516-4432-4522-bcb2-b243b13efc0c.png"
            alt="Academia de Líderes Logo"
            className="mx-auto h-40 md:h-48 mb-2"
          />
          <AlertDialogTitle className="text-2xl font-bold text-red-400 mt-2 mb-2">CPF não encontrado</AlertDialogTitle>
          <AlertDialogDescription className="text-gray-300 mb-4">
            Seu CPF não foi encontrado em nossa base de dados. Por favor, procure o instrutor para realizar o seu cadastro antes de prosseguir.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="w-full flex justify-center">
          <AlertDialogAction
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-black font-bold px-8 py-2 rounded"
          >
            Entendido
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ErrorPopup;
