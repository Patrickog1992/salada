import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: "Preciso saber cozinhar para seguir o método?",
      answer: "Não! O método foi desenhado para iniciantes e experientes. As receitas são passo a passo e muito simples de executar."
    },
    {
      question: "As saladas realmente duram 7 dias?",
      answer: "Sim! A 'Ciência das Camadas' que ensinamos impede o contato direto do molho com as folhas delicadas, mantendo a crocância e frescor por até uma semana na geladeira."
    },
    {
      question: "Como recebo o acesso ao material?",
      answer: "O acesso é imediato. Assim que o pagamento for confirmado, você recebe um e-mail com login e senha para acessar a plataforma do curso e baixar os materiais."
    },
    {
      question: "O método ajuda a emagrecer?",
      answer: "Com certeza. Ao substituir refeições calóricas ou deliverys por saladas balanceadas e nutritivas, você reduzirá o inchaço e consumirá menos calorias naturalmente."
    },
    {
      question: "Quais são as formas de pagamento?",
      answer: "Aceitamos cartão de crédito, PIX e boleto bancário. O site é 100% seguro."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Perguntas Frequentes
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItemComponent key={index} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItemComponent: React.FC<{ faq: FAQItem }> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <button 
        className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-lg text-gray-800">{faq.question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5 text-brand-green" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
      </button>
      
      {isOpen && (
        <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
          {faq.answer}
        </div>
      )}
    </div>
  );
};