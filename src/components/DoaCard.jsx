import React, { useEffect, useState } from 'react';
import { getRandomDoa } from '../services/api';
import { RefreshCw, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const DoaCard = () => {
    const [doa, setDoa] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDoa = async () => {
        setLoading(true);
        try {
            const data = await getRandomDoa();
            setDoa(data);
        } catch (error) {
            console.error("Failed to fetch doa", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoa();
    }, []);

    return (
        <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary rounded-3xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Quote className="w-5 h-5 fill-current" />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900">Doa Harian</h3>
                    </div>
                    <button 
                        onClick={fetchDoa}
                        disabled={loading}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 rounded-full transition-all disabled:animate-spin"
                    >
                        <RefreshCw className="w-5 h-5" />
                    </button>
                </div>

                {loading ? (
                    <div className="space-y-3 animate-pulse">
                        <div className="h-6 bg-gray-100 rounded w-3/4"></div>
                        <div className="h-20 bg-gray-100 rounded"></div>
                        <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                    </div>
                ) : doa ? (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="text-center"
                    >
                        <h4 className="font-bold text-xl text-primary mb-4">{doa.judul}</h4>
                        <p className="font-arabic text-2xl sm:text-3xl leading-loose mb-4 text-dark" dir="rtl">
                            {doa.arab}
                        </p>
                        <p className="text-gray-600 italic mb-4">
                            "{doa.indo}"
                        </p>
                        <p className="text-sm text-gray-400 font-medium">
                            Sumber: {doa.source}
                        </p>
                    </motion.div>
                ) : (
                    <div className="text-center text-gray-500">Gagal memuat doa.</div>
                )}
            </div>
        </div>
    );
};

export default DoaCard;
