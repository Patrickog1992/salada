import React from 'react';
import { Clock, TrendingDown, Wallet } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-brand-lightGreen to-white pt-12 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center gap-8 text-center">
          
          <div className="flex flex-col items-center space-y-8 z-10 max-w-4xl mx-auto w-full">
            <img 
              src="https://i.imgur.com/kWpuKyy.png" 
              alt="Logo Método Cozinha Inteligente" 
              className="w-[100px] h-[100px] object-contain mb-2"
            />
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Recupere seu corpo, sua energia e seu dinheiro em apenas <span className="text-brand-green">120 minutos</span> por semana
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Pare de gastar com delivery, pare de se sentir inchada e cansada. 
              Descubra o método das saladas no pote que duram <strong className="text-gray-900">7 dias</strong>, economizam centenas de reais e ajudam a secar a barriga.
            </p>

            <div className="w-full max-w-4xl my-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.01] transition-all duration-500 z-20 bg-white">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" 
                  alt="Saladas no pote frescas e coloridas" 
                  className="w-full h-auto object-cover max-h-[600px]"
                />
                <div className="absolute bottom-6 left-0 right-0 z-20 text-white text-center">
                  <p className="font-bold text-lg">Praticidade e Saúde</p>
                  <p className="text-sm opacity-90">Sua semana garantida</p>
                </div>
              </div>
              {/* Decorative background blob */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-brand-green/20 rounded-full blur-3xl z-0"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-gray-200 w-full max-w-3xl mx-auto">
              <div className="flex flex-col items-center text-center">
                <Clock className="w-8 h-8 text-brand-green mb-2" />
                <span className="text-sm font-semibold text-gray-700">2 Horas/Semana</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Wallet className="w-8 h-8 text-brand-green mb-2" />
                <span className="text-sm font-semibold text-gray-700">Economia Real</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <TrendingDown className="w-8 h-8 text-brand-green mb-2" />
                <span className="text-sm font-semibold text-gray-700">Desinche Rápido</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};