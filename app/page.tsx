'use client';

import { motion } from 'framer-motion';
import { Upload, FileImage, Download, Sparkles, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Ravive.me</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="#pricing" className="text-gray-600 hover:text-gray-900">
                Tarifs
              </Link>
              <Link href="#features" className="text-gray-600 hover:text-gray-900">
                Fonctionnalités
              </Link>
              <Link href="/restore">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors">
                  Commencer
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Redonnez vie à vos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              documents anciens
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Restaurez vos permis de conduire, photos de famille, et documents administratifs en quelques clics.
            Vos données restent chez vous, pour toujours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/restore">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                Essayer gratuitement
              </button>
            </Link>
            <Link href="/restore">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold border-2 border-gray-200 hover:border-gray-300 transition-colors">
                Voir la démo
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Demo Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto border border-gray-200">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 mb-3">AVANT</h3>
                <div className="bg-gray-100 rounded-lg aspect-[4/3] flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <FileImage className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Document effacé ou abîmé</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-green-600 mb-3">APRÈS</h3>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg aspect-[4/3] flex items-center justify-center border-2 border-blue-200">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 text-blue-600 mx-auto mb-2" />
                    <p className="text-gray-700 font-semibold">Document restauré</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Pourquoi choisir Ravive.me ?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="100% Privé"
            description="Vos documents ne quittent jamais votre ordinateur. Aucun stockage cloud, aucune collecte de données."
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Paiement unique"
            description="Payez une seule fois, utilisez pour toujours. Pas d'abonnement, pas de surprise."
          />
          <FeatureCard
            icon={<Upload className="w-8 h-8" />}
            title="Traitement par lots"
            description="Restaurez plusieurs documents en même temps. Parfait pour numériser des albums entiers."
          />
          <FeatureCard
            icon={<FileImage className="w-8 h-8" />}
            title="IA de restauration"
            description="Algorithmes avancés pour restaurer les couleurs, supprimer le bruit et améliorer la netteté."
          />
          <FeatureCard
            icon={<Download className="w-8 h-8" />}
            title="Export haute qualité"
            description="Téléchargez vos documents restaurés en PDF ou image haute résolution."
          />
          <FeatureCard
            icon={<Sparkles className="w-8 h-8" />}
            title="Presets intelligents"
            description="Modes spécialisés pour permis de conduire, photos sépia, documents administratifs..."
          />
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            Cas d'usage parfaits
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">Permis de conduire ancien format</h3>
              <p className="text-blue-100">
                Conservez une copie numérique parfaite de votre permis unique avant qu'il ne s'efface complètement.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">Photos de famille</h3>
              <p className="text-blue-100">
                Restaurez les souvenirs précieux de vos proches avec des couleurs ravivées et sans rayures.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">Documents administratifs</h3>
              <p className="text-blue-100">
                Actes notariés, certificats, diplômes... Donnez une seconde vie à vos documents officiels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Tarifs simples et transparents
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Pas d'abonnement, pas de frais cachés
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard
            name="Essai"
            price="Gratuit"
            features={[
              '1 document gratuit',
              'Watermark léger',
              'Export en PDF',
              'Toutes les fonctionnalités'
            ]}
            cta="Essayer maintenant"
            highlighted={false}
          />
          <PricingCard
            name="Basic"
            price="9,99€"
            features={[
              '10 documents',
              'Sans watermark',
              'Export HD',
              'Presets spécialisés',
              'Support email'
            ]}
            cta="Commencer"
            highlighted={true}
          />
          <PricingCard
            name="Lifetime"
            price="99€"
            originalPrice="199€"
            features={[
              'Documents illimités',
              'Toutes les fonctionnalités',
              'Mises à jour gratuites',
              'Support prioritaire',
              'Accès à vie'
            ]}
            cta="Acheter maintenant"
            highlighted={false}
            badge="MEILLEURE VALEUR"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Prêt à raviver vos souvenirs ?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Commencez gratuitement, aucune carte bancaire requise
        </p>
        <Link href="/restore">
          <button className="bg-blue-600 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
            Restaurer mon premier document
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Ravive.me</span>
              </div>
              <p className="text-gray-600 text-sm">
                Redonnez vie à vos documents anciens en toute confidentialité.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Produit</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#features">Fonctionnalités</Link></li>
                <li><Link href="#pricing">Tarifs</Link></li>
                <li><Link href="#">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Légal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/privacy">Confidentialité</Link></li>
                <li><Link href="/terms">CGU</Link></li>
                <li><Link href="/legal">Mentions légales</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="#">Support</Link></li>
                <li><Link href="#">Twitter</Link></li>
                <li><Link href="#">GitHub</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>&copy; 2025 Ravive.me. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100"
    >
      <div className="text-blue-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}

function PricingCard({
  name,
  price,
  originalPrice,
  features,
  cta,
  highlighted,
  badge,
}: {
  name: string;
  price: string;
  originalPrice?: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl p-8 ${
        highlighted
          ? 'bg-gradient-to-b from-blue-600 to-purple-600 text-white shadow-2xl scale-105'
          : 'bg-white border-2 border-gray-200'
      }`}
    >
      {badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-xs font-bold">
            {badge}
          </span>
        </div>
      )}
      <h3 className={`text-2xl font-bold mb-2 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        {name}
      </h3>
      <div className="mb-6">
        {originalPrice && (
          <span className={`text-lg line-through ${highlighted ? 'text-blue-200' : 'text-gray-400'}`}>
            {originalPrice}
          </span>
        )}
        <div className="flex items-baseline">
          <span className={`text-4xl font-bold ${highlighted ? 'text-white' : 'text-gray-900'}`}>
            {price}
          </span>
        </div>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg
              className={`w-5 h-5 mr-2 mt-0.5 ${highlighted ? 'text-white' : 'text-green-500'}`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
            <span className={highlighted ? 'text-blue-100' : 'text-gray-600'}>{feature}</span>
          </li>
        ))}
      </ul>
      <Link href={name === 'Essai' ? '/restore' : '/checkout'}>
        <button
          className={`w-full py-3 rounded-full font-semibold transition-colors ${
            highlighted
              ? 'bg-white text-blue-600 hover:bg-gray-100'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {cta}
        </button>
      </Link>
    </div>
  );
}
