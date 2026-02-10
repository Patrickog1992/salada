import React from 'react';

export const UrgencyBanner: React.FC = () => {
  const today = new Date().toLocaleDateString('pt-BR');

  return (
    <div className="bg-red-600 text-white py-3 px-4 text-center font-semibold text-sm md:text-base shadow-sm z-50 relative">
      Devido a grande procura e poucas unidades desse método esse site irá sair do ar no dia <span className="text-yellow-300 font-bold ml-1">{today}</span>
    </div>
  );
};