import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getSurahDetail } from '../services/api';
import { Play, Pause, ChevronLeft, ChevronRight, Info, BookOpen, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

const SurahDetail = () => {
    const { number } = useParams();
    const [surah, setSurah] = useState(null);
    const [loading, setLoading] = useState(true);
    const [playingAyah, setPlayingAyah] = useState(null); // Just the number
    const [isPlayingAll, setIsPlayingAll] = useState(false);
    
    const audioRefs = useRef({});
    const containerRef = useRef(null);

    useEffect(() => {
        const fetchDetail = async () => {
            setLoading(true);
            try {
                const data = await getSurahDetail(number);
                const mergedAyahs = data.arabic.ayahs.map((ayah, index) => ({
                    ...ayah,
                    translation: data.translation.ayahs[index].text,
                    audio: data.audio.ayahs[index].audio,
                    audioSecondary: data.audio.ayahs[index].audioSecondary
                }));
                
                setSurah({
                    ...data.arabic,
                    ayahs: mergedAyahs
                });
                document.title = `Surat ${data.arabic.englishName} | Alquran Ad-Da'wah`;
            } catch (error) {
                console.error("Error fetching surah:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
        window.scrollTo(0, 0);
        // Stop audio when changing surah
        setIsPlayingAll(false);
        setPlayingAyah(null);
    }, [number]);

    // Handle single play/pause
    const toggleAudio = (ayahNumber) => {
        const audio = audioRefs.current[ayahNumber];
        if (!audio) return;

        // If playing something else, stop it
        if (playingAyah && playingAyah !== ayahNumber) {
            const current = audioRefs.current[playingAyah];
            if (current) {
                current.pause();
                current.currentTime = 0;
            }
        }

        if (playingAyah === ayahNumber) {
            audio.pause();
            setPlayingAyah(null);
            setIsPlayingAll(false); // Cancel play all if manual interaction
        } else {
            audio.play();
            setPlayingAyah(ayahNumber);
        }
    };

    // Handle Play All
    const togglePlayAll = () => {
        if (isPlayingAll) {
            // Stop everything
            if (playingAyah) {
                const current = audioRefs.current[playingAyah];
                if (current) current.pause();
            }
            setIsPlayingAll(false);
            setPlayingAyah(null);
        } else {
            // Start from beginning or current
            setIsPlayingAll(true);
            const startAyah = playingAyah || (surah?.ayahs[0]?.numberInSurah);
            if (startAyah) {
                 const audio = audioRefs.current[startAyah];
                 if (audio) {
                     audio.play();
                     setPlayingAyah(startAyah);
                 }
            }
        }
    };

    const handleAyahEnd = (ayahNumber) => {
        if (isPlayingAll) {
            // Find next ayah
            const currentIndex = surah.ayahs.findIndex(a => a.numberInSurah === ayahNumber);
            if (currentIndex !== -1 && currentIndex < surah.ayahs.length - 1) {
                const nextAyah = surah.ayahs[currentIndex + 1];
                const nextAudio = audioRefs.current[nextAyah.numberInSurah];
                if (nextAudio) {
                    setPlayingAyah(nextAyah.numberInSurah);
                    nextAudio.play();
                    
                    // Auto scroll to active ayah
                    const element = document.getElementById(`ayah-${nextAyah.numberInSurah}`);
                    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                // Finished surah
                setIsPlayingAll(false);
                setPlayingAyah(null);
            }
        } else {
            setPlayingAyah(null);
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
                <div className="h-64 bg-gray-200 rounded-3xl"></div>
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-32 bg-gray-100 rounded-xl"></div>
                ))}
            </div>
        );
    }

    if (!surah) return <div className="text-center py-20">Surat tidak ditemukan</div>;

    return (
        <div className="max-w-4xl mx-auto" ref={containerRef}>
            {/* Header Card */}
            <div className="bg-gradient-to-br from-primary to-emerald-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden mb-12 text-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
                
                <Link to="/" className="absolute left-6 top-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm">
                    <ChevronLeft className="w-6 h-6 text-white" />
                </Link>

                <h1 className="font-arabic text-4xl sm:text-6xl mb-4 relative z-10">{surah.name}</h1>
                <h2 className="text-2xl font-bold text-emerald-100 mb-6 relative z-10">{surah.englishName}</h2>
                
                <div className="flex items-center justify-center gap-4 text-emerald-50 mb-8 relative z-10">
                    <span className="bg-black/20 px-4 py-1.5 rounded-full text-sm backdrop-blur-sm border border-white/10">{surah.revelationType}</span>
                    <span className="bg-black/20 px-4 py-1.5 rounded-full text-sm backdrop-blur-sm border border-white/10">{surah.numberOfAyahs} Ayat</span>
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-4 relative z-10">
                    <button 
                        onClick={togglePlayAll}
                        className="flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 hover:bg-yellow-500 hover:scale-105 transition-all active:scale-95"
                    >
                        {isPlayingAll ? (
                            <>
                                <Pause className="w-5 h-5 fill-current" />
                                Jeda Audio
                            </>
                        ) : (
                            <>
                                <Play className="w-5 h-5 fill-current" />
                                Putar Semua
                            </>
                        )}
                    </button>
                    
                    <Link 
                        to={`/tafsir/${number}`} 
                        className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-full font-bold hover:bg-white/20 transition-all border border-white/10"
                    >
                        <BookOpen className="w-5 h-5" />
                        Baca Tafsir
                    </Link>
                </div>

                {parseInt(number) !== 9 && (
                    <div className="mt-10 font-arabic text-3xl text-emerald-50/80 relative z-10">
                        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                    </div>
                )}
            </div>

            {/* Ayah List */}
            <div className="space-y-6">
                {surah.ayahs.map((ayah) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        id={`ayah-${ayah.numberInSurah}`}
                        key={ayah.numberInSurah} 
                        className={`bg-white rounded-3xl p-6 sm:p-8 border transition-all duration-300 relative group overflow-hidden ${playingAyah === ayah.numberInSurah ? 'border-secondary shadow-lg ring-1 ring-secondary/20' : 'border-gray-100 shadow-sm hover:shadow-md'}`}
                    >
                        {/* Active Indicator */}
                        {playingAyah === ayah.numberInSurah && (
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
                        )}

                        <div className="flex justify-between items-start mb-8 border-b border-gray-50 pb-6">
                             <div className="flex items-center gap-4">
                                <span className="w-12 h-12 flex items-center justify-center bg-gray-50 text-gray-400 font-bold rounded-full text-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                    {ayah.numberInSurah}
                                </span>
                                <button 
                                    onClick={() => toggleAudio(ayah.numberInSurah)}
                                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${playingAyah === ayah.numberInSurah ? 'bg-primary/10 text-primary' : 'text-gray-300 hover:text-primary'}`}
                                >
                                    {playingAyah === ayah.numberInSurah ? <Pause className="w-5 h-5 fill-current" /> : <Volume2 className="w-5 h-5" />}
                                </button>
                                <audio 
                                    ref={el => audioRefs.current[ayah.numberInSurah] = el}
                                    src={ayah.audio}
                                    onEnded={() => handleAyahEnd(ayah.numberInSurah)}
                                />
                            </div>
                            
                            {/* Action Menu (Share/Copy could go here) */}
                        </div>

                        <div className="text-right mb-8 pl-4" dir="rtl">
                            <p className="font-arabic text-3xl sm:text-5xl leading-[2.2] text-dark">
                                {ayah.text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', '')}
                            </p>
                        </div>

                        <div className="text-left">
                            <p className="text-gray-600 text-lg leading-relaxed font-light">
                                {ayah.translation}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Navigation Footer */}
            <div className="flex justify-between items-center mt-12 py-8">
                 {parseInt(number) > 1 ? (
                    <Link to={`/surah/${parseInt(number) - 1}`} className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-primary hover:border-primary font-medium transition-all group shadow-sm hover:shadow-md">
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Sebelumnya
                    </Link>
                ) : <div></div>}
                
                {parseInt(number) < 114 ? (
                    <Link to={`/surah/${parseInt(number) + 1}`} className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-primary hover:border-primary font-medium transition-all group shadow-sm hover:shadow-md">
                        Selanjutnya
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                ) : <div></div>}
            </div>
        </div>
    );
};

export default SurahDetail;
