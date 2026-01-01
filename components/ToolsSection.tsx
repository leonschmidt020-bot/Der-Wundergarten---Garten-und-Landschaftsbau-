import React from 'react';
import InspirationGenerator from './ai/InspirationGenerator';
import GardenPlanner from './ai/GardenPlanner';
import LocationAssistant from './ai/LocationAssistant';

const ToolsSection: React.FC = () => {
  return (
    <section id="tools" className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Digitale Planung</span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl font-heading">
            Gestalten Sie Ihren Traumgarten
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Nutzen Sie unsere modernen Planungstools, um erste Ideen zu visualisieren, Konzepte zu erstellen oder lokale Inspirationen zu finden – völlig kostenlos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <InspirationGenerator />
            </div>
            <div className="lg:col-span-1">
                <GardenPlanner />
            </div>
            <div className="lg:col-span-1">
                <LocationAssistant />
            </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;