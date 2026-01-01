import React, { useState } from 'react';
import { searchLocalInspiration } from '../../services/geminiService';
import { GroundingChunk } from '../../types';
import { MapPin, Loader2, ExternalLink } from 'lucide-react';

const LocationAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{ text: string; chunks: GroundingChunk[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setResult(null);
    const response = await searchLocalInspiration(query);
    setResult({ text: response.text, chunks: response.groundingChunks });
    setLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-100 p-3 rounded-full">
          <MapPin className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Lokale Inspiration</h3>
      </div>

      <p className="text-gray-600 mb-6 text-sm">
        Finden Sie Parks, Gärten oder Baumschulen in der Nähe von Detmold für Ihre Inspiration.
      </p>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          placeholder="z.B. Baumschulen in Detmold"
        />
        <button
          type="submit"
          disabled={loading || !query}
          className="px-6 py-2 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition disabled:opacity-50 font-bold"
        >
          {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Suchen'}
        </button>
      </form>

      {result && (
        <div className="space-y-4">
          <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-2xl">
            {result.text}
          </div>
          
          {result.chunks.length > 0 && (
             <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 ml-2">Gefundene Orte:</h4>
                <ul className="space-y-2">
                   {result.chunks.map((chunk, idx) => {
                      if (chunk.maps) {
                         return (
                            <li key={idx} className="bg-white border border-gray-200 p-4 rounded-2xl hover:shadow-sm transition">
                               <a href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between">
                                  <div>
                                     <span className="font-medium text-green-700 block">{chunk.maps.title}</span>
                                     {chunk.maps.placeAnswerSources?.reviewSnippets?.[0] && (
                                         <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                            "{chunk.maps.placeAnswerSources.reviewSnippets[0].content}"
                                         </p>
                                     )}
                                  </div>
                                  <ExternalLink className="w-4 h-4 text-gray-400" />
                               </a>
                            </li>
                         )
                      }
                      return null;
                   })}
                </ul>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationAssistant;