import React from 'react';
import { Layers, Clock, ShieldCheck, Heart } from 'lucide-react';

export const MethodDetails: React.FC = () => {
  return (
    <section className="py-20 bg-brand-lightGreen/30">
      <div className="container mx-auto px-4">
        
        <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          
          {/* Science of Layers */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center gap-3 mb-6">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Layers className="w-10 h-10 text-brand-green" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">A Ciência das Camadas</h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              Não é só colocar comida no pote. Você vai aprender a ordem exata dos ingredientes, uma técnica fundamental que:
            </p>
            <ul className="space-y-4 w-full">
              {[
                "Evita que a salada murche",
                "Mantém o sabor e a textura por até 7 dias",
                "Preserva os nutrientes essenciais",
                "Deixa tudo pronto para levar ao trabalho"
              ].map((item, i) => (
                <li key={i} className="flex flex-col sm:flex-row items-center justify-center gap-3 bg-white p-4 rounded-xl shadow-sm text-center sm:text-left">
                  <ShieldCheck className="w-5 h-5 text-brand-green flex-shrink-0" />
                  <span className="font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Batch Cooking Power */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center gap-3 mb-6">
              <div className="bg-white p-4 rounded-full shadow-md mb-2">
                <Clock className="w-10 h-10 text-brand-orange" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">O Poder do Batch Cooking</h2>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              Um sistema simples de produção em lote para resolver sua vida. Apenas 2 horas dedicadas para:
            </p>
            <ul className="space-y-4 w-full">
              {[
                "Cozinhar tudo no domingo (ou no dia que preferir)",
                "Resolver a alimentação da semana inteira de uma vez",
                "Economizar tempo em todos os outros dias",
                "Nunca mais depender de delivery ou comida congelada ruim"
              ].map((item, i) => (
                <li key={i} className="flex flex-col sm:flex-row items-center justify-center gap-3 bg-white p-4 rounded-xl shadow-sm text-center sm:text-left">
                  <Heart className="w-5 h-5 text-brand-orange flex-shrink-0" />
                  <span className="font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};