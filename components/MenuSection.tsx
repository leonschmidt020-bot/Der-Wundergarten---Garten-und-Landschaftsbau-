import React from 'react';
import { MENU_ITEMS } from '../constants';
import { motion } from 'framer-motion';
import { Star, Flame, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface MenuSectionProps {
    onNavigate: (page: Page) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onNavigate }) => {
    // Filter for popular items
    const popularItems = MENU_ITEMS.filter(item => item.popular).slice(0, 3);

    return (
        <section className="py-16 md:py-24 relative z-10 bg-white/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-12">
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-sunflower px-4 py-2 rounded-xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] mb-6 transform -rotate-2"
                    >
                        <Star size={18} className="text-dark-900 fill-white" />
                        <span className="font-marker uppercase text-dark-900 text-lg">Unsere Lieblinge</span>
                    </motion.div>

                    <h2 className="font-marker text-comic-stroke text-5xl md:text-7xl text-sunflower mb-6">
                        Beliebt & <span className="text-dark-900">Lecker</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-dark-900 font-body text-lg md:text-xl font-medium">
                        Diese Gerichte kommen bei unseren Gästen besonders gut an. <br/>
                        Frisch zubereitet und mit Liebe serviert.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {popularItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                            className="bg-white rounded-[2rem] border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a] overflow-hidden flex flex-col h-full group hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className="h-48 overflow-hidden relative border-b-2 border-dark-900">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-sunflower text-dark-900 font-marker px-3 py-1 rounded-lg border-2 border-dark-900 text-sm shadow-sm">
                                    {item.price}
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="font-marker text-2xl uppercase text-dark-900 mb-2">{item.name}</h3>
                                <p className="text-dark-800 font-medium mb-4 flex-grow">{item.description}</p>
                                <button
                                    onClick={() => onNavigate('menu')}
                                    className="mt-auto w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-sunflower text-dark-900 font-marker uppercase py-3 rounded-xl border-2 border-dark-900 transition-colors"
                                >
                                    <span>Zur Karte</span>
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button
                        onClick={() => onNavigate('menu')}
                        className="inline-flex items-center gap-3 bg-dark-900 text-sunflower px-8 py-4 rounded-xl font-marker uppercase text-xl border-2 border-dark-900 shadow-[4px_4px_0px_#FFC800] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                    >
                        <Flame size={24} className="fill-sunflower" />
                        Ganze Speisekarte ansehen
                    </button>
                </div>
            </div>
        </section>
    );
};
