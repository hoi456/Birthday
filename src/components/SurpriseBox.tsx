import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Music, Sparkles } from 'lucide-react';

const SurpriseBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleBoxClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => {
        setShowFireworks(true);
        createFireworks();
      }, 1000);
    }
  };

  const createFireworks = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }> = [];

    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff3838', '#ff9ff3', '#54a0ff'];

    const createExplosion = (x: number, y: number) => {
      for (let i = 0; i < 30; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 0.5) * 10,
          life: 60,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1; // gravity
        particle.life--;

        if (particle.life <= 0) {
          particles.splice(index, 1);
          return;
        }

        ctx.globalAlpha = particle.life / 60;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      if (particles.length > 0) {
        requestAnimationFrame(animate);
      }
    };

    // Create multiple explosions
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        createExplosion(
          Math.random() * canvas.width,
          Math.random() * canvas.height * 0.5
        );
      }, i * 200);
    }

    animate();
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 to-pink-50 relative min-h-screen overflow-hidden">
      {/* Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
        style={{ display: showFireworks ? 'block' : 'none' }}
      />

      <div className="max-w-4xl mx-auto relative z-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-4">
            One Last Surprise
          </h2>
          <p className="text-purple-700 text-lg">
            Click the gift box to reveal your special surprise! 🎁
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            className="relative cursor-pointer"
            onClick={handleBoxClick}
            whileHover={!isOpen ? { scale: 1.05 } : {}}
            whileTap={!isOpen ? { scale: 0.95 } : {}}
          >
            {/* Gift Box */}
            <motion.div
              className="relative w-48 h-48 mx-auto"
              animate={!isOpen ? {
                rotate: [0, -2, 2, 0],
                scale: [1, 1.02, 1]
              } : {}}
              transition={{
                duration: 2,
                repeat: isOpen ? 0 : Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Box Base */}
              <motion.div
                className="w-full h-32 bg-gradient-to-br from-rose-400 to-pink-500 rounded-lg shadow-2xl"
                style={{ marginTop: '64px' }}
                animate={isOpen ? { y: 20, opacity: 0.8 } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: isOpen ? 0.2 : 0 }}
              />

              {/* Box Lid */}
              <motion.div
                className="absolute top-0 left-0 w-full h-20 bg-gradient-to-br from-purple-400 to-rose-400 rounded-lg shadow-xl"
                animate={isOpen ? { y: -30, rotateX: -45 } : { y: 0, rotateX: 0 }}
                transition={{ duration: 0.8 }}
              />

              {/* Ribbon Vertical */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-full bg-gradient-to-b from-yellow-300 to-amber-400 shadow-md"></div>

              {/* Ribbon Horizontal */}
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-4 bg-gradient-to-r from-yellow-300 to-amber-400 shadow-md"></div>

              {/* Bow */}
              <motion.div
                className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                animate={isOpen ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: isOpen ? 0.3 : 0 }}
              >
                <Gift className="w-8 h-8 text-amber-400" />
              </motion.div>
            </motion.div>

            {/* Magical sparkles around the box */}
            {!isOpen && (
              <>
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-yellow-400"
                    style={{
                      top: `${20 + (i * 10)}%`,
                      left: `${10 + (i * 10)}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      rotate: [0, 180, 360],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>
        </div>

        {/* Surprise Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-center mt-16"
            >
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-200/30 max-w-2xl mx-auto"
                animate={{
                  boxShadow: [
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                    "0 20px 25px -5px rgba(219, 39, 119, 0.3)",
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-6xl mb-6">🎉✨💕</div>
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-6">
                  I Love You Forever
                </h3>
                <h4 className="text-2xl md:text-3xl font-bold text-purple-700 mb-8">
                  Happy Birthday! 🎂
                </h4>
                <p className="text-purple-600 text-lg leading-relaxed mb-8">
                 Sorry, I know ah video pelli video unattu koncham ekkuva undi kani I limited resources ra, Adhi kuda koncham atu itu ga undi but it is made out of loveeeee.</p>
                {/* Video Surprise */}
                <div className="flex justify-center mb-8">
                  <video
                    src="ashu_divulu.mp4"
                    controls
                    autoPlay
                    loop
                    className="rounded-xl shadow-lg max-w-full w-[400px] h-auto bg-black"
                  >
                    Sorry, your browser does not support embedded videos.
                  </video>
                </div>
              </motion.div>

              {/* Floating hearts */}
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-rose-400"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`
                  }}
                  animate={{
                    y: [0, -100, -200],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 3,
                    delay: 2 + (i * 0.2),
                    ease: "easeOut"
                  }}
                >
                  <Heart className="w-6 h-6" fill="currentColor" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SurpriseBox;