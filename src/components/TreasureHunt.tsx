import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, Star, Sparkles } from 'lucide-react';

const TreasureHunt = () => {
  const [foundHearts, setFoundHearts] = useState<number[]>([]);
  const [showMessage, setShowMessage] = useState<number | null>(null);

  const treasures = [
    { 
      id: 1, 
      message: "Chapati Thintava ☀️",
      position: { top: '20%', left: '15%' },
      icon: Heart
    },
    { 
      id: 2, 
      message: "Transparent Pads",
      position: { top: '40%', right: '20%' },
      icon: Gift
    },
    { 
      id: 3, 
      message: "Paneer Sagam Sagam thindama?",
      position: { bottom: '30%', left: '25%' },
      icon: Star
    },
    { 
      id: 4, 
      message: "Juttu nulumuthu na arms lo padukuntava?",
      position: { top: '60%', right: '15%' },
      icon: Sparkles
    },
    { 
      id: 5, 
      message: "Bendakaya Dondakaya nuvvey na gundkaya ❤️",
      position: { bottom: '20%', right: '30%' },
      icon: Heart
    },
    { 
      id: 6, 
      message: "Nai jeena tere baaju",
      position: { top: '25%', left: '60%' },
      icon: Star
    }
  ];

  const handleHeartClick = (treasureId: number) => {
    if (!foundHearts.includes(treasureId)) {
      setFoundHearts(prev => [...prev, treasureId]);
      setShowMessage(treasureId);
      
      setTimeout(() => {
        setShowMessage(null);
      }, 3000);
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 to-rose-50 relative min-h-screen">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-4">
            Treasure Hunt
          </h2>
          <p className="text-purple-700 text-lg mb-8">
            Find all the floating hearts to unlock sweet messages 💝
          </p>
          <div className="text-center">
            <span className="bg-white/50 backdrop-blur-sm rounded-full px-6 py-2 text-purple-700 font-semibold">
              Found: {foundHearts.length} / {treasures.length}
            </span>
          </div>
        </motion.div>

        {/* Game Area */}
        <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-pink-100/50 to-purple-100/50 rounded-3xl border border-purple-200/30 backdrop-blur-sm overflow-hidden">
          {treasures.map((treasure) => {
            const IconComponent = treasure.icon;
            const isFound = foundHearts.includes(treasure.id);
            
            return (
              <React.Fragment key={treasure.id}>
                {/* Floating Heart */}
                <motion.button
                  className="absolute z-10"
                  style={treasure.position}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: isFound ? 0 : 1, 
                    opacity: isFound ? 0 : 1,
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 0.5 },
                    opacity: { duration: 0.5 }
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleHeartClick(treasure.id)}
                >
                  <div className="bg-gradient-to-r from-pink-400 to-rose-500 rounded-full p-3 shadow-lg border-2 border-white/30">
                    <IconComponent className="w-6 h-6 text-white" fill="currentColor" />
                  </div>
                </motion.button>

                {/* Message Popup */}
                <AnimatePresence>
                  {showMessage === treasure.id && (
                    <motion.div
                      className="absolute z-20"
                      style={{
                        top: typeof treasure.position.top === 'string' ? treasure.position.top : 
                             typeof treasure.position.bottom === 'string' ? 'auto' : '50%',
                        left: typeof treasure.position.left === 'string' ? treasure.position.left : 'auto',
                        right: typeof treasure.position.right === 'string' ? treasure.position.right : 'auto',
                        bottom: typeof treasure.position.bottom === 'string' ? treasure.position.bottom : 'auto'
                      }}
                      initial={{ opacity: 0, scale: 0, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0, y: -20 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <div className="bg-white rounded-2xl p-4 shadow-xl border border-purple-200 max-w-xs">
                        <p className="text-purple-700 font-medium text-center">
                          {treasure.message}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </React.Fragment>
            );
          })}

          {/* Completion Message */}
          <AnimatePresence>
            {foundHearts.length === treasures.length && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="text-center"
                  initial={{ scale: 0, y: 50 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-3xl font-bold text-purple-700 mb-2">
                    Congratulations!
                  </h3>
                  <p className="text-purple-600">
                    You found all the hidden treasures of my love! 💕
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TreasureHunt;