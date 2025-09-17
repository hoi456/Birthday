import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const LoveLetter = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  
  const letterText = `My Dearest Love,
 Nuvvu antey naku pichi prema ney, nuvvu lekapothey nannu nenu imagine cheskolenu. Nuvvu na jeevitham loki vacchinappatnunchi Okatey fortune, nee to kalisi prathi nimisham naku oka kotha anandam istundi. I just love you so fucking much. Clingey ga chinna pilladila chesthu unta kani deep down I want you the most... Thank you for being my eveything, sath diya hai tune jab apno ne diya nahi, abhi meri baari hai tujhe apna banane ki. I love you so so so so so so so so so so so so so so so so so so so so so so much.
 natho undipo ra. Nuvvu. Nenu. Mana Family. Forever.
Yours forever and always,
Ashu ❤️`;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= letterText.length) {
        setDisplayedText(letterText.slice(0, index));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-purple-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            A Letter From My Heart
          </h2>
          <p className="text-purple-700 text-lg">
            Words written with all the love in my heart 💌
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Letter Background */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-amber-200/30 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4">
              <Heart className="w-8 h-8 text-rose-300" fill="currentColor" />
            </div>
            <div className="absolute bottom-4 left-4">
              <Heart className="w-6 h-6 text-pink-300" fill="currentColor" />
            </div>
            
            {/* Letter Content */}
            <div className="relative z-10">
              <div className="font-serif text-purple-800 leading-relaxed text-lg md:text-xl whitespace-pre-line">
                {displayedText}
                {!isComplete && (
                  <motion.span
                    className="inline-block w-1 h-6 bg-purple-600 ml-1"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </div>
            </div>

            {/* Paper texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-100/10 to-yellow-100/20 pointer-events-none"></div>
          </div>

          {/* Floating hearts animation when complete */}
          {isComplete && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-rose-400"
                  initial={{ 
                    x: Math.random() * 100 + '%', 
                    y: '100%', 
                    opacity: 0,
                    scale: 0
                  }}
                  animate={{ 
                    y: '-50px',
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    rotate: 360
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.3,
                    ease: "easeOut"
                  }}
                >
                  <Heart className="w-4 h-4" fill="currentColor" />
                </motion.div>
              ))}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetter;