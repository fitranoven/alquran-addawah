import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchAyah } from '../services/api';
import { Search, Loader, AlertCircle } from 'lucide-react';

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const performSearch = async () => {
            if (!query) return;
            
            setLoading(true);
            setError(null);
            try {
                const data = await searchAyah(query);
                setResults(data.matches || []);
                document.title = `Pencarian: ${query} | Alquran Ad-Da'wah`;
            } catch (err) {
                console.error("Search failed", err);
                setError("Gagal melakukan pencarian. Silakan coba lagi nanti.");
            } finally {
                setLoading(false);
            }
        };

        performSearch();
    }, [query]);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Hasil Pencarian</h1>
                <p className="text-gray-500">
                    Menampilkan hasil untuk kata kunci <span className="font-semibold text-primary">"{query}"</span>
                </p>
            </div>

            {loading && (
                <div className="flex justify-center py-20">
                    <Loader className="w-10 h-10 text-primary animate-spin" />
                </div>
            )}

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5" />
                    {error}
                </div>
            )}

            {!loading && !error && results.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                    <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">Tidak ada hasil ditemukan</h3>
                    <p className="text-gray-500">Coba gunakan kata kunci yang lebih spesifik</p>
                </div>
            )}

            <div className="space-y-4">
                {results.map((match, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <Link 
                                to={`/surah/${match.surah.number}`}
                                className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors"
                            >
                                Surah {match.surah.englishName} : {match.numberInSurah}
                            </Link>
                        </div>

                        <div className="text-right mb-4" dir="rtl">
                           {/* Note: The Search API might return full text in one field, we need to check the API response format.
                               Assumption: match.text contains the content. 
                               Warning: API format for search might differ slightly from direct surah detail.
                           */}
                           {/* Usually check if it's Arabic or Translation edition match. 
                               The user requested /v1/search/{keyword}/all/en which searches EVERYTHING (all editions).
                               Ideally we filter or show the specific edition text.
                           */}
                           <p className="font-arabic text-2xl text-dark leading-loose">
                               {match.text}
                           </p>
                        </div>
                        
                        <div className="text-sm text-gray-400 mt-2">
                            Edisi: {match.edition.name} ({match.edition.type})
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SearchPage;
