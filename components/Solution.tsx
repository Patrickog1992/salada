import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const Solution: React.FC = () => {
  const benefits = [
    "Prepara todas as refeições da semana em 120 minutos",
    "Gasta até 70% menos com comida",
    "Mantém saladas frescas e crocantes por 7 dias inteiros",
    "Reduz o inchaço e começa a ver a barriga desinchar",
    "Nunca mais precisa pensar no que cozinhar à noite"
  ];

  return (
    <section className="py-20 bg-brand-darkGreen text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-col items-center gap-12 max-w-4xl mx-auto">
          
          <div className="flex-1 w-full">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              O <span className="text-brand-green">Método Cozinha Inteligente</span> resolve isso em apenas 2 horas por semana.
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Chega de sofrer na cozinha todos os dias. Com nossa técnica exclusiva, você ganha tempo e saúde.
            </p>
            
            <ul className="space-y-4 inline-block text-left max-w-2xl">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
               <h3 className="text-2xl font-bold mb-6 text-center">O que está incluso:</h3>
               <div className="space-y-4">
                 <div className="bg-brand-green p-4 rounded-lg font-semibold text-center shadow-lg transform hover:-translate-y-1 transition-transform cursor-default">
                   60 receitas de saladas no pote
                 </div>
                 <div className="bg-brand-green p-4 rounded-lg font-semibold text-center shadow-lg transform hover:-translate-y-1 transition-transform cursor-default">
                   Molhos cremosos e saudáveis
                 </div>
                 <div className="bg-brand-green p-4 rounded-lg font-semibold text-center shadow-lg transform hover:-translate-y-1 transition-transform cursor-default">
                   Guia de preparo em 120 minutos
                 </div>
                 <div className="bg-brand-green p-4 rounded-lg font-semibold text-center shadow-lg transform hover:-translate-y-1 transition-transform cursor-default">
                   Sistema de organização semanal
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};