'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Download, ArrowLeft, Settings, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { DocumentUpload } from '@/components/DocumentUpload';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { ImageProcessor, RestorationType } from '@/lib/image-processor';

export default function RestorePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [restoredImage, setRestoredImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [restorationType, setRestorationType] = useState<RestorationType>('auto');

  const handleFileSelect = async (file: File) => {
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
    setIsProcessing(true);
    setRestorationType(type);

    try {
      const processor = new ImageProcessor();
      const restoredBlob = await processor.restore(file, { type });

      // Create preview of restored image
      const restoredUrl = URL.createObjectURL(restoredBlob);
      setRestoredImage(restoredUrl);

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
            <div className="w-24" />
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
      </div>
    </div>
  );
}
