import React from 'react';
import { Button } from './Button';
import { Check, Lock, Shield } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-brand-lightGreen relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-brand-green">
          
          <div className="bg-brand-green p-4 text-center">
            <p className="text-white font-bold text-lg tracking-wide">OFERTA ESPECIAL LIMITADA</p>
          </div>

          <div className="p-8 md:p-12 text-center">
            <p className="text-gray-500 text-xl line-through mb-2">De R$ 97,00</p>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-2xl font-bold text-gray-800 self-start mt-2">Por apenas</span>
              <span className="text-6xl md:text-7xl font-extrabold text-brand-darkGreen">R$ 29,90</span>
            </div>
            
            <p className="text-gray-600 mb-8 font-medium">Pagamento único • Acesso imediato</p>

            <Button variant="primary" fullWidth className="mb-6 text-xl py-6 animate-pulse">
              QUERO O MÉTODO AGORA!
            </Button>

            <div className="space-y-4 mb-8 text-left max-w-sm mx-auto">
               <div className="flex items-center gap-3">
                 <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                 <span className="text-gray-700">Método completo em vídeo + E-books</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                 <span className="text-gray-700">5 Bônus Exclusivos Grátis</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-green-100 p-1 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                 <span className="text-gray-700">Garantia de 7 dias</span>
               </div>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-gray-400 border-t pt-6">
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3" /> Compra Segura
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3" /> Privacidade Protegida
              </div>
            </div>

          </div>
        </div>

        <p className="text-center mt-8 text-gray-600 max-w-2xl mx-auto">
          Prepare toda a sua semana em apenas 120 minutos, economize dinheiro e comece a ver a barriga desinchar sem sofrimento.
        </p>
      </div>
    </section>
  );
};