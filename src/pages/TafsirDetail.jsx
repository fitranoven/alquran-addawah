import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTafsir } from '../services/api';
import { ChevronLeft, BookOpen } from 'lucide-react';

const TafsirDetail = () => {
    const { number } = useParams();
    const [tafsir, setTafsir] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTafsir = async () => {
            try {
                const data = await getTafsir(number);
                setTafsir(data);
                document.title = `Tafsir Surat ${data.englishName} | Alquran Ad-Da'wah`;
            } catch (error) {
                console.error("Failed to fetch tafsir", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTafsir();
        window.scrollTo(0, 0);
    }, [number]);

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
                <div className="h-40 bg-gray-200 rounded-3xl"></div>
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-32 bg-gray-100 rounded-xl"></div>
                ))}
            </div>
        );
    }

    if (!tafsir) return <div>Tafsir tidak ditemukan</div>;

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-secondary/10 rounded-3xl p-8 text-center mb-8 relative border border-secondary/20">
                <Link to={`/surah/${number}`} className="absolute left-6 top-6 p-2 rounded-full hover:bg-white/50 transition-colors">
                    <ChevronLeft className="w-6 h-6 text-primary" />
                </Link>
                
                <h1 className="font-arabic text-3xl sm:text-4xl text-dark mb-2">Tafsir {tafsir.englishName}</h1>
                <div className="flex items-center justify-center gap-2 text-primary font-medium">
                    <BookOpen className="w-5 h-5" />
                    <span>Tafsir Jalalayn (Indonesian)</span>
                </div>
            </div>

            {/* Tafsir List */}
            <div className="space-y-6">
                {tafsir.tafsir.ayahs.map((ayah, index) => {
                    const arabicAyah = tafsir.quran ? tafsir.quran.ayahs[index] : null;
                    return (
                        <div key={ayah.numberInSurah} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-8 h-8 flex items-center justify-center bg-secondary/10 text-secondary font-bold rounded-full text-sm border border-secondary/20">
                                    {ayah.numberInSurah}
                                </span>
                                <h3 className="text-gray-400 text-sm font-medium">Ayat {ayah.numberInSurah}</h3>
                            </div>

                            {/* Arabic Text */}
                            {arabicAyah && (
                                <div className="text-right font-arabic text-3xl mb-6 text-dark leading-[2.5]">
                                    {arabicAyah.text}
                                </div>
                            )}

                            {/* Tafsir Text */}
                            <div className="text-gray-700 leading-loose text-lg text-justify">
                                {ayah.text}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TafsirDetail;
