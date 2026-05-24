import { motion } from 'framer-motion';
import { technologies } from '../data/portfolioData';

function TechStackSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4 },
        },
    };

    return (
        <section className="section bg-gradient-to-b from-gray-900 to-gray-900">
            <div className="section-container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-gradient">Tecnologias</span>
                        <span className="text-white"> que uso</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Ferramentas e linguagens que domino para criar soluções robustas
                    </p>
                </motion.div>

                {/* Tech Categories */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Backend */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <h3 className="text-2xl font-bold text-purple-400 mb-6 flex items-center gap-2">
                            <span className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">🔙</span>
                            Backend
                        </h3>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {technologies.backend.map((tech, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 10 }}
                                    className="p-4 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 hover:from-purple-900/30 hover:to-purple-800/30 border border-gray-700 hover:border-purple-500 transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                                            {tech.name}
                                        </h4>
                                        <span className="text-xs px-2 py-1 rounded bg-purple-500/30 text-purple-200">
                                            {tech.level}
                                        </span>
                                    </div>
                                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{
                                                width:
                                                    tech.level === 'Advanced' ? '100%': 
                                                    tech.level === 'Intermediate' ? '60%': 
                                                    tech.level === 'Basic' ? '30%' : '0%'
                                            }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1, duration: 0.8 }}
                                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                        ></motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Frontend */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-pink-400 mb-6 flex items-center gap-2">
                            <span className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">🎨</span>
                            Frontend
                        </h3>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {technologies.frontend.map((tech, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 10 }}
                                    className="p-4 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 hover:from-pink-900/30 hover:to-pink-800/30 border border-gray-700 hover:border-pink-500 transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-semibold text-white group-hover:text-pink-400 transition-colors">
                                            {tech.name}
                                        </h4>
                                        <span className="text-xs px-2 py-1 rounded bg-pink-500/30 text-pink-200">
                                            {tech.level}
                                        </span>
                                    </div>
                                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{
                                                width:
                                                    tech.level === 'Advanced' ? '100%': 
                                                    tech.level === 'Intermediate' ? '60%': 
                                                    tech.level === 'Basic' ? '30%' : '0%'
                                            }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1, duration: 0.8 }}
                                            className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
                                        ></motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Tools */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h3 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-2">
                            <span className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">🛠️</span>
                            Ferramentas
                        </h3>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {technologies.tools.map((tech, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 10 }}
                                    className="p-4 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 hover:from-blue-900/30 hover:to-blue-800/30 border border-gray-700 hover:border-blue-500 transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                                            {tech.name}
                                        </h4>
                                        <span className="text-xs px-2 py-1 rounded bg-blue-500/30 text-blue-200">
                                            {tech.level}
                                        </span>
                                    </div>
                                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{
                                                width:
                                                    tech.level === 'Advanced' ? '100%': 
                                                    tech.level === 'Intermediate' ? '60%': 
                                                    tech.level === 'Basic' ? '30%' : '0%'
                                            }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1, duration: 0.8 }}
                                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                                        ></motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default TechStackSection;
