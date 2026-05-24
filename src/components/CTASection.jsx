import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

function CTASection() {
  return (
    <section id="contact" className="section bg-gradient-to-b from-gray-900 via-blue-900/20 to-gray-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Vamos <span className="text-gradient">Trabalhar</span> Juntos?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Estou sempre aberto para novas oportunidades e projetos interessantes. Entre em contato!
            </p>
          </div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Email */}
            <motion.div
              whileHover={{ y: -5 }}
              className="card flex flex-col items-center text-center"
            >
              <Mail size={40} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=iranildosousa.dev@gmail.com&su=Contato&body=Olá, gostaria de falar com você"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors break-all"
              >
                iranildosousa.dev@gmail.com
              </a>
            </motion.div>

            {/* Phone */}
            <motion.div
              whileHover={{ y: -5 }}
              className="card flex flex-col items-center text-center"
            >
              <Phone size={40} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Telefone</h3>
              <a
                href="tel:+5585987768613"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                +55 (85) 9 8776-8613
              </a>
            </motion.div>

            {/* Location */}
            <motion.div
              whileHover={{ y: -5 }}
              className="card flex flex-col items-center text-center"
            >
              <MapPin size={40} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Localização</h3>
              <p className="text-gray-400">Fortaleza - CE, Brasil</p>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-4 mb-12 flex-wrap"
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-lg border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2 font-semibold"
              >
                {link.name}
                <ExternalLink size={16} />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=iranildosousa.dev@gmail.com&su=Contato&body=Olá, gostaria de falar com você"
                target="_blank"
                rel="noopener noreferrer"
              className="inline-block btn-primary btn-lg text-lg"
            >
              Enviar Email Agora
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTASection;
