import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const NAMES = [
  "Maria S.", "Ana P.", "Fernanda L.", "Juliana M.", "Patricia R.",
  "Camila O.", "Roberta T.", "Luciana B.", "Beatriz C.", "Larissa D.",
  "Carla M.", "Vanessa S."
];

export const SalesPopup: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    // Initial delay before first popup
    const initialTimer = setTimeout(() => {
      triggerPopup();
    }, 5000);

    const triggerPopup = () => {
      const randomName = NAMES[Math.floor(Math.random() * NAMES.length)];
      setName(randomName);
      setVisible(true);

      // Hide after 5 seconds
      setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    // Schedule subsequent popups every 20 seconds
    const interval = setInterval(() => {
      triggerPopup();
    }, 20000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-14 right-2 z-50 animate-[fade-in_0.5s_ease-out]">
      <div className="bg-white/95 backdrop-blur-sm rounded-md shadow-lg p-2 flex items-center gap-2 border-l-2 border-green-500 max-w-xs transform transition-all duration-500 hover:scale-105 cursor-default">
        <div className="bg-green-100 p-1 rounded-full flex-shrink-0">
            <CheckCircle className="w-3 h-3 text-green-600" />
        </div>
        <div>
            <p className="text-[8px] uppercase tracking-wider text-gray-500 font-bold leading-none">Nova compra verificada</p>
            <p className="text-xs font-bold text-gray-800 leading-tight mt-0.5">{name} comprou agora</p>
        </div>
      </div>
    </div>
  );
};