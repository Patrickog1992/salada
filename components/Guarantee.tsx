import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl p-8 md:p-12 flex flex-col items-center gap-8 text-center border border-gray-100">
          
          <div className="flex-shrink-0 bg-white p-6 rounded-full shadow-sm">
            <ShieldCheck className="w-24 h-24 text-brand-green" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Garantia Incondicional de 7 Dias
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Teste o método por 7 dias. Se você não economizar tempo e dinheiro, ou se simplesmente não gostar, devolvemos 100% do seu valor.
            </p>
            <p className="font-bold text-brand-darkGreen text-lg bg-green-50 inline-block px-6 py-2 rounded-full">
              Sem perguntas. Sem letras miúdas.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};