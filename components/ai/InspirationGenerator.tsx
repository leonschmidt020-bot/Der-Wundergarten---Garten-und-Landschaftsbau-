import React, { useState } from 'react';
import { generateGardenImage } from '../../services/geminiService';
import { AspectRatio, ImageSize } from '../../types';
import { ImageIcon, Loader2 } from 'lucide-react';

const aspectRatioOptions = Object.entries(AspectRatio);
const imageSizeOptions = Object.entries(ImageSize);

const InspirationGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.LANDSCAPE_16_9);
  const [size, setSize] = useState<ImageSize>(ImageSize.SIZE_1K);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;

    setLoading(true);
    setImageUrl(null);
    const result = await generateGardenImage(prompt, aspectRatio, size);
    if (result.imageUrl) {
      setImageUrl(result.imageUrl);
    } else {
      alert(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-100 p-3 rounded-full">
          <ImageIcon className="w-6 h-6 text-purple-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Garten-Visualisierer</h3>
      </div>
      
      <p className="text-gray-600 mb-6 text-sm">
        Beschreiben Sie Ihren Traumgarten, und unsere KI visualisiert ihn für Sie. Ideal um Ideen für das Erstgespräch zu sammeln.
      </p>

      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 ml-2">Ihre Idee</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="z.B. Ein japanischer Garten mit Teich, Ahornbaum und Steinlaterne im Herbst..."
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 ml-2">Format</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full p-3 border border-gray-300 rounded-2xl bg-white"
            >
              {aspectRatioOptions.map(([key, value]) => (
                <option key={key} value={value}>{value}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 ml-2">Qualität</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value as ImageSize)}
              className="w-full p-3 border border-gray-300 rounded-2xl bg-white"
            >
              {imageSizeOptions.map(([key, value]) => (
                <option key={key} value={value}>{value}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !prompt}
          className="w-full flex justify-center items-center gap-2 bg-purple-600 text-white py-4 rounded-full hover:bg-purple-700 transition disabled:opacity-50 font-bold"
        >
          {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Visualisierung erstellen'}
        </button>
      </form>

      {imageUrl && (
        <div className="mt-8">
          <h4 className="font-medium text-gray-900 mb-4 ml-2">Ihr Entwurf:</h4>
          <img src={imageUrl} alt="Generierter Garten" className="w-full rounded-2xl shadow-md" />
        </div>
      )}
    </div>
  );
};

export default InspirationGenerator;