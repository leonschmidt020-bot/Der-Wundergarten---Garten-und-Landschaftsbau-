import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Play, RotateCcw, Crown } from 'lucide-react';

// --- SHARED TYPES ---
type ViewState = 'menu' | 'grill-game' | 'limo-game';

// --- GRILL GAME TYPES ---
type GrillItemState = 'empty' | 'raw' | 'cooking' | 'perfect' | 'burnt';
type FoodType = 'sausage' | 'steak' | 'patty';

interface GrillItem {
    id: number;
    type: FoodType;
    state: GrillItemState;
    progress: number; // 0 to 100
    slotIndex: number;
}

// --- LIMO GAME TYPES ---
type LimoState = 'idle' | 'pouring' | 'result' | 'finished';

interface HighScore {
    name: string;
    score: number;
    isCurrent?: boolean;
}

// --- CONSTANTS ---
const DEFAULT_HIGHSCORES: HighScore[] = [
    { name: 'Grill-Profi', score: 350 },
    { name: 'Durst-Löscher', score: 290 },
    { name: 'Meister-Koch', score: 220 },
    { name: 'Curry-Chiller', score: 150 },
    { name: 'Gast 0815', score: 80 },
];

export const MiniGame: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [viewState, setViewState] = useState<ViewState>('menu');

    // --- SHARED STATE ---
    const [highscores, setHighscores] = useState<HighScore[]>(DEFAULT_HIGHSCORES);
    const [score, setScore] = useState(0);
    const [gameResultTitle, setGameResultTitle] = useState("");
    const [gameResultMsg, setGameResultMsg] = useState("");

    // --- GRILL GAME STATE ---
    const [grillTimeLeft, setGrillTimeLeft] = useState(45);
    const [grillSlots, setGrillSlots] = useState<(GrillItem | null)[]>([null, null, null, null]);
    const [grillGameActive, setGrillGameActive] = useState(false);

    // --- LIMO GAME STATE ---
    const [limoRound, setLimoRound] = useState(1);
    const [targetLevel, setTargetLevel] = useState(70);
    const [limoStatus, setLimoStatus] = useState<LimoState>('idle');
    const [roundFeedback, setRoundFeedback] = useState("");

    // --- REFS ---
    const scoreRef = useRef(0);
    const lastSecondsRef = useRef(45);

    // Physics State Ref (To avoid React State mutation issues in loop)
    const grillPhysicsRef = useRef<(GrillItem | null)[]>([null, null, null, null]);

    // Limo Game Refs
    const liquidRef = useRef<HTMLDivElement>(null);
    const fillSpeedRef = useRef(0.8);
    const currentFillRef = useRef(0);
    const pouringRef = useRef(false);

    // Load Highscores safely
    useEffect(() => {
        try {
            const saved = localStorage.getItem('plantis_highscores');
            if (saved) {
                setHighscores(JSON.parse(saved));
            }
        } catch (e) {
            console.error("Failed to load highscores", e);
        }
    }, []);

    // --- NAVIGATION LOGIC ---
    const openMenu = () => {
        setIsOpen(true);
        setViewState('menu');
        setScore(0);
    };

    const closeAll = () => {
        setIsOpen(false);
        setGrillGameActive(false);
        setLimoStatus('idle');
    };

    const backToMenu = () => {
        setGrillGameActive(false);
        setLimoStatus('idle');
        setViewState('menu');
    }

    // ==========================================
    // GAME 1: GRILL-MEISTER (useEffect Loop)
    // ==========================================

    const startGrillGame = () => {
        setViewState('grill-game');
        setScore(0);
        scoreRef.current = 0;
        setGrillTimeLeft(45);
        lastSecondsRef.current = 45;

        // Reset Physics with Fresh Arrays to avoid reference issues
        const initialPhysics: (GrillItem | null)[] = [null, null, null, null];
        grillPhysicsRef.current = initialPhysics;

        // Set State with a COPY
        setGrillSlots([...initialPhysics]);

        // Enable Loop
        setGrillGameActive(true);
    };

    // The Grill Loop Effect
    useEffect(() => {
        if (!grillGameActive || viewState !== 'grill-game') return;

        let animationFrameId: number;
        let lastTime = performance.now();
        let lastSpawn = performance.now();
        const SPAWN_RATE = 1500;
        const GAME_DURATION = 45;
        const startTime = Date.now();

        const loop = (now: number) => {
            const dt = now - lastTime;
            lastTime = now;
            // Cap dt to prevent jumps on lag
            const timeScale = Math.min(dt / 16.66, 4);

            // Timer Logic
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const remaining = Math.max(0, GAME_DURATION - elapsed);

            if (remaining !== lastSecondsRef.current) {
                setGrillTimeLeft(remaining);
                lastSecondsRef.current = remaining;
            }

            if (remaining <= 0) {
                // Game Over
                setGrillGameActive(false);
                finishGrillGame();
                return;
            }

            // Physics Logic
            const currentSlots = grillPhysicsRef.current;
            let visualUpdateNeeded = false;

            // 1. Cook Items
            for(let i=0; i<4; i++) {
                const item = currentSlots[i];
                if(item) {
                    let cookSpeed = 0.4;
                    if (item.type === 'steak') cookSpeed = 0.3;
                    if (item.type === 'patty') cookSpeed = 0.5;

                    item.progress += cookSpeed * timeScale;

                    let newState: GrillItemState = item.state;
                    if (item.progress >= 100) newState = 'burnt';
                    else if (item.progress >= 75) newState = 'perfect';
                    else if (item.progress >= 40) newState = 'cooking';
                    else newState = 'raw';

                    if (newState !== item.state) {
                        item.state = newState;
                        visualUpdateNeeded = true;
                    }
                }
            }

            // 2. Spawn Items
            if (now - lastSpawn > SPAWN_RATE) {
                const emptyIndices = currentSlots.map((s, i) => s === null ? i : -1).filter(i => i !== -1);
                if (emptyIndices.length > 0) {
                    const randomSlot = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
                    const randomType: FoodType = Math.random() > 0.6 ? 'steak' : (Math.random() > 0.3 ? 'patty' : 'sausage');

                    currentSlots[randomSlot] = {
                        id: Math.random(),
                        type: randomType,
                        state: 'raw',
                        progress: 0,
                        slotIndex: randomSlot
                    };
                    visualUpdateNeeded = true;
                    lastSpawn = now;
                }
            }

            if (visualUpdateNeeded) {
                setGrillSlots([...currentSlots]);
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        animationFrameId = requestAnimationFrame(loop);

        return () => cancelAnimationFrame(animationFrameId);
    }, [grillGameActive, viewState]);

    const handleGrillTap = (index: number) => {
        if (!grillGameActive) return;

        const item = grillPhysicsRef.current[index];
        if (!item) return;

        let points = 0;
        if (item.state === 'perfect') points = 25;
        else if (item.state === 'cooking') points = 5;
        else if (item.state === 'burnt') points = -10;
        else points = -5; // Raw

        scoreRef.current = Math.max(0, scoreRef.current + points);
        setScore(scoreRef.current);

        // Remove item
        grillPhysicsRef.current[index] = null;
        setGrillSlots([...grillPhysicsRef.current]);
    };

    const finishGrillGame = () => {
        setGrillGameActive(false); // Stop loop
        saveHighscore(scoreRef.current);
        setGameResultTitle(`${scoreRef.current} Punkte!`);
        setGameResultMsg("Der Grill ist heiß!");
    };


    // ==========================================
    // GAME 2: LIMO PROFI
    // ==========================================

    const startLimoGame = () => {
        setViewState('limo-game');
        setScore(0);
        scoreRef.current = 0;
        setLimoRound(1);
        resetLimoRound(1);
    };

    const resetLimoRound = (round: number) => {
        setLimoStatus('idle');
        pouringRef.current = false;
        currentFillRef.current = 0;
        if(liquidRef.current) liquidRef.current.style.height = '0%';
        setRoundFeedback("");

        if (round === 1) {
            setTargetLevel(70);
            fillSpeedRef.current = 0.8;
        } else if (round === 2) {
            setTargetLevel(50);
            fillSpeedRef.current = 1.2;
        } else {
            setTargetLevel(85);
            fillSpeedRef.current = 1.8;
        }
    };

    // The Limo Loop Effect
    useEffect(() => {
        if (viewState !== 'limo-game') return;

        let animationFrameId: number;

        const loop = () => {
            if (pouringRef.current && limoStatus === 'pouring') {
                currentFillRef.current += fillSpeedRef.current;

                // Visual Update (Direct DOM)
                if (liquidRef.current) {
                    liquidRef.current.style.height = `${currentFillRef.current}%`;
                }

                // Check overflow
                if (currentFillRef.current >= 105) {
                    stopPouringAction();
                }
            }
            animationFrameId = requestAnimationFrame(loop);
        };

        animationFrameId = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(animationFrameId);
    }, [viewState, limoStatus]); // Re-bind if status changes to pouring

    const startPouring = (e?: React.SyntheticEvent) => {
        if (e && e.cancelable) e.preventDefault();
        if (limoStatus !== 'idle') return;

        setLimoStatus('pouring');
        pouringRef.current = true;
    };

    const stopPouring = (e?: React.SyntheticEvent) => {
        if (e && e.cancelable) e.preventDefault();
        if (limoStatus !== 'pouring') return;
        stopPouringAction();
    };

    const stopPouringAction = () => {
        pouringRef.current = false;
        setLimoStatus('result'); // This will stop the fill logic in the effect

        const fill = currentFillRef.current;
        const target = targetLevel;
        const diff = Math.abs(fill - target);

        let roundScore = 0;
        let feedback = "";

        if (fill > 100) {
            feedback = "Übergelaufen! 🌊";
            roundScore = 0;
        } else if (diff < 3) {
            feedback = "PERFEKT! 🎯";
            roundScore = 100;
        } else if (diff < 10) {
            feedback = "Gut gemacht! 👍";
            roundScore = 50;
        } else if (fill < target) {
            feedback = "Zu wenig! 💧";
            roundScore = 10;
        } else {
             feedback = "Zu viel! 🥤";
             roundScore = 10;
        }

        const newTotal = score + roundScore;
        setScore(newTotal);
        setRoundFeedback(feedback);

        setTimeout(() => {
            if (limoRound < 3) {
                setLimoRound(prev => prev + 1);
                resetLimoRound(limoRound + 1);
            } else {
                finishLimoGame(newTotal);
            }
        }, 2000);
    };

    const finishLimoGame = (finalScore: number) => {
        setLimoStatus('finished');
        setScore(finalScore);
        saveHighscore(finalScore);

        setGameResultTitle(`${finalScore} Punkte`);
        if (finalScore >= 250) setGameResultMsg("Zapf-Legende! 🍺");
        else if (finalScore >= 150) setGameResultMsg("Solide Leistung!");
        else setGameResultMsg("Da ging noch was daneben...");
    };

    const saveHighscore = (finalScore: number) => {
        setHighscores(prev => {
            const cleanList = prev.map(p => ({ ...p, isCurrent: false }));
            const newEntry: HighScore = { name: 'Du', score: finalScore, isCurrent: true };
            const combined = [...cleanList, newEntry];
            const sorted = combined.sort((a, b) => b.score - a.score).slice(0, 5);
            localStorage.setItem('plantis_highscores', JSON.stringify(sorted));
            return sorted;
        });
    };

    // --- RENDER ---
    return (
        <div className="w-full mt-8 mb-12 game-container relative">
            {/* 1. ENTRY BANNER */}
            <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openMenu}
                className="cursor-pointer bg-gradient-to-r from-sunflower to-gold-400 rounded-xl p-1 shadow-[4px_4px_0px_#1a1a1a] border-2 border-dark-900 mx-auto max-w-md transform rotate-1 hover:rotate-0 transition-all z-10 relative"
            >
                <div className="bg-white/20 backdrop-blur-sm border-2 border-dark-900/10 rounded-lg p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="text-4xl">🕹️</div>
                        <div className="text-left">
                            <div className="font-marker text-dark-900 text-xl leading-none mb-1">Kurz warten?</div>
                            <div className="font-bold text-xs text-dark-900/70 uppercase tracking-widest">Spiel ein Mini-Game 😄</div>
                        </div>
                    </div>
                    <div className="bg-dark-900 text-sunflower rounded-full p-2">
                        <Play size={20} fill="currentColor" />
                    </div>
                </div>
            </motion.div>

            {/* 2. OVERLAY (Portal to Body) */}
            {createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <div
                            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-md overscroll-none"
                            onClick={(e) => { e.stopPropagation(); }}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                // FIXED: Set explicit height to prevent collapse of absolute children
                                className="bg-white w-full max-w-md h-[600px] max-h-[85vh] flex flex-col rounded-[2rem] overflow-hidden border-4 border-dark-900 shadow-2xl relative"
                                onClick={(e) => e.stopPropagation()}
                            >

                                {/* HEADER */}
                                <div className="bg-sunflower p-3 md:p-4 flex justify-between items-center border-b-2 border-dark-900 z-10 shrink-0">
                                    <div className="font-marker text-lg md:text-xl text-dark-900 uppercase">
                                        {viewState === 'menu' ? 'Spiele' :
                                         viewState === 'grill-game' ? 'Grill-Meister' : 'Limo-Profi'}
                                    </div>
                                    <button onClick={closeAll} className="bg-white p-2 rounded-full border-2 border-dark-900 hover:bg-gray-100">
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* CONTENT */}
                                <div className="flex-1 relative bg-blue-50 overflow-hidden flex flex-col min-h-0">

                                    {/* A. MENU VIEW */}
                                    {viewState === 'menu' && (
                                        <div className="absolute inset-0 p-6 flex flex-col gap-4 overflow-y-auto">
                                            <h2 className="text-center font-marker text-2xl mb-2 text-dark-900">Wähle dein Spiel:</h2>

                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={startGrillGame}
                                                className="w-full bg-white p-4 rounded-xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] flex items-center gap-4 text-left group hover:bg-gold-50 transition-colors"
                                            >
                                                <div className="w-14 h-14 md:w-16 md:h-16 bg-red-100 rounded-lg flex items-center justify-center text-3xl md:text-4xl border-2 border-dark-900 group-hover:rotate-6 transition-transform">
                                                    🥩
                                                </div>
                                                <div>
                                                    <div className="font-marker text-lg md:text-xl text-dark-900">Grill-Meister</div>
                                                    <div className="text-xs md:text-sm text-gray-500 font-bold">Nicht anbrennen lassen!</div>
                                                </div>
                                            </motion.button>

                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={startLimoGame}
                                                className="w-full bg-white p-4 rounded-xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] flex items-center gap-4 text-left group hover:bg-gold-50 transition-colors"
                                            >
                                                <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 rounded-lg flex items-center justify-center text-3xl md:text-4xl border-2 border-dark-900 group-hover:-rotate-6 transition-transform">
                                                    🥤
                                                </div>
                                                <div>
                                                    <div className="font-marker text-lg md:text-xl text-dark-900">Limo-Profi</div>
                                                    <div className="text-xs md:text-sm text-gray-500 font-bold">Zapfe das Glas voll!</div>
                                                </div>
                                            </motion.button>

                                            <div className="mt-auto bg-gray-100 p-4 rounded-xl border border-gray-200">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Trophy size={16} className="text-gold-500" />
                                                    <span className="font-bold text-sm uppercase text-gray-600">Top 3</span>
                                                </div>
                                                {highscores.slice(0,3).map((h, i) => (
                                                    <div key={i} className="flex justify-between text-xs py-1 border-b border-gray-200 last:border-0 text-gray-700">
                                                        <span>{i+1}. {h.name}</span>
                                                        <span className="font-bold">{h.score}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}


                                    {/* B. GRILL GAME VIEW */}
                                    {viewState === 'grill-game' && (
                                        <div className="absolute inset-0 bg-stone-900 flex flex-col select-none touch-none">

                                            {/* HUD */}
                                            <div className="w-full px-6 py-2 md:py-4 flex justify-between z-30 bg-stone-800 border-b-2 border-stone-700 shrink-0">
                                                <div className="font-marker text-3xl md:text-4xl text-sunflower drop-shadow-md">{score}</div>
                                                <div className={`font-marker flex items-baseline gap-1 ${grillTimeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                                    <span className="text-3xl md:text-4xl">{grillTimeLeft}</span>
                                                    <span className="text-lg md:text-xl opacity-80 font-sans font-bold">Sek</span>
                                                </div>
                                            </div>

                                            {/* GRILL AREA */}
                                            <div className="flex-1 relative flex items-center justify-center p-4 md:p-6 overflow-hidden">
                                                <div className="absolute inset-0 opacity-20"
                                                     style={{
                                                        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 40px, #000 40px, #000 45px), repeating-linear-gradient(0deg, transparent, transparent 40px, #000 40px, #000 42px)',
                                                        backgroundSize: '100% 100%'
                                                     }}>
                                                </div>
                                                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/50 to-transparent animate-pulse"></div>

                                                <div className="grid grid-cols-2 gap-3 md:gap-4 w-full max-w-[280px] md:max-w-sm relative z-10 aspect-square">
                                                    {grillSlots.map((item, index) => (
                                                        <div
                                                            key={index}
                                                            onPointerDown={(e) => { e.preventDefault(); handleGrillTap(index); }}
                                                            className="w-full h-full rounded-full border-4 border-white/10 bg-black/20 relative flex items-center justify-center cursor-pointer active:scale-95 transition-transform touch-manipulation"
                                                        >
                                                            {item ? (
                                                                <div
                                                                    className={`w-[80%] h-[80%] rounded-2xl flex items-center justify-center text-4xl md:text-5xl shadow-lg border-2 border-black/20 transition-colors duration-300 pointer-events-none ${
                                                                        item.state === 'raw' ? 'bg-rose-300' :
                                                                        item.state === 'cooking' ? 'bg-orange-300' :
                                                                        item.state === 'perfect' ? 'bg-amber-500 scale-105 shadow-gold-500/50 shadow-xl' :
                                                                        'bg-gray-800 animate-pulse' // burnt
                                                                    }`}
                                                                >
                                                                    {item.type === 'sausage' ? '🌭' : item.type === 'steak' ? '🥩' : '🍔'}

                                                                    {item.state === 'perfect' && (
                                                                         <div className="absolute -inset-4 border-4 border-sunflower rounded-full animate-ping opacity-50 pointer-events-none"></div>
                                                                    )}
                                                                    {item.state === 'burnt' && (
                                                                         <div className="absolute -top-4 text-2xl animate-bounce pointer-events-none">🔥</div>
                                                                    )}
                                                                </div>
                                                            ) : (
                                                                <div className="text-white/10 text-4xl select-none pointer-events-none">+</div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="bg-stone-800 p-2 text-center text-stone-500 text-xs font-bold uppercase tracking-widest shrink-0">
                                                Tippe wenn es Goldbraun ist!
                                            </div>
                                        </div>
                                    )}


                                    {/* C. LIMO GAME VIEW */}
                                    {viewState === 'limo-game' && (
                                        <div className="absolute inset-0 flex flex-col items-center bg-green-50 relative overflow-hidden select-none touch-none">

                                            <div className="w-full bg-white p-3 border-b-2 border-gray-200 flex justify-between items-center px-6 z-10 shadow-sm shrink-0">
                                                <div className="flex flex-col items-start">
                                                    <span className="text-xs text-gray-500 font-bold uppercase">Punkte</span>
                                                    <span className="font-marker text-2xl text-dark-900">{score}</span>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className="text-xs text-gray-500 font-bold uppercase">Runde</span>
                                                    <span className="font-marker text-xl text-dark-900">{limoRound} / 3</span>
                                                </div>
                                            </div>

                                            <div className="flex-1 flex flex-col items-center justify-center w-full relative min-h-0">

                                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 md:w-16 h-16 md:h-20 bg-gray-800 rounded-b-lg border-2 border-dark-900 z-20 shadow-lg"></div>

                                                <AnimatePresence>
                                                    {limoStatus === 'pouring' && (
                                                        <motion.div
                                                            initial={{ height: 0 }}
                                                            animate={{ height: '350px' }}
                                                            exit={{ height: 0, transition: { duration: 0.1 } }}
                                                            className="absolute top-16 md:top-20 left-1/2 -translate-x-1/2 w-3 md:w-4 bg-yellow-400 opacity-80 z-10"
                                                        ></motion.div>
                                                    )}
                                                </AnimatePresence>

                                                {/* ADJUSTED MARGINS FOR LAPTOP CENTERING */}
                                                <div className="relative w-24 md:w-32 h-48 md:h-64 border-4 border-dark-900 border-t-0 rounded-b-xl bg-white/50 backdrop-blur-sm overflow-hidden mt-20 md:mt-24 shadow-xl z-20">
                                                    <div
                                                        className="absolute w-full h-1 bg-green-500 z-30"
                                                        style={{ bottom: `${targetLevel}%` }}
                                                    >
                                                        <div className="absolute right-0 top-1/2 -translate-x-1/2 translate-x-full text-xs font-bold bg-green-500 text-white px-1 rounded-r">ZIEL</div>
                                                    </div>

                                                    <div
                                                        ref={liquidRef}
                                                        className="absolute bottom-0 left-0 w-full bg-yellow-400 will-change-transform"
                                                        style={{ height: '0%' }}
                                                    >
                                                        <div className="absolute inset-0 w-full h-full opacity-50" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 2px, transparent 3px)', backgroundSize: '10px 10px' }}></div>
                                                        <div className="absolute top-0 left-0 w-full h-2 bg-white/40 animate-pulse"></div>
                                                    </div>
                                                </div>

                                                <AnimatePresence>
                                                    {roundFeedback && (
                                                        <motion.div
                                                            initial={{ opacity: 0, scale: 0.5, y: 20 }}
                                                            animate={{ opacity: 1, scale: 1.2, y: 0 }}
                                                            exit={{ opacity: 0 }}
                                                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 font-marker text-lg md:text-xl text-dark-900 bg-white px-4 md:px-6 py-3 md:py-4 rounded-xl border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a] whitespace-nowrap"
                                                        >
                                                            {roundFeedback}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            <div className="w-full bg-white p-4 md:p-6 pb-6 md:pb-8 rounded-t-[2.5rem] border-t-2 border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20 shrink-0">
                                                <button
                                                    onPointerDown={startPouring}
                                                    onPointerUp={stopPouring}
                                                    onPointerLeave={stopPouring}
                                                    onContextMenu={(e) => e.preventDefault()}
                                                    disabled={limoStatus === 'result'}
                                                    className={`w-full font-marker text-xl md:text-2xl py-6 md:py-8 rounded-2xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] transition-all flex items-center justify-center gap-3 select-none active:translate-y-1 active:shadow-none touch-none ${
                                                        limoStatus === 'pouring' ? 'bg-yellow-400' : 'bg-green-400 hover:bg-green-300'
                                                    }`}
                                                >
                                                    {limoStatus === 'pouring' ? 'LÄUFT...' : 'GEDRÜCKT HALTEN!'}
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* RESULT SCREEN */}
                                    {(!grillGameActive && viewState === 'grill-game' && grillTimeLeft === 0) || (viewState === 'limo-game' && limoStatus === 'finished') ? (
                                        <div className="absolute inset-0 flex flex-col items-center p-6 bg-white/95 z-50 overflow-y-auto">
                                            <Trophy size={48} className="text-gold-500 mb-2 drop-shadow-md mt-8" />
                                            <h2 className="font-marker text-3xl mb-1 text-dark-900">{gameResultTitle}</h2>
                                            <p className="text-gray-500 font-bold mb-6 text-sm">{gameResultMsg}</p>

                                            <div className="w-full bg-gray-50 rounded-xl border-2 border-dark-900 p-4 mb-6 shadow-[2px_2px_0px_#1a1a1a]">
                                                <h3 className="font-marker text-xl text-center mb-4 text-dark-900 flex items-center justify-center gap-2">
                                                    <Crown size={20} className="fill-sunflower text-dark-900" />
                                                    Highscores
                                                </h3>
                                                <div className="space-y-2">
                                                    {highscores.map((entry, index) => (
                                                        <div
                                                            key={index}
                                                            className={`flex justify-between items-center p-3 rounded-lg border-b border-gray-200 last:border-0 ${entry.isCurrent ? 'bg-sunflower/20 font-bold border-l-4 border-l-sunflower' : ''}`}
                                                        >
                                                            <div className="flex items-center gap-3 w-full">
                                                                <span className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full text-sm font-bold border border-dark-900/10 ${index === 0 ? 'bg-gold-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                                                    {index + 1}
                                                                </span>
                                                                <span className="text-dark-900 truncate flex-grow text-left">{entry.name}</span>
                                                            </div>
                                                            <span className="font-marker text-xl flex-shrink-0 ml-2 text-dark-900">{entry.score}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex gap-3 w-full mt-auto mb-4">
                                                <button
                                                    onClick={backToMenu}
                                                    className="flex-1 bg-white text-dark-900 font-bold px-4 py-3 rounded-xl border-2 border-dark-900 hover:bg-gray-100"
                                                >
                                                    Menü
                                                </button>
                                                <button
                                                    onClick={viewState === 'grill-game' ? startGrillGame : startLimoGame}
                                                    className="flex-1 bg-sunflower text-dark-900 font-bold px-4 py-3 rounded-xl border-2 border-dark-900 shadow-[2px_2px_0px_#1a1a1a] flex items-center justify-center gap-2 active:translate-y-1 active:shadow-none transition-all"
                                                >
                                                    <RotateCcw size={18} /> Nochmal
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}

                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </div>
    );
};