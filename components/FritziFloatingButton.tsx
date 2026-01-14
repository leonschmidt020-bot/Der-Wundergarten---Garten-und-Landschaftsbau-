import React from 'react';
import { MessageCircle, X } from 'lucide-react';
import { FritziChat } from './FritziChat';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
}

export const FritziFloatingButton: React.FC<Props> = ({ isOpen, setIsOpen }) => {
    // If user clicks and we need to auth via AI Studio
    const handleClick = async () => {
        if (!isOpen) {
             if (window.aistudio && window.aistudio.hasSelectedApiKey) {
                const hasKey = await window.aistudio.hasSelectedApiKey();
                if (!hasKey && window.aistudio.openSelectKey) {
                    await window.aistudio.openSelectKey();
                }
             }
        }
        setIsOpen(!isOpen);
    };

    return (
        <>
            <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="fixed bottom-24 right-6 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden border border-gold-100 flex flex-col"
                >
                    <div className="bg-gold-50 p-4 flex justify-between items-center border-b border-gold-100">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm">🤖</div>
                            <div>
                                <h3 className="font-bold text-dark-900">Fritzi</h3>
                                <p className="text-xs text-gold-600">Dein Imbiss-Buddy</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                            <X size={20} className="text-gray-500" />
                        </button>
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <FritziChat compact={true} />
                    </div>
                </motion.div>
            )}
            </AnimatePresence>

            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClick}
                className="fixed bottom-6 right-6 w-14 h-14 bg-white border-2 border-gold-100 rounded-full shadow-lg text-gold-600 z-50 hover:shadow-xl hover:border-gold-300 transition-colors flex items-center justify-center"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
            </motion.button>
        </>
    );
}