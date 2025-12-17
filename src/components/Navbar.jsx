import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logoadd3.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchTerm.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
            setIsOpen(false);
            setSearchTerm('');
        }
    };

    const navLinks = [
        { path: '/', label: 'Beranda' },
        { path: '/jadwal-sholat', label: 'Jadwal Sholat' },
        { path: '/hadits', label: 'Hadits' },
        { path: '/about', label: 'Tentang' },
    ];

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-3' : 'bg-transparent py-5'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20 max-w-7xl mx-auto">
                    
                    {/* 1. Left Section: Logo (Fixed Width for Balance) */}
                    <div className="hidden md:flex shrink-0 w-1/4 items-center">
                        <Link to="/" className="flex items-center gap-3 group relative">
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <motion.img 
                                    whileHover={{ rotate: 12, scale: 1.1 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    src={logo} 
                                    alt="Logo" 
                                    className="h-10 w-10 sm:h-12 sm:w-12 object-contain relative z-10"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-primary font-arabic tracking-wide group-hover:text-secondary transition-colors leading-none">
                                     Dkm Ad-Da'wah
                                </span>
                                <span className="text-[0.65rem] text-gray-500 font-bold tracking-[0.15em] uppercase block mt-1 group-hover:text-primary/80 transition-colors">
                                    Al-Qur'an Digital
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Mobile Logo (Visible only on mobile) */}
                    <div className="md:hidden flex items-center gap-2">
                        <img src={logo} alt="Logo" className="h-9 w-9" />
                        <span className="text-lg font-bold text-primary font-arabic">Ad-Da'wah</span>
                    </div>

                    {/* 2. Center Section: Search Bar (Expandable & Elegant) */}
                    <div className="hidden md:flex flex-1 justify-center relative">
                         <motion.div 
                            layout
                            initial={{ width: '280px' }}
                            animate={{ width: searchTerm || isOpen /* local state reuse or new focus state */ ? '450px' : '280px' }}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            className="relative z-20"
                         >
                            {/* Glow Effect - Subtle */}
                            <div className="absolute -inset-0.5 bg-emerald-500/20 rounded-full blur-md opacity-0 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-500"></div>
                            
                            <div className="relative flex items-center bg-white/50 backdrop-blur-md border border-gray-200/50 rounded-full hover:bg-white/80 focus-within:bg-white transition-colors duration-300 shadow-sm hover:shadow-md">
                                <Search className="absolute left-4 w-4 h-4 text-gray-400" />
                                <input 
                                    type="text" 
                                    placeholder="Cari surat..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={handleSearch}
                                    onFocus={() => setIsOpen(true)} // Using existing state or add new 'isFocused'
                                    onBlur={() => !searchTerm && setIsOpen(false)}
                                    className="w-full pl-10 pr-12 py-2.5 rounded-full bg-transparent border-none text-gray-700 placeholder-gray-400 focus:ring-0 text-sm font-medium caret-emerald-600"
                                />
                                
                                {/* Shortcut Hint */}
                                <AnimatePresence>
                                    {!searchTerm && (
                                        <motion.div 
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            className="absolute right-3 flex items-center gap-1"
                                        >
                                            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-bold text-gray-400 bg-gray-100 rounded border border-gray-200">⌘K</kbd>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>

                    {/* 3. Right Section: Navigation (Fixed Width for Balance) */}
                    <div className="hidden md:flex items-center justify-end w-1/4 gap-2">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.path}
                                to={link.path}
                                className="relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-emerald-800 transition-all duration-300 group whitespace-nowrap"
                            >
                                {location.pathname === link.path && (
                                    <motion.div 
                                        layoutId="navbar-indicator"
                                        className="absolute inset-0 bg-linear-to-r from-emerald-50 to-teal-50 rounded-full -z-10 border border-emerald-100/50 shadow-sm"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className={`relative z-10 ${location.pathname === link.path ? 'font-bold text-emerald-700' : ''}`}>
                                    {link.label}
                                </span>
                                {location.pathname !== link.path && (
                                     <span className="absolute bottom-1.5 left-1/2 w-0 h-0.5 bg-emerald-400/80 -translate-x-1/2 group-hover:w-1/2 transition-all duration-300 ease-out rounded-full opacity-0 group-hover:opacity-100"></span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2.5 rounded-full bg-gray-50 text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors border border-gray-100"
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-100 overflow-hidden absolute w-full shadow-lg"
                    >
                        <div className="px-4 py-6 space-y-4 container mx-auto">
                            {/* Mobile Search */}
                             <motion.div 
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="relative"
                             >
                                <input 
                                    type="text" 
                                    placeholder="Cari surat..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={handleSearch}
                                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border-0 ring-1 ring-gray-200 focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all shadow-inner text-gray-800"
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </motion.div>

                            <div className="flex flex-col gap-1">
                                {navLinks.map((link, i) => (
                                        <motion.div
                                            key={link.path}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.1 + (i * 0.05) }}
                                        >
                                            <Link 
                                                to={link.path} 
                                                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all ${location.pathname === link.path ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600 hover:bg-gray-50'}`}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {link.label}
                                                {location.pathname === link.path && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>}
                                            </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
