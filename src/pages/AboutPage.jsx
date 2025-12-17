import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logoadd3.png';

const AboutPage = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <div className="relative inline-block mb-8">
                    <div className="absolute inset-0 bg-secondary/20 rounded-full blur-2xl"></div>
                    <img 
                        src={logo} 
                        alt="Logo Ad-Da'wah" 
                        className="relative w-40 h-40 object-contain mx-auto"
                    />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-primary font-arabic mb-4">Tentang Kami</h1>
                <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6 text-lg text-gray-600 leading-relaxed text-justify"
                >
                    <p>
                        <span className="font-bold text-primary text-xl">Alquran Ad-Da'wah</span> adalah platform digital yang didedikasikan untuk memudahkan umat Muslim dalam membaca, mempelajari, dan mentadabburi Al-Qur'an.
                    </p>
                    <p>
                        Kami percaya bahwa teknologi harus menjadi jembatan untuk mendekatkan diri kepada Allah SWT. Dengan antarmuka yang bersih, modern, dan fitur yang lengkap, kami berharap dapat memberikan pengalaman berinteraksi dengan Al-Qur'an yang nyaman dan menyenangkan.
                    </p>
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-primary to-emerald-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -translate-x-10 translate-y-10"></div>
                    
                    <h3 className="text-2xl font-bold mb-6 font-arabic relative z-10">Visi & Misi</h3>
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-start gap-3">
                            <span className="w-6 h-6 bg-secondary/20 rounded-full flex items-center justify-center text-secondary text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                            <span>Menyediakan akses Al-Qur'an digital yang terpercaya dan mudah digunakan.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="w-6 h-6 bg-secondary/20 rounded-full flex items-center justify-center text-secondary text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                            <span>Mendukung pembelajaran Al-Qur'an dengan terjemahan dan tafsir yang akurat.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="w-6 h-6 bg-secondary/20 rounded-full flex items-center justify-center text-secondary text-sm font-bold flex-shrink-0 mt-0.5">3</span>
                            <span>Menjadikan Al-Qur'an sebagai pedoman hidup sehari-hari melalui teknologi.</span>
                        </li>
                    </ul>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;
