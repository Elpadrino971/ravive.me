'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Crown, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CheckoutPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'lifetime' | null>(null);

  const handleCheckout = async (plan: 'basic' | 'lifetime') => {
    setSelectedPlan(plan);
    setIsProcessing(true);

    // TODO: Implement real Stripe checkout
    // For MVP, redirect to a payment link or show instructions
    alert(`Paiement ${plan === 'basic' ? 'Basic (9.99€)' : 'Lifetime (99€)'}\n\nIntégration Stripe à venir.\nPour l'instant, contactez-nous à payment@ravive.me`);

    setIsProcessing(false);
    setSelectedPlan(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Retour</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choisissez votre plan
          </h1>
          <p className="text-xl text-gray-600">
            Paiement unique, pas d'abonnement
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-xl transition-shadow"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic</h2>
            <div className="flex items-baseline mb-6">
              <span className="text-5xl font-bold text-gray-900">9,99€</span>
              <span className="ml-2 text-gray-600">une fois</span>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">10 documents restaurés</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Sans watermark</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Export haute qualité</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Tous les presets de restauration</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Support par email</span>
              </li>
            </ul>

            <button
              onClick={() => handleCheckout('basic')}
              disabled={isProcessing}
              className="w-full bg-gray-900 text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing && selectedPlan === 'basic' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Traitement...
                </>
              ) : (
                'Choisir Basic'
              )}
            </button>
          </motion.div>

          {/* Lifetime Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border-2 border-yellow-400 p-8 hover:shadow-2xl transition-shadow relative"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full text-sm font-bold">
                🔥 MEILLEURE VALEUR
              </span>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-7 h-7 text-yellow-600" />
              <h2 className="text-2xl font-bold text-gray-900">Lifetime</h2>
            </div>

            <div className="flex items-baseline mb-6">
              <span className="text-lg text-gray-500 line-through mr-2">199€</span>
              <span className="text-5xl font-bold text-gray-900">99€</span>
              <span className="ml-2 text-gray-600">une fois</span>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">Documents illimités</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Sans watermark</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Export haute qualité</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Tous les presets de restauration</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">Mises à jour gratuites à vie</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700 font-semibold">Support prioritaire</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">Accès anticipé aux nouvelles fonctionnalités</span>
              </li>
            </ul>

            <button
              onClick={() => handleCheckout('lifetime')}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-full font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing && selectedPlan === 'lifetime' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Traitement...
                </>
              ) : (
                'Choisir Lifetime'
              )}
            </button>
          </motion.div>
        </div>

        {/* FAQ/Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Questions fréquentes</h3>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">💳 Quels moyens de paiement acceptez-vous ?</h4>
              <p className="text-gray-600">Nous acceptons toutes les cartes bancaires (Visa, Mastercard, Amex) via Stripe, notre processeur de paiement sécurisé.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">🔒 Mes données sont-elles sécurisées ?</h4>
              <p className="text-gray-600">Oui ! Vos documents sont traités localement dans votre navigateur et ne sont jamais envoyés sur nos serveurs. Le paiement est sécurisé par Stripe.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">🔄 Puis-je me faire rembourser ?</h4>
              <p className="text-gray-600">Oui, vous disposez de 14 jours pour demander un remboursement si vous n'avez pas utilisé votre licence.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">📧 Comment vais-je recevoir ma licence ?</h4>
              <p className="text-gray-600">Votre clé de licence vous sera envoyée par email immédiatement après le paiement. Vous pourrez l'activer directement dans l'application.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
