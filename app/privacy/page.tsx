import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Retour</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Politique de Confidentialité</h1>
        <p className="text-gray-600 mb-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Introduction</h2>
          <p className="text-gray-700 mb-4">
            Ravive.me s'engage à protéger votre vie privée. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations personnelles.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Données collectées</h2>
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.1 Traitement d'images</h3>
          <p className="text-gray-700 mb-4">
            <strong>Important :</strong> Tous les traitements d'images sont effectués localement dans votre navigateur.
            Vos documents ne sont jamais envoyés sur nos serveurs. Nous ne collectons, ne stockons et n'avons jamais accès
            à vos documents ou images.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.2 Données de navigation</h3>
          <p className="text-gray-700 mb-4">
            Nous collectons des données anonymes de navigation via des outils d'analyse (Google Analytics ou similaire) :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Pages visitées</li>
            <li>Durée de visite</li>
            <li>Type de navigateur et système d'exploitation</li>
            <li>Pays et langue</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2.3 Données de paiement</h3>
          <p className="text-gray-700 mb-4">
            Lors d'un achat, nous collectons via notre processeur de paiement (Stripe) :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Email</li>
            <li>Nom (optionnel)</li>
            <li>Informations de paiement (traitées uniquement par Stripe)</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Utilisation des données</h2>
          <p className="text-gray-700 mb-4">
            Nous utilisons vos données pour :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Fournir le service de restauration de documents</li>
            <li>Traiter vos paiements</li>
            <li>Vous envoyer votre clé de licence</li>
            <li>Améliorer notre service</li>
            <li>Respecter nos obligations légales</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Stockage local</h2>
          <p className="text-gray-700 mb-4">
            Nous utilisons le localStorage de votre navigateur pour :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Stocker votre clé de licence</li>
            <li>Compter le nombre de documents traités</li>
            <li>Sauvegarder vos préférences</li>
          </ul>
          <p className="text-gray-700 mb-4">
            Ces données restent sur votre appareil et ne sont jamais transmises à nos serveurs.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Partage des données</h2>
          <p className="text-gray-700 mb-4">
            Nous ne vendons ni ne partageons vos données personnelles. Nous travaillons uniquement avec :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Stripe</strong> : pour le traitement des paiements</li>
            <li><strong>Vercel</strong> : hébergement du site web</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Vos droits (RGPD)</h2>
          <p className="text-gray-700 mb-4">
            Conformément au RGPD, vous disposez des droits suivants :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Droit d'accès à vos données</li>
            <li>Droit de rectification</li>
            <li>Droit à l'effacement</li>
            <li>Droit à la portabilité</li>
            <li>Droit d'opposition</li>
          </ul>
          <p className="text-gray-700 mb-4">
            Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@ravive.me" className="text-blue-600 hover:underline">privacy@ravive.me</a>
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Cookies</h2>
          <p className="text-gray-700 mb-4">
            Nous utilisons des cookies essentiels pour le fonctionnement du site et des cookies analytiques pour améliorer l'expérience utilisateur.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Sécurité</h2>
          <p className="text-gray-700 mb-4">
            Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données.
            Le traitement local des images garantit que vos documents ne quittent jamais votre appareil.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">9. Modifications</h2>
          <p className="text-gray-700 mb-4">
            Nous pouvons modifier cette politique de confidentialité à tout moment.
            La date de dernière mise à jour sera toujours indiquée en haut de cette page.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">10. Contact</h2>
          <p className="text-gray-700 mb-4">
            Pour toute question concernant cette politique de confidentialité :
          </p>
          <p className="text-gray-700 mb-4">
            Email : <a href="mailto:privacy@ravive.me" className="text-blue-600 hover:underline">privacy@ravive.me</a>
          </p>
        </div>
      </div>
    </div>
  );
}
