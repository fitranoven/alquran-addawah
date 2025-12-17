import React, { useState, useEffect } from 'react';
import { searchCity, getCitySchedule } from '../services/api';
import { Search, MapPin, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PrayerTimesPage = () => {
    const [query, setQuery] = useState('');
    const [cities, setCities] = useState([]);
    const [schedule, setSchedule] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedCity, setSelectedCity] = useState(null);

    // Default to Jakarta on load or get location (optional, for now default Jakarta)
    // ID for Jakarta Pusat is 1301. Let's just let user search.

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;
        
        setLoading(true);
        try {
            const data = await searchCity(query);
            // MyQuran API structure for search returns: { status: true, data: [ { id, lokasi }, ... ] }
            if (data.status) {
                setCities(data.data);
                setSchedule(null); // Reset schedule when searching new cities
            } else {
                setCities([]);
            }
        } catch (error) {
            console.error("Search failed", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchSchedule = async (city) => {
        setLoading(true);
        setSelectedCity(city);
        setCities([]); // Clear search list
        setQuery(''); 

        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        try {
            const data = await getCitySchedule(city.id, year, month, day);
            setSchedule(data);
        } catch (error) {
            console.error("Failed to get schedule", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto min-h-[60vh]">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-primary mb-4 font-arabic">Jadwal Sholat</h1>
                <p className="text-gray-500">Cari kotamu untuk melihat jadwal sholat hari ini</p>
            </div>

            {/* Search Box */}
            <div className="max-w-md mx-auto relative mb-12">
                <form onSubmit={handleSearch} className="relative">
                    <input 
                        type="text" 
                        placeholder="Cari Kota (contoh: Jakarta)..." 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-200 shadow-sm focus:ring-4 focus:ring-secondary/20 focus:border-secondary focus:outline-none transition-all"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <button 
                        type="submit" 
                        className="absolute right-2 top-2 bottom-2 px-4 bg-primary text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium text-sm"
                    >
                        Cari
                    </button>
                </form>

                {/* City Suggestions */}
                <AnimatePresence>
                    {cities.length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 z-20 max-h-60 overflow-y-auto"
                        >
                            {cities.map((city) => (
                                <button
                                    key={city.id}
                                    onClick={() => fetchSchedule(city)}
                                    className="w-full text-left px-5 py-3 hover:bg-emerald-50 text-gray-700 hover:text-primary transition-colors flex items-center gap-2 border-b border-gray-50 last:border-0"
                                >
                                    <MapPin className="w-4 h-4" />
                                    {city.lokasi}
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Schedule Card */}
            {loading && (
                <div className="flex justify-center py-12">
                     <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                </div>
            )}

            {schedule && !loading && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-br from-primary to-emerald-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden"
                >
                    {/* Background Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-8 border-b border-white/10">
                            <div className="text-center md:text-left mb-4 md:mb-0">
                                <h2 className="text-2xl font-bold flex items-center gap-2 justify-center md:justify-start">
                                    <MapPin className="w-6 h-6 text-secondary" />
                                    {schedule.lokasi}, {schedule.daerah}
                                </h2>
                                <p className="text-emerald-100 mt-1 flex items-center gap-2 justify-center md:justify-start">
                                    <Calendar className="w-4 h-4" />
                                    {schedule.jadwal.tanggal}
                                </p>
                            </div>
                            <div className="text-center md:text-right">
                                <p className="text-sm text-emerald-100 mb-1">Imsak</p>
                                <p className="text-3xl font-bold font-arabic">{schedule.jadwal.imsak}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {[
                                { name: 'Subuh', time: schedule.jadwal.subuh },
                                { name: 'Dzuhur', time: schedule.jadwal.dzuhur },
                                { name: 'Ashar', time: schedule.jadwal.ashar },
                                { name: 'Maghrib', time: schedule.jadwal.maghrib },
                                { name: 'Isya', time: schedule.jadwal.isya },
                            ].map((waktu) => (
                                <div key={waktu.name} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/5 hover:bg-white/20 transition-colors">
                                    <p className="text-emerald-100 text-sm mb-2">{waktu.name}</p>
                                    <div className="flex items-center justify-center gap-1">
                                        <Clock className="w-4 h-4 text-secondary" />
                                        <p className="text-xl font-bold">{waktu.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default PrayerTimesPage;
