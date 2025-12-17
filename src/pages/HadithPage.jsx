import React, { useState, useEffect } from 'react';
import { getHadith } from '../services/api';
import { ChevronLeft, ChevronRight, Book, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const HadithPage = () => {
    const [hadith, setHadith] = useState(null);
    const [number, setNumber] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchHadith = async (num) => {
        setLoading(true);
        try {
            const data = await getHadith(num);
            setHadith(data);
        } catch (error) {
            console.error("Failed to fetch hadith", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHadith(number);
    }, [number]);

    const handleNext = () => setNumber(prev => prev + 1);
    const handlePrev = () => setNumber(prev => Math.max(1, prev - 1));

    return (
        <div className="max-w-4xl mx-auto min-h-[70vh]">
             <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary mb-2 font-arabic">Hadits Shahih Bukhari</h1>
                <p className="text-gray-500">Kumpulan hadits shahih riwayat Imam Bukhari</p>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden relative">
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

                <div className="p-8 sm:p-12 relative z-10">
                    <div className="flex justify-between items-center mb-8">
                        <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
                            Hadits No. {hadith ? hadith.number : number}
                        </span>
                        <Book className="w-6 h-6 text-gray-300" />
                    </div>

                    {loading ? (
                        <div className="space-y-6">
                            <div className="h-8 bg-gray-100 rounded w-1/4 mx-auto"></div>
                            <div className="h-32 bg-gray-100 rounded opacity-70"></div>
                            <div className="h-24 bg-gray-100 rounded opacity-70"></div>
                        </div>
                    ) : hadith ? (
                         <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="text-center mb-10" dir="rtl">
                                <p className="font-arabic text-3xl sm:text-4xl leading-[2.2] text-dark">
                                    {hadith.arab}
                                </p>
                            </div>

                            <div className="text-center relative">
                                <Quote className="w-8 h-8 text-secondary/20 absolute -top-4 -left-2 transform -scale-x-100" />
                                <p className="text-gray-600 text-lg leading-relaxed italic px-8">
                                    "{hadith.id}"
                                </p>
                                <Quote className="w-8 h-8 text-secondary/20 absolute -bottom-4 -right-2" />
                            </div>
                        </motion.div>
                    ) : (
                        <div className="text-center py-10 text-gray-400">
                            Hadits tidak ditemukan.
                        </div>
                    )}
                </div>

                {/* Footer Controls */}
                <div className="bg-gray-50 border-t border-gray-100 p-6 flex justify-between items-center">
                    <button 
                        onClick={handlePrev}
                        disabled={number <= 1}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-700 font-medium shadow-sm hover:shadow-md hover:text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Sebelumnya
                    </button>

                    <button 
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium shadow-md hover:shadow-lg hover:bg-emerald-700 transition-all"
                    >
                        Selanjutnya
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HadithPage;
