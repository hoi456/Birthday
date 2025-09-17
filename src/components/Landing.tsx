import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Landing = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Function to get time left until next 12:00 AM
  const getTimeLeftToMidnight = () => {
    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 0); // set to next 12:00 AM
    const difference = nextMidnight.getTime() - now.getTime();
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000)
    };
  };

  useEffect(() => {
    setTimeLeft(getTimeLeftToMidnight());
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeftToMidnight());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const heartVariants = {
    animate: {
      y: [0, -20, 0],
      scale: [1, 1.2, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const fallingHearts = Array.from({ length: 15 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-400"
      initial={{ 
        x: Math.random() * window.innerWidth, 
        y: -100, 
        opacity: 0.7,
        scale: Math.random() * 0.5 + 0.5
      }}
      animate={{ 
        y: window.innerHeight + 100,
        rotate: 360,
        opacity: 0
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: "linear"
      }}
    >
      <Heart className="w-4 h-4" fill="currentColor" />
    </motion.div>
  ));

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100">
      {fallingHearts}
      
      <div className="text-center z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent mb-4"
            variants={heartVariants}
            animate="animate"
          >
            Happy Birthday
          </motion.h1>
          <motion.h2 
            className="text-3xl md:text-5xl font-bold text-rose-600 mb-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Divulu ❤️
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20"
        >
          <h3 className="text-xl font-semibold text-purple-700 mb-4">
            Countdown to Your Special Day
          </h3>
          <div className="grid grid-cols-4 gap-4 text-center">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <motion.div
                key={unit}
                className="bg-gradient-to-b from-pink-400 to-purple-500 text-white rounded-lg p-3"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm capitalize">{unit}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-8"
        >
          <p className="text-purple-700 text-lg font-medium">
            Scroll down for a magical journey through our love story ✨
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;