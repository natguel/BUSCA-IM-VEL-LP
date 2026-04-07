/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Search, 
  Home, 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  LandPlot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTab, setSearchTab] = useState<'alugar' | 'comprar'>('alugar');

  const categories = [
    { icon: <Building2 className="w-8 h-8" />, title: 'Apartamentos', count: '1.240+ imóveis' },
    { icon: <Home className="w-8 h-8" />, title: 'Casas', count: '850+ imóveis' },
    { icon: <LandPlot className="w-8 h-8" />, title: 'Terrenos', count: '320+ imóveis' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
                <Home className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Busca<span className="text-primary">Imóvel</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Início</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Buscar</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Anunciar</a>
              <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-md hover:bg-primary-dark transition-all transform hover:-translate-y-0.5">
                Entrar
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#" className="block text-base font-medium text-gray-600">Início</a>
                <a href="#" className="block text-base font-medium text-gray-600">Buscar</a>
                <a href="#" className="block text-base font-medium text-gray-600">Anunciar</a>
                <button className="w-full bg-primary text-white px-6 py-3 rounded-xl text-base font-semibold shadow-md">
                  Entrar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-black/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Sua nova história começa aqui
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/90 mb-8"
            >
              Encontre o imóvel dos seus sonhos em Campinas com a maior facilidade e segurança do mercado.
            </motion.p>
          </div>

          {/* Floating Search Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-4 md:p-8"
          >
            <div className="flex gap-4 mb-6 border-b border-gray-100 pb-4">
              <button 
                onClick={() => setSearchTab('alugar')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${searchTab === 'alugar' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                Alugar
              </button>
              <button 
                onClick={() => setSearchTab('comprar')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${searchTab === 'comprar' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                Comprar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">Localização</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Cidade ou Bairro" 
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">Tipo de Imóvel</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none">
                    <option>Todos os tipos</option>
                    <option>Apartamento</option>
                    <option>Casa</option>
                    <option>Terreno</option>
                  </select>
                </div>
              </div>
              <div className="flex items-end">
                <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 group">
                  <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Buscar Agora
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave Effect */}
        <div className="wave-container absolute bottom-0 left-0 w-full">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore por categorias</h2>
            <p className="text-gray-500">Encontre o tipo ideal de imóvel para o seu momento.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer group"
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm w-fit mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
                <p className="text-gray-500 mb-4">{cat.count}</p>
                <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                  Ver todos <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Section */}
      <section className="py-20 bg-gray-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                Oportunidades Exclusivas
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Receba ofertas exclusivas no seu WhatsApp
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Não perca tempo procurando. Nós enviamos as melhores oportunidades de Campinas direto para você, antes mesmo de irem para o site.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Acesso antecipado a lançamentos',
                  'Filtro personalizado por interesse',
                  'Suporte especializado via WhatsApp',
                  'Sem spam, apenas o que você procura'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-primary/10 border border-gray-100">
              <h3 className="text-2xl font-bold mb-8 text-center">Cadastre-se agora</h3>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Seu nome" 
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp</label>
                  <input 
                    type="tel" 
                    placeholder="(19) 99999-9999" 
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
                  <input 
                    type="email" 
                    placeholder="seu@email.com" 
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all transform hover:-translate-y-1">
                  Quero receber ofertas
                </button>
                <p className="text-center text-xs text-gray-400 mt-4">
                  Ao se cadastrar, você concorda com nossos termos de uso e política de privacidade.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">O que nossos clientes dizem</h2>
            <p className="text-gray-500">Histórias reais de quem encontrou o lar perfeito com a gente.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 md:p-12 rounded-[40px] relative"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden">
                  <img 
                    src="https://i.imgur.com/UUra8YW.png" 
                    alt="Maria Magalhães" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="pt-8 text-center">
                <p className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed">
                  "A Busca Imóvel transformou o que seria um processo estressante em uma experiência incrível. Encontrei meu apartamento em Campinas em menos de uma semana e o suporte via WhatsApp foi fundamental para tirar todas as minhas dúvidas."
                </p>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Maria Magalhães</h4>
                  <p className="text-primary font-medium">Proprietária em Cambuí</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-lg">
                  <Home className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  Busca<span className="text-primary">Imóvel</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                A maior plataforma de busca de imóveis de Campinas e região. Tecnologia e atendimento humano para você morar bem.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Buscar Imóveis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Anunciar Imóvel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Suporte</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contato</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  (19) 3344-5566
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  contato@buscaimovel.com.br
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  Av. Francisco Glicério, 1234 - Campinas/SP
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
            <p>© 2026 Busca Imóvel. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
