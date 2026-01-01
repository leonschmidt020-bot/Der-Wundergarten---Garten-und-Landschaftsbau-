import React, { useState } from 'react';
import { generateDetailedGardenPlan } from '../../services/geminiService';
import { ClipboardList, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const GardenPlanner: React.FC = () => {
  const [requirements, setRequirements] = useState('');
  const [plan, setPlan] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirements) return;

    setLoading(true);
    setPlan('');
    const result = await generateDetailedGardenPlan(requirements);
    if (result.plan) {
      setPlan(result.plan);
    } else {
      alert(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-100 p-3 rounded-full">
          <ClipboardList className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Smarter Projekt-Planer</h3>
      </div>

      <p className="text-gray-600 mb-6 text-sm">
        Nutzen Sie unsere digitale Planungshilfe für eine erste detaillierte Konzeptskizze Ihres Projekts.
      </p>

      <form onSubmit={handlePlan} className="space-y-4 mb-6">
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2 ml-2">Beschreiben Sie Ihr Vorhaben</label>
           <textarea
             value={requirements}
             onChange={(e) => setRequirements(e.target.value)}
             className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
             placeholder="z.B. Vorgarten 50qm, pflegeleicht, viel Schatten, Budget mittel..."
             rows={4}
           />
        </div>
        <button
          type="submit"
          disabled={loading || !requirements}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white py-4 rounded-full hover:bg-blue-700 transition disabled:opacity-50 font-bold"
        >
          {loading ? (
             <>
                <Loader2 className="animate-spin w-5 h-5" />
                <span>Analysiere & Plane...</span>
             </>
          ) : 'Konzept erstellen'}
        </button>
      </form>

      {plan && (
        <div className="flex-grow overflow-y-auto max-h-[400px] bg-gray-50 p-6 rounded-2xl border border-gray-200 prose prose-sm prose-blue">
          <ReactMarkdown>{plan}</ReactMarkdown>
        </div>
      )}
    </div>
  );
};

export default GardenPlanner;