'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Download, ArrowLeft, Settings, Loader2, Lock, Crown } from 'lucide-react';
import Link from 'next/link';
import { DocumentUpload } from '@/components/DocumentUpload';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { ImageProcessor, RestorationType } from '@/lib/image-processor';
import { LicenseManager } from '@/lib/license-manager';

export default function RestorePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [restoredImage, setRestoredImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [restorationType, setRestorationType] = useState<RestorationType>('auto');
  const [licenseManager, setLicenseManager] = useState<LicenseManager | null>(null);
  const [remainingDocs, setRemainingDocs] = useState<number>(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    const manager = LicenseManager.getInstance();
    setLicenseManager(manager);
    setRemainingDocs(manager.getRemainingDocuments());
  }, []);

  const handleFileSelect = async (file: File) => {
    if (!licenseManager) return;

    // Check if user can process
    if (!licenseManager.canProcess()) {
      setShowUpgradeModal(true);
      return;
    }

    setSelectedFile(file);

    // Create preview of original
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Auto-process with default settings
    processImage(file, restorationType);
  };

  const processImage = async (file: File, type: RestorationType) => {
    if (!licenseManager) return;

    setIsProcessing(true);
    setRestorationType(type);

    try {
      const processor = new ImageProcessor();
      const addWatermark = licenseManager.shouldAddWatermark();
      const restoredBlob = await processor.restore(file, { type, addWatermark });

      // Create preview of restored image
      const restoredUrl = URL.createObjectURL(restoredBlob);
      setRestoredImage(restoredUrl);

      // Increment counter
      licenseManager.incrementProcessed();
      setRemainingDocs(licenseManager.getRemainingDocuments());

      processor.destroy();
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Erreur lors de la restauration de l\'image');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!restoredImage) return;

    const link = document.createElement('a');
    link.href = restoredImage;
    link.download = `restored-${selectedFile?.name || 'document.png'}`;
    link.click();
  };

  const handleReset = () => {
    setSelectedFile(null);
    setOriginalImage(null);
    setRestoredImage(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              <span>Retour</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Ravive.me</span>
            </div>
            <div className="flex items-center gap-2">
              {licenseManager?.getLicense().tier === 'free' && (
                <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  {remainingDocs} doc restant{remainingDocs !== 1 ? 's' : ''}
                </div>
              )}
              {licenseManager?.getLicense().tier === 'lifetime' && (
                <div className="flex items-center gap-1 text-sm text-yellow-700 bg-yellow-50 px-3 py-1 rounded-full">
                  <Crown className="w-4 h-4" />
                  Lifetime
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Restaurer un document
          </h1>
          <p className="text-xl text-gray-600">
            Téléchargez votre document et laissez la magie opérer
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Téléchargez</h2>
            <DocumentUpload onFileSelect={handleFileSelect} />
          </motion.div>

          {/* Preview/Result Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Résultat</h2>
            {isProcessing ? (
              <div className="bg-white rounded-2xl border-2 border-gray-200 p-12 flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-600">Restauration en cours...</p>
              </div>
            ) : originalImage && restoredImage ? (
              <div>
                <BeforeAfterSlider beforeImage={originalImage} afterImage={restoredImage} />
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={handleDownload}
                    className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Télécharger
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 rounded-full border-2 border-gray-300 hover:border-gray-400 transition-colors"
                  >
                    Nouveau
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border-2 border-dashed border-gray-300 p-12 flex flex-col items-center justify-center min-h-[400px]">
                <Sparkles className="w-16 h-16 text-gray-400 mb-4" />
                <p className="text-gray-500 text-center">
                  Votre document restauré apparaîtra ici
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Settings Section */}
        {selectedFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 border-2 border-gray-200"
          >
            <div className="flex items-center gap-2 mb-6">
              <Settings className="w-6 h-6 text-gray-700" />
              <h2 className="text-2xl font-semibold text-gray-900">3. Affinez (optionnel)</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-4">
              <button
                onClick={() => selectedFile && processImage(selectedFile, 'auto')}
                disabled={isProcessing}
                className={`p-4 rounded-xl border-2 transition-all ${
                  restorationType === 'auto'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className="text-2xl mb-2">✨</div>
                <h3 className="font-semibold text-gray-900 mb-1">Auto</h3>
                <p className="text-sm text-gray-600">Détection automatique</p>
              </button>
              <button
                onClick={() => selectedFile && processImage(selectedFile, 'document')}
                disabled={isProcessing}
                className={`p-4 rounded-xl border-2 transition-all ${
                  restorationType === 'document'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className="text-2xl mb-2">📄</div>
                <h3 className="font-semibold text-gray-900 mb-1">Document</h3>
                <p className="text-sm text-gray-600">Permis, actes...</p>
              </button>
              <button
                onClick={() => selectedFile && processImage(selectedFile, 'photo')}
                disabled={isProcessing}
                className={`p-4 rounded-xl border-2 transition-all ${
                  restorationType === 'photo'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className="text-2xl mb-2">📸</div>
                <h3 className="font-semibold text-gray-900 mb-1">Photo</h3>
                <p className="text-sm text-gray-600">Photos de famille</p>
              </button>
              <button
                onClick={() => selectedFile && processImage(selectedFile, 'sepia')}
                disabled={isProcessing}
                className={`p-4 rounded-xl border-2 transition-all ${
                  restorationType === 'sepia'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className="text-2xl mb-2">🎞️</div>
                <h3 className="font-semibold text-gray-900 mb-1">Sépia</h3>
                <p className="text-sm text-gray-600">Photos vintage</p>
              </button>
            </div>
          </motion.div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-2xl p-6"
        >
          <h3 className="font-semibold text-blue-900 mb-2">🔒 Vos données restent privées</h3>
          <p className="text-blue-800">
            Tout le traitement se fait localement dans votre navigateur. Vos documents ne sont jamais envoyés sur nos serveurs.
            Une fois téléchargés, ils sont automatiquement supprimés de votre navigateur.
          </p>
        </motion.div>

        {licenseManager?.shouldAddWatermark() && restoredImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6"
          >
            <h3 className="font-semibold text-yellow-900 mb-2">✨ Version gratuite</h3>
            <p className="text-yellow-800">
              Votre document contient un watermark léger. <Link href="/#pricing" className="underline font-semibold">Passez à la version Basic ou Lifetime</Link> pour des documents sans watermark.
            </p>
          </motion.div>
        )}
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Limite atteinte</h2>
              <p className="text-gray-600">
                Vous avez utilisé votre document gratuit. Passez à un plan payant pour continuer.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="border-2 border-gray-200 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-900">Basic</h3>
                  <span className="text-2xl font-bold text-gray-900">9,99€</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">10 documents sans watermark</p>
                <Link href="/#pricing">
                  <button className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Choisir Basic
                  </button>
                </Link>
              </div>

              <div className="border-2 border-yellow-400 bg-yellow-50 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-yellow-600" />
                    <h3 className="font-semibold text-gray-900">Lifetime</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-500 line-through">199€</span>
                    <span className="text-2xl font-bold text-gray-900 ml-2">99€</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">Documents illimités à vie</p>
                <Link href="/#pricing">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:opacity-90 transition-opacity">
                    Choisir Lifetime
                  </button>
                </Link>
              </div>
            </div>

            <button
              onClick={() => setShowUpgradeModal(false)}
              className="w-full text-gray-600 hover:text-gray-900 transition-colors"
            >
              Annuler
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
