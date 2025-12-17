import React, { useEffect, useState } from 'react';
import { getSurahList } from '../services/api';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ChevronRight } from 'lucide-react';
import DoaCard from '../components/DoaCard';

const HomePage = () => {
    const [surahs, setSurahs] = useState([]);
    const [filteredSurahs, setFilteredSurahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        document.title = "Alquran Ad-Da'wah";
        const fetchSurahs = async () => {
            try {
                const data = await getSurahList();
                // Ensure data is an array before setting state
                const surahArray = Array.isArray(data) ? data : [];
                setSurahs(surahArray);
                setFilteredSurahs(surahArray);
            } catch (error) {
                console.error("Failed to fetch surahs", error);
                setSurahs([]);
                setFilteredSurahs([]);
            } finally {
                setLoading(false);
            }
        };

        fetchSurahs();
    }, []);

    useEffect(() => {
        if (!surahs) return;
        const results = surahs.filter(surah =>
            (surah.nama_latin && surah.nama_latin.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (surah.arti && surah.arti.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (surah.nomor && surah.nomor.toString().includes(searchTerm))
        );
        setFilteredSurahs(results);
    }, [searchTerm, surahs]);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-white h-32 rounded-xl shadow-sm border border-gray-100"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {/* Hero Section & Widgets */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Hero */}
                <div className="lg:col-span-2 bg-linear-to-r from-primary to-emerald-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden flex flex-col justify-center items-center text-center">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
                    
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-4 font-arabic">Al-Qur'an Digital</h1>
                        <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                            Baca, pelajari, dan amalkan Al-Qur'an dimana saja. Dengan terjemahan Bahasa Indonesia.
                        </p>
                        
                        <div className="relative max-w-lg mx-auto">
                            <input
                                type="text"
                                placeholder="Cari surat atau nomor surat..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg placeholder-gray-400 bg-white/95 backdrop-blur shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transition-shadow"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                        </div>
                    </div>
                </div>

                {/* Widgets */}
                <div className="space-y-6">
                    <DoaCard />
                </div>
            </div>

            {/* Surah List Header */}
             <div className="flex items-center gap-4">
                <div className="w-1.5 h-8 bg-secondary rounded-full"></div>
                <h2 className="text-2xl font-bold text-gray-900">Daftar Surat</h2>
                <span className="text-gray-400 text-sm font-medium border border-gray-200 px-3 py-1 rounded-full">
                    {filteredSurahs?.length || 0} Surat
                </span>
            </div>

            {/* Surah Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredSurahs.map((surah) => (
                    <Link 
                        to={`/surah/${surah.nomor}`} 
                        key={surah.nomor}
                        className="group bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all duration-300 flex items-center gap-4 relative overflow-hidden"
                    >
                        <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-full font-bold text-primary text-lg group-hover:bg-primary group-hover:text-white transition-colors border border-gray-100 group-hover:border-primary">
                            {surah.nomor}
                        </div>
                        
                        <div className="flex-grow">
                            <h3 className="font-semibold text-gray-900 text-lg group-hover:text-primary transition-colors">
                                {surah.nama_latin}
                            </h3>
                            <p className="text-sm text-gray-500 font-medium">
                                {surah.arti}
                            </p>
                        </div>

                        <div className="text-right">
                            <span className="font-arabic text-xl sm:text-2xl text-gray-800 mb-1 block">
                                {surah.nama}
                            </span>
                            <span className="text-xs text-gray-400 font-medium">
                                {surah.jumlah_ayat} Ayat
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredSurahs.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-xl font-medium text-gray-900">Tidak ditemukan</h3>
                    <p>Cobalah kata kunci lain untuk mencari surat.</p>
                </div>
            )}
        </div>
    );
};

export default HomePage;
