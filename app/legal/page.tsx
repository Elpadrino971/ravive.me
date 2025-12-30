import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LegalPage() {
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Mentions Légales</h1>
        <p className="text-gray-600 mb-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Informations légales</h2>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Éditeur du site</h3>
          <p className="text-gray-700 mb-4">
            <strong>Raison sociale :</strong> [Votre Nom/Société]<br />
            <strong>Forme juridique :</strong> [Auto-entrepreneur / SARL / SAS]<br />
            <strong>SIRET :</strong> [Numéro SIRET]<br />
            <strong>Adresse :</strong> [Votre adresse]<br />
            <strong>Email :</strong> <a href="mailto:contact@ravive.me" className="text-blue-600 hover:underline">contact@ravive.me</a>
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Directeur de la publication</h3>
          <p className="text-gray-700 mb-4">
            [Votre Nom]
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Hébergement</h3>
          <p className="text-gray-700 mb-4">
            <strong>Hébergeur :</strong> Vercel Inc.<br />
            <strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, USA<br />
            <strong>Site web :</strong> <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">vercel.com</a>
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Propriété intellectuelle</h2>
          <p className="text-gray-700 mb-4">
            L'ensemble du contenu de ce site (textes, images, logos, icônes, code source, etc.)
            est la propriété exclusive de Ravive.me, sauf mention contraire.
          </p>
          <p className="text-gray-700 mb-4">
            Toute reproduction, représentation, modification, publication ou adaptation de tout
            ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé,
            est interdite sans l'autorisation écrite préalable de Ravive.me.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Données personnelles</h2>
          <p className="text-gray-700 mb-4">
            Conformément au Règlement Général sur la Protection des Données (RGPD),
            vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition
            aux données personnelles vous concernant.
          </p>
          <p className="text-gray-700 mb-4">
            Pour plus d'informations, consultez notre{' '}
            <Link href="/privacy" className="text-blue-600 hover:underline">
              Politique de Confidentialité
            </Link>.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Cookies</h2>
          <p className="text-gray-700 mb-4">
            Le site utilise des cookies pour :
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Sauvegarder vos préférences</li>
            <li>Stocker votre licence</li>
            <li>Analyser le trafic (Google Analytics)</li>
          </ul>
          <p className="text-gray-700 mb-4">
            Vous pouvez désactiver les cookies dans les paramètres de votre navigateur.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Limitation de responsabilité</h2>
          <p className="text-gray-700 mb-4">
            Ravive.me s'efforce d'assurer l'exactitude et la mise à jour des informations
            diffusées sur ce site. Toutefois, nous ne pouvons garantir l'exactitude,
            la précision ou l'exhaustivité des informations mises à disposition.
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Traitement des documents :</strong> Le traitement des images est effectué
            localement dans votre navigateur. Nous ne sommes pas responsables de la perte
            ou de l'altération de vos documents. Conservez toujours vos originaux.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Liens externes</h2>
          <p className="text-gray-700 mb-4">
            Le site peut contenir des liens vers d'autres sites web. Ravive.me n'exerce
            aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Droit applicable</h2>
          <p className="text-gray-700 mb-4">
            Les présentes mentions légales sont régies par le droit français.
            En cas de litige, les tribunaux français seront seuls compétents.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">8. Médiateur de la consommation</h2>
          <p className="text-gray-700 mb-4">
            Conformément à l'article L.612-1 du Code de la consommation, nous proposons
            un dispositif de médiation de la consommation.
          </p>
          <p className="text-gray-700 mb-4">
            <strong>Médiateur :</strong> [Nom du médiateur]<br />
            <strong>Site web :</strong> [URL du médiateur]
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">9. Contact</h2>
          <p className="text-gray-700 mb-4">
            Pour toute question concernant ces mentions légales :
          </p>
          <p className="text-gray-700 mb-4">
            Email : <a href="mailto:legal@ravive.me" className="text-blue-600 hover:underline">legal@ravive.me</a>
          </p>
        </div>
      </div>
    </div>
  );
}
