import React, { useState } from 'react';
import { Brain, Rocket, GraduationCap, Target, Code, Mail, User, MessageSquare, Send, ArrowRight, CheckCircle } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import GlowingOrb from './components/GlowingOrb';
import FuturisticLogo from './components/FuturisticLogo';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    services: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', services: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openServiceModal = (index: number) => {
    setSelectedService(index);
  };

  const closeServiceModal = () => {
    setSelectedService(null);
  };

  const services = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "🧠 Agents IA",
      description: "Assistants intelligents pour gérer vos emails, appels et messages automatiquement",
      details: {
        overview: "Nos agents IA révolutionnent la gestion de vos communications en automatisant les tâches répétitives et en optimisant vos interactions client.",
        features: [
          "Gestion automatique des emails avec tri intelligent et réponses personnalisées",
          "Assistant vocal pour la prise d'appels et la qualification des prospects",
          "Chatbot avancé pour le support client 24/7",
          "Intégration avec vos outils CRM existants",
          "Analyse des sentiments et reporting détaillé"
        ],
        benefits: "Réduisez de 80% le temps consacré aux communications routinières tout en améliorant la satisfaction client."
      }
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "🚀 Automatisation des processus",
      description: "Workflows automatisés sur mesure pour optimiser votre temps et productivité",
      details: {
        overview: "Transformez vos processus métier avec des workflows intelligents qui s'adaptent à vos besoins spécifiques.",
        features: [
          "Automatisation des tâches administratives répétitives",
          "Workflows personnalisés pour chaque département",
          "Intégration multi-plateformes (Slack, Teams, Google Workspace)",
          "Déclencheurs intelligents basés sur des conditions complexes",
          "Monitoring en temps réel et optimisation continue"
        ],
        benefits: "Gagnez jusqu'à 40 heures par semaine en automatisant vos processus les plus chronophages."
      }
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "🎓 Formation IA",
      description: "Sessions de formation personnalisées pour maîtriser les outils IA avec vos équipes",
      details: {
        overview: "Accompagnez vos équipes dans la transition vers l'IA avec nos programmes de formation sur mesure.",
        features: [
          "Formations adaptées au niveau de chaque participant",
          "Ateliers pratiques sur les outils IA les plus performants",
          "Certification officielle en fin de parcours",
          "Support continu post-formation",
          "Ressources pédagogiques exclusives et mises à jour"
        ],
        benefits: "Multipliez par 3 la productivité de vos équipes grâce à une maîtrise complète des outils IA."
      }
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "💰 Marketing & Lead Gen IA",
      description: "Prospection automatisée et stratégies marketing pilotées par l'intelligence artificielle",
      details: {
        overview: "Révolutionnez votre acquisition client avec des stratégies marketing pilotées par l'IA et une prospection ultra-ciblée.",
        features: [
          "Prospection automatisée sur LinkedIn et autres plateformes",
          "Génération de contenu marketing personnalisé",
          "Scoring automatique des leads et qualification intelligente",
          "Campagnes email automatisées avec A/B testing",
          "Analytics avancés et prédiction des tendances"
        ],
        benefits: "Augmentez votre taux de conversion de 250% et réduisez vos coûts d'acquisition client de 60%."
      }
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "📈 Développement d'apps IA",
      description: "Outils IA sur mesure développés en no-code/low-code pour votre activité",
      details: {
        overview: "Créez des applications IA personnalisées sans compétences techniques grâce à nos solutions no-code/low-code.",
        features: [
          "Développement rapide d'applications métier intelligentes",
          "Interface intuitive sans besoin de programmation",
          "Intégration native avec vos systèmes existants",
          "Déploiement cloud sécurisé et scalable",
          "Maintenance et mises à jour automatiques"
        ],
        benefits: "Lancez vos outils IA personnalisés en 2 semaines au lieu de 6 mois, avec un coût réduit de 70%."
      }
    }
  ];

  return (
    <div className="min-h-screen bg-primary font-space-grotesk text-white">
      {/* Header */}
      <header className="relative overflow-hidden">
        <AnimatedBackground />
        <GlowingOrb size="large" color="accent" className="top-10 left-10 -z-10" />
        <GlowingOrb size="medium" color="secondary" className="top-32 right-20 -z-10" />
        <GlowingOrb size="small" color="primary" className="bottom-20 left-1/3 -z-10" />
        
        <nav className="relative z-10 container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FuturisticLogo size="medium" />
            <span className="text-2xl font-bold">AutoPilot IA</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </nav>
        
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 inline-block">
              <div className="mx-auto w-48 h-48 flex items-center justify-center">
                <FuturisticLogo size="large" className="drop-shadow-2xl scale-150" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent via-light to-secondary bg-clip-text text-transparent animate-gradient">
              Automatisez.<br />Prenez le contrôle.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              L'intelligence artificielle au service de votre croissance.<br />
              Transformez votre entreprise avec nos solutions IA sur mesure.
            </p>
            <a href="#services" className="bg-accent hover:bg-secondary text-primary font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
              <span>Découvrir nos services</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Pourquoi AutoPilot IA */}
      <section className="py-20 bg-primary-dark relative overflow-hidden">
        <GlowingOrb size="medium" color="accent" className="top-0 right-0 -z-10 opacity-30" />
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-accent">
              Pourquoi AutoPilot IA ?
            </h2>
            <div className="text-lg md:text-xl text-gray-300 leading-relaxed space-y-6">
              <p>
                Dans un monde où l'efficacité détermine le succès, <strong className="text-accent">AutoPilot IA</strong> révolutionne 
                la façon dont les entreprises opèrent en intégrant l'intelligence artificielle au cœur de leurs processus.
              </p>
              <p>
                Notre mission est simple : <strong className="text-light">libérer votre potentiel</strong> en automatisant 
                les tâches répétitives et en optimisant vos workflows pour vous permettre de vous concentrer sur 
                ce qui compte vraiment - la croissance de votre entreprise.
              </p>
              <p>
                Avec notre expertise en IA et notre approche personnalisée, nous transformons votre vision 
                en réalité opérationnelle, <strong className="text-secondary">rapidement et efficacement</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 relative overflow-hidden">
        <GlowingOrb size="large" color="secondary" className="bottom-0 left-0 -z-10 opacity-20" />
        <GlowingOrb size="small" color="accent" className="top-10 right-10 -z-10 opacity-40" />
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent">
              Nos Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Des solutions IA complètes pour transformer votre entreprise et accélérer votre croissance
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-primary-dark rounded-2xl p-8 hover:bg-opacity-80 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-accent border-opacity-20 hover:border-opacity-60 hover:shadow-2xl hover:shadow-accent/20 backdrop-blur-sm"
              >
                <div className="text-accent mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-light">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6">
                  <button 
                    onClick={() => openServiceModal(index)}
                    className="text-accent hover:text-secondary transition-colors inline-flex items-center space-x-1"
                  >
                    <span>En savoir plus</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-primary-dark rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-accent border-opacity-30">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-accent">
                    {services[selectedService].icon}
                  </div>
                  <h3 className="text-3xl font-bold text-light">
                    {services[selectedService].title}
                  </h3>
                </div>
                <button
                  onClick={closeServiceModal}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-semibold text-accent mb-4">Vue d'ensemble</h4>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {services[selectedService].details.overview}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-accent mb-4">Fonctionnalités clés</h4>
                  <ul className="space-y-3">
                    {services[selectedService].details.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-primary rounded-xl p-6 border border-accent border-opacity-20">
                  <h4 className="text-xl font-semibold text-secondary mb-3">Bénéfices</h4>
                  <p className="text-light text-lg font-medium">
                    {services[selectedService].details.benefits}
                  </p>
                </div>
                
                <div className="flex justify-center pt-4">
                  <a 
                    href="#contact" 
                    onClick={closeServiceModal}
                    className="bg-accent hover:bg-secondary text-primary font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact */}
      <section id="contact" className="py-20 bg-primary-dark relative overflow-hidden">
        <GlowingOrb size="medium" color="primary" className="top-20 left-20 -z-10 opacity-25" />
        <GlowingOrb size="small" color="secondary" className="bottom-10 right-10 -z-10 opacity-35" />
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent">
                Contactez-nous
              </h2>
              <p className="text-xl text-gray-300">
                Prêt à automatiser votre succès ? Parlons de votre projet !
              </p>
            </div>
            
            <div className="bg-primary rounded-2xl p-8 border border-accent border-opacity-20 backdrop-blur-sm shadow-2xl shadow-accent/10">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-light mb-2">Message envoyé !</h3>
                  <p className="text-gray-300">Nous vous recontacterons très bientôt.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-light font-medium mb-2">
                        <User className="w-4 h-4 inline mr-2" />
                        Quel est votre Nom/Prénom ?
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-primary-dark border border-accent border-opacity-30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                        placeholder="Nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-light font-medium mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-primary-dark border border-accent border-opacity-30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="services" className="block text-light font-medium mb-2">
                      <Target className="w-4 h-4 inline mr-2" />
                      Quels services vous intéressent ?
                    </label>
                    <select
                      id="services"
                      name="services"
                      value={formData.services}
                      onChange={handleSelectChange}
                      required
                      className="w-full bg-primary-dark border border-accent border-opacity-30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                    >
                      <option value="">Sélectionnez un service</option>
                      <option value="agents-ia">🧠 Agents IA</option>
                      <option value="automatisation">🚀 Automatisation des processus</option>
                      <option value="formation">🎓 Formation IA</option>
                      <option value="marketing">💰 Marketing & Lead Gen IA</option>
                      <option value="developpement">📈 Développement d'apps IA</option>
                      <option value="plusieurs">Plusieurs services</option>
                      <option value="autre">Autre (préciser dans le message)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-light font-medium mb-2">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-primary-dark border border-accent border-opacity-30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
                      placeholder="Décrivez votre projet ou vos besoins..."
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="bg-accent hover:bg-secondary text-primary font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>Envoyer le message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary py-12 border-t border-accent border-opacity-20">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <FuturisticLogo size="small" />
            <span className="text-xl font-bold">AutoPilot IA</span>
          </div>
          <p className="text-gray-400">
            © 2025 AutoPilot IA. Tous droits réservés. Automatisez votre succès avec l'intelligence artificielle.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;