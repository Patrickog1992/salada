import React from 'react';
import { XCircle, Frown, DollarSign, Clock } from 'lucide-react';

export const PainPoints: React.FC = () => {
  const pains = [
    {
      icon: <Clock className="w-12 h-12 text-red-500" />,
      title: "Chega cansada em casa",
      desc: "E acaba pedindo delivery de novo por falta de energia para cozinhar."
    },
    {
      icon: <DollarSign className="w-12 h-12 text-red-500" />,
      title: "Gasta mais de R$300",
      desc: "Dinheiro jogado fora todo mês com comida pronta e taxas de entrega."
    },
    {
      icon: <XCircle className="w-12 h-12 text-red-500" />,
      title: "Alimentação Ruim",
      desc: "Come qualquer coisa rápida por falta de tempo e planejamento."
    },
    {
      icon: <Frown className="w-12 h-12 text-red-500" />,
      title: "Culpa e Inchaço",
      desc: "Sente a barriga inchada e aquela sensação ruim de ter comido mal."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Você já passou por isso?
          </h2>
          <p className="text-lg text-gray-600">
            Você sabe que poderia comer melhor, economizar e se sentir mais leve. 
            Mas parece impossível manter uma rotina saudável com a correria do dia a dia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pains.map((pain, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="mb-6 bg-red-50 p-4 rounded-full">
                {pain.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{pain.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pain.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};