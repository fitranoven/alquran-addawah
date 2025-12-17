import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Instagram, Globe, MapPin } from 'lucide-react';
import logo from '../assets/logoadd3.png';

const Footer = () => {
    return (
        <footer className="bg-white pt-20 pb-10 border-t border-gray-100 relative overflow-hidden">
             {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-20"></div>
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <img src={logo} alt="Logo" className="w-12 h-12 object-contain" />
                            <span className="text-2xl font-bold text-primary font-arabic">Ad-Da'wah</span>
                        </div>
                        <p className="text-gray-500 leading-relaxed">
                            Membangun generasi Qur'ani dengan kemudahan akses terhadap kitab suci Al-Qur'an dimana saja dan kapan saja.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-6">Menu Cepat</h3>
                        <ul className="space-y-4">
                            <li><a href="/" className="text-gray-500 hover:text-primary transition-colors">Beranda</a></li>
                            <li><a href="/about" className="text-gray-500 hover:text-primary transition-colors">Tentang Kami</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Jadwal Sholat</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Artikel Islami</a></li>
                        </ul>
                    </div>

                    {/* Location */}
                    <div className="col-span-1">
                        <h3 className="font-bold text-gray-900 mb-6">Lokasi Kami</h3>
                        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 group hover:shadow-lg transition-shadow duration-300">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15843.883304503097!2d107.62948300000001!3d-6.894093000000001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7ae58587c4d%3A0x4e1b69b8701a907!2sMasjid%20Ad-Da'wah!5e0!3m2!1sid!2sid!4v1765998838239!5m2!1sid!2sid" 
                                width="100%" 
                                height="180" 
                                style={{border:0}} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-32 sm:h-40 bg-gray-100"
                                title="Lokasi Masjid Ad-Da'wah"
                            ></iframe>
                        </div>
                        <div className="mt-3 flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <a 
                                href="https://maps.app.goo.gl/somelink" 
                                target="_blank" 
                                rel="noreferrer"
                                className="text-xs text-gray-500 hover:text-primary transition-colors leading-relaxed"
                            >
                                Jl. Sidomukti No.37, Sukaluyu, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40123
                            </a>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-6">Terhubung</h3>
                        <div className="flex gap-4">
                            <motion.a whileHover={{ y: -3 }} href="https://www.instagram.com/hipmaaddawah?igsh=bTQyZXV1N2Vqa3U4" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                                <Instagram className="w-5 h-5" />
                            </motion.a>
                            <motion.a whileHover={{ y: -3 }} href="https://masjidaddawah-sukaluyu.netlify.app/" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                                <Globe className="w-5 h-5" />
                            </motion.a>
                            <motion.a whileHover={{ y: -3 }} href="https://github.com/fitranoven" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all">
                                <Github className="w-5 h-5" />
                            </motion.a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} Alquran Ad-Da'wah. All rights reserved.
                    </p>
                    
                    <p className="text-gray-400 text-sm flex items-center gap-1">
                        Dibuat dengan <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" /> untuk Umat
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
