'use client'
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PetsIcon from '@mui/icons-material/Pets';

function DashboardPage() {
  const [greeting, setGreeting] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateTimeAndGreeting = () => {
      const now = new Date();
      const hours = now.getHours();
      
      if (hours >= 5 && hours < 12) {
        setGreeting("Buenos días");
      } else if (hours >= 12 && hours < 19) {
        setGreeting("Buenas tardes");
      } else {
        setGreeting("Buenas noches");
      }
      
      const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
      setCurrentTime(now.toLocaleTimeString('es-ES', timeOptions));
      
      const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setCurrentDate(now.toLocaleDateString('es-ES', dateOptions));
    };

    updateTimeAndGreeting();
    
    const intervalId = setInterval(updateTimeAndGreeting, 60000);
    
    return () => clearInterval(intervalId);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="flex justify-center items-center w-full min-h-screen bg-gray-50">
      <motion.div 
        className="w-full max-w-5xl px-4"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-8">
          <motion.div className="flex justify-between items-center mb-8" variants={itemVariants}>
            <div>
              <h1 className="text-4xl font-bold text-[#076986]">
                Panel de Administración
              </h1>
              <p className="text-lg text-[#076986] mt-2">
                Ever&apos;s Pet Shop & Salon
              </p>
            </div>
            <motion.div 
              className="text-right"
              variants={itemVariants}
            >
              <p className="text-xl font-medium text-[#0193bd]">{currentTime}</p>
              <p className="text-gray-600">{currentDate}</p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center justify-center py-12"
            variants={itemVariants}
          >
            <motion.div
              className="w-32 h-32 mb-8 rounded-full bg-[#0193bd] flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                initial={{ y: -5 }}
                animate={{ y: 5 }}
                transition={{ 
                  repeat: Infinity, 
                  repeatType: "reverse", 
                  duration: 2, 
                  ease: "easeInOut" 
                }}
              >
                <PetsIcon style={{ fontSize: '4rem', color: 'white' }} />
              </motion.div>
            </motion.div>

            <motion.h2 
              className="text-3xl font-bold text-center text-[#076986] mb-4"
              variants={itemVariants}
            >
              {greeting}, Administrador
            </motion.h2>
            
            <motion.p 
              className="text-lg text-gray-600 text-center max-w-lg"
              variants={itemVariants}
            >
              Bienvenido al sistema de administración de Ever&apos;s Pet Shop & Salon. 
              Desde aquí podrás gestionar todos los aspectos de tu negocio.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default DashboardPage;