import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const LoveNotes = () => {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const reasons = [
    "Your smile lights up my darkest days",
    "The way you laugh at my silly jokes",
    "How you always know what to say",
    "Your beautiful, caring heart",
    "The way you make me feel at home",
    "Your incredible sense of humor",
    "How you support all my dreams",
    "The little things you do for me",
    "Your amazing teasing skills",
    "How perfectly you fit in my arms"
  ];

  const handleCardClick = (index: number) => {
    setFlippedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            10 Reasons I Love You
          </h2>
          <p className="text-purple-700 text-lg">
            Click each card to discover why you mean the world to me 💕
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {reasons.map((reason, index) => {
            const isFlipped = flippedCards.includes(index);
            
            return (
              <motion.div
                key={index}
                className="relative h-32 md:h-40 cursor-pointer perspective-1000"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCardClick(index)}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-full h-full relative preserve-3d"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                >
                  {/* Front of card */}
                  <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                    <div className="text-center text-white">
                      <div className="text-3xl font-bold mb-2">{index + 1}</div>
                      <Heart className="w-6 h-6 mx-auto" fill="currentColor" />
                    </div>
                  </div>

                  {/* Back of card */}
                  <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-purple-400 to-rose-500 rounded-xl flex items-center justify-center p-4 shadow-lg rotate-y-180">
                    <p className="text-white text-center text-sm md:text-base font-medium leading-tight">
                      {reason}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-purple-700 text-lg">
            And a million more reasons I discover every day... ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveNotes;