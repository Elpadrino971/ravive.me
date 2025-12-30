import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Conditions Générales d'Utilisation</h1>
        <p className="text-gray-600 mb-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Acceptation des conditions</h2>
          <p className="text-gray-700 mb-4">
            En accédant et en utilisant Ravive.me, vous acceptez d'être lié par ces conditions générales d'utilisation.
            Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Description du service</h2>
          <p className="text-gray-700 mb-4">
            Ravive.me est un service de restauration de documents anciens qui fonctionne directement dans votre navigateur.
            Le service permet de :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Améliorer la qualité d'images de documents</li>
            <li>Restaurer les couleurs</li>
            <li>Supprimer le bruit et améliorer la netteté</li>
            <li>Télécharger les documents restaurés</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Offres et tarifs</h2>
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.1 Version gratuite</h3>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>1 document gratuit</li>
            <li>Watermark "Ravive.me" sur le document restauré</li>
            <li>Toutes les fonctionnalités de restauration</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.2 Plan Basic</h3>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Prix : 9,99€ (paiement unique)</li>
            <li>10 documents sans watermark</li>
            <li>Export haute qualité</li>
            <li>Support par email</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3.3 Plan Lifetime</h3>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Prix : 99€ (paiement unique)</li>
            <li>Documents illimités</li>
            <li>Sans watermark</li>
            <li>Mises à jour gratuites à vie</li>
            <li>Support prioritaire</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Paiement et remboursement</h2>
          <p className="text-gray-700 mb-4">
            Les paiements sont traités de manière sécurisée par Stripe. Tous les prix sont en euros (€) TTC.
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Politique de remboursement :</strong> Conformément au droit de rétractation,
            vous disposez de 14 jours pour demander un remboursement, sauf si vous avez commencé à utiliser le service.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Licence d'utilisation</h2>
          <p className="text-gray-700 mb-4">
            Nous vous accordons une licence personnelle, non exclusive, non transférable pour utiliser Ravive.me
            conformément à ces conditions.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Propriété intellectuelle</h2>
          <p className="text-gray-700 mb-4">
            <strong>Vos documents :</strong> Vous conservez tous les droits sur vos documents originaux et restaurés.
            Nous ne revendiquons aucun droit sur vos contenus.
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Notre service :</strong> Le code, le design, et tous les éléments de Ravive.me sont protégés
            par les lois sur la propriété intellectuelle.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Utilisation acceptable</h2>
          <p className="text-gray-700 mb-4">
            Vous vous engagez à ne pas :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Utiliser le service à des fins illégales</li>
            <li>Tenter de contourner les limitations (free tier, watermark, etc.)</li>
            <li>Reverse-engineer ou copier le service</li>
            <li>Revendre ou redistribuer le service</li>
            <li>Utiliser le service pour traiter des documents illégaux ou contrefaits</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Garanties et limitations</h2>
          <p className="text-gray-700 mb-4">
            Le service est fourni "tel quel" sans garantie d'aucune sorte. Nous ne garantissons pas :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Que le service sera exempt d'erreurs ou ininterrompu</li>
            <li>Que les résultats de restauration répondront à vos attentes</li>
            <li>Que tous les documents seront restaurables</li>
          </ul>
          <p className="text-gray-700 mb-4">
            Nous vous recommandons de toujours conserver vos documents originaux.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">9. Limitation de responsabilité</h2>
          <p className="text-gray-700 mb-4">
            Dans toute la mesure permise par la loi, Ravive.me ne sera pas responsable des dommages
            directs, indirects, accessoires ou consécutifs résultant de l'utilisation ou de l'impossibilité
            d'utiliser le service.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">10. Confidentialité et sécurité</h2>
          <p className="text-gray-700 mb-4">
            <strong>Traitement local :</strong> Tous les traitements d'images sont effectués localement
            dans votre navigateur. Vos documents ne sont jamais envoyés sur nos serveurs.
          </p>
          <p className="text-gray-700 mb-4">
            Pour plus de détails, consultez notre{' '}
            <Link href="/privacy" className="text-blue-600 hover:underline">
              Politique de Confidentialité
            </Link>.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">11. Modifications du service</h2>
          <p className="text-gray-700 mb-4">
            Nous nous réservons le droit de modifier, suspendre ou interrompre tout ou partie du service
            à tout moment, avec ou sans préavis.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">12. Modifications des CGU</h2>
          <p className="text-gray-700 mb-4">
            Nous pouvons modifier ces conditions à tout moment. Les modifications prendront effet
            dès leur publication sur cette page. Votre utilisation continue du service constitue
            votre acceptation des nouvelles conditions.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">13. Droit applicable</h2>
          <p className="text-gray-700 mb-4">
            Ces conditions sont régies par le droit français. Tout litige sera soumis
            aux tribunaux compétents de France.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">14. Contact</h2>
          <p className="text-gray-700 mb-4">
            Pour toute question concernant ces conditions :
          </p>
          <p className="text-gray-700 mb-4">
            Email : <a href="mailto:support@ravive.me" className="text-blue-600 hover:underline">support@ravive.me</a>
          </p>
        </div>
      </div>
    </div>
  );
}
