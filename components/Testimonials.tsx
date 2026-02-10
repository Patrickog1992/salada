import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      text: "Perdi 4 kg em um mês sem perceber, só organizando minha alimentação.",
      author: "Mariana S.",
      image: "https://i.imgur.com/NVXnmUf.jpg"
    },
    {
      text: "Pare de gastar com iFood e economizo mais de R$400 por mês. O curso se pagou na primeira semana!",
      author: "Carla D.",
      image: "https://i.imgur.com/UA8o4Kz.png"
    },
    {
      text: "Minha filha que odiava legumes agora pede repetição. As saladas ficam lindas e gostosas.",
      author: "Patrícia M.",
      image: "https://i.imgur.com/SPsVs9s.jpg"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          RESULTADOS QUE AS ALUNAS RELATAM
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative pt-12 transform hover:scale-105 transition-transform duration-300">
              <div className="absolute top-0 left-8 -translate-y-1/2 bg-brand-green text-white p-3 rounded-full shadow-lg">
                <Quote className="w-6 h-6 fill-current" />
              </div>
              <div className="flex gap-1 mb-4 text-brand-orange">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 text-lg mb-6 italic min-h-[100px]">"{review.text}"</p>
              <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
                <img 
                  src={review.image} 
                  alt={review.author} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-green shadow-sm"
                />
                <div className="font-bold text-gray-900 text-lg">
                  {review.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};