import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code, Zap, Target } from 'lucide-react';
import Typed from 'typed.js';

function HeroSection() {
  const typedElement = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedElement.current, {
      strings: [
        'APIs escaláveis e funcionais',
        'Soluções criativas',
        'Código de qualidade',
      ],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('highlights');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-900 flex items-center justify-center pt-20 md:pt-0">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Conteúdo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-blue-400 font-semibold mb-2"
              >
                Bem-vindo ao meu portfólio
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
              >
                Olá, eu sou <span className="text-gradient">Iranildo</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <p className="text-xl md:text-2xl text-gray-300">
                Desenvolvedor de Software | Backend Java
              </p>
              <p className="text-lg text-gray-400">
                Crio <span ref={typedElement} className="text-blue-400 font-semibold"></span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-gray-400 text-lg leading-relaxed max-w-lg"
            >
              Especializado em Java e Spring Boot, com foco no desenvolvimento de APIs REST escaláveis utilizando PostgreSQL. Valorizo código limpo, boas práticas e soluções eficientes que geram resultados reais.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={scrollToProjects}
                className="btn-primary flex items-center gap-2"
              >
                Ver Meus Projetos
                <ArrowDown size={18} />
              </button>
              <a href="#contact" className="btn-secondary">
                Entrar em Contato
              </a>
            </motion.div>
          </motion.div>

          {/* Illustration/Decorative Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:grid grid-cols-2 gap-4"
          >
            {[
              { icon: Code, label: 'Código' },
              { icon: Zap, label: 'Performance' },
              { icon: Target, label: 'Precisão' },
              { icon: Code, label: 'Escalabilidade' },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-6 rounded-lg bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/30 hover:border-blue-500 transition-all"
              >
                <item.icon size={32} className="text-blue-400 mb-3" />
                <p className="text-gray-300 font-semibold">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ArrowDown className="text-blue-400 opacity-50" size={24} />
      </motion.div>
    </section>
  );
}

export default HeroSection;
