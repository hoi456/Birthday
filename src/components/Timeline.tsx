import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, MapPin, Star } from 'lucide-react';

const Timeline = () => {
  const memories = [
    {
      date: "January 24, 2024",
      title: "First Meeting",
      description: "That magical evening when our eyes first met and time stopped. I knew you were special from that very first smile.",
      icon: Heart,
      color: "from-pink-400 to-rose-500"
    },
    {
      date: "October 16, 2024",
      title: "First Kiss",
      description: "That unforgettable moment when our lips met for the first time. It was like fireworks went off in my heart.",
      icon: Calendar,
      color: "from-purple-400 to-pink-500"
    },
    {
      date: "9th December, 2024",
      title: "First time I Love You in person",
      description: "The first time you said those three magical words to me in person. My heart melted and I felt like the luckiest person alive.",
      icon: MapPin,
      color: "from-rose-400 to-purple-500"
    },
    {
      date: "January 5, 2025",
      title: "Srija's",
      description: "ummhmmm",
      icon: Star,
      color: "from-amber-400 to-rose-500"
    },
    {
      date: "January 20, 2025",
      title: "Umhmm..",
      description: "Slap Slap Slap",
      icon: Heart,
      color: "from-green-400 to-red-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Our Love Story
          </h2>
          <p className="text-purple-700 text-lg">
            Every moment with you has been a beautiful memory ✨
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-300 to-pink-300 rounded-full"></div>

          {memories.map((memory, index) => {
            const IconComponent = memory.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center mb-16 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-lg border-4 border-purple-300 z-10">
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
                    <IconComponent className="w-3 h-3 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-16 pl-16' : 'md:pl-16 pl-16'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white rounded-xl p-6 shadow-xl border border-purple-100 hover:shadow-2xl transition-shadow duration-300"
                  >
                    <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${memory.color} text-white text-sm font-medium mb-4`}>
                      {memory.date}
                    </div>
                    <h3 className="text-xl font-bold text-purple-800 mb-3">
                      {memory.title}
                    </h3>
                    <p className="text-purple-600 leading-relaxed">
                      {memory.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;