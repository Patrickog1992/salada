import React from 'react';
import { Gift, AlertCircle } from 'lucide-react';

export const Bonuses: React.FC = () => {
  const bonuses = [
    {
      title: "Manual das 40 Saladas Extras",
      desc: "Mais de 40 combinações diferentes para você nunca enjoar das refeições.",
      price: "R$ 47"
    },
    {
      title: "Guia dos Molhos Cremosos",
      desc: "Receitas de molhos leves, saborosos e dignos de restaurante.",
      price: "R$ 37"
    },
    {
      title: "Lista Inteligente de Compras",
      desc: "Saiba exatamente o que comprar para economizar e evitar desperdícios.",
      price: "R$ 29"
    },
    {
      title: "Cardápio Pronto para 30 Dias",
      desc: "Um plano completo para você não precisar pensar no que comer.",
      price: "R$ 67"
    },
    {
      title: "Guia de Marmitas Seca Barriga",
      desc: "Combinações estratégicas para reduzir o inchaço e acelerar resultados.",
      price: "R$ 57"
    }
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-orange px-4 py-2 rounded-full font-bold text-sm mb-4 animate-pulse">
            <AlertCircle className="w-4 h-4" />
            ÚLTIMAS CÓPIAS DISPONÍVEIS NESTE PREÇO
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            🎁 Ganhe 5 BÔNUS EXCLUSIVOS
          </h2>
          <p className="text-gray-400 text-lg">
            Levando o método hoje, você ganha tudo isso gratuitamente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {bonuses.map((bonus, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-brand-green transition-colors">
              <div className="text-brand-green font-bold text-sm tracking-wider mb-2">BÔNUS {i + 1}</div>
              <h3 className="text-xl font-bold mb-3">{bonus.title}</h3>
              <p className="text-gray-400 text-sm mb-4 h-16">{bonus.desc}</p>
              <div className="text-right">
                <span className="text-xs text-gray-500 block">Valor separado</span>
                <span className="font-bold text-lg text-white line-through decoration-red-500">{bonus.price}</span>
              </div>
            </div>
          ))}
          
          <div className="bg-gradient-to-br from-brand-green to-brand-darkGreen p-6 rounded-xl flex flex-col items-center justify-center text-center shadow-lg transform md:scale-105 border-2 border-white">
            <Gift className="w-12 h-12 mb-4 text-white" />
            <h3 className="text-2xl font-bold mb-2">Valor Total dos Bônus</h3>
            <div className="text-4xl font-extrabold text-white mb-2 line-through decoration-black/30 opacity-70">
              R$ 237
            </div>
            <div className="bg-white text-brand-darkGreen px-4 py-2 rounded-lg font-bold">
              HOJE: GRÁTIS
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};