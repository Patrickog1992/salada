import React from 'react';
import { Button } from './Button';

export const Footer: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6">Pare de gastar com comida cara e engordar sem perceber.</h2>
          <p className="text-gray-400 mb-8 text-lg">
            Clique no botão abaixo e comece hoje a sua semana com tudo pronto, saudável e econômico.
          </p>
          <Button onClick={scrollToPricing} variant="primary" className="text-xl px-12 py-5 shadow-orange-500/50">
            SIM, QUERO ACESSAR AGORA
          </Button>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Método Cozinha Inteligente. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Termos de Uso</span>
            <span className="hover:text-white cursor-pointer transition-colors">Políticas de Privacidade</span>
          </div>
        </div>

      </div>
    </footer>
  );
};