import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.alquran.cloud/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

const apiMyQuran = axios.create({
  baseURL: 'https://api.myquran.com/v2',
});

import { surahIndonesian } from '../data/surahData';

export const getSurahList = async () => {
  // Use api (Alquran Cloud)
  const response = await api.get('/surah');
  const data = response.data?.data || [];

  // Map the data to match the keys expected by HomePage.jsx using local Indonesian data
  return data.map(surah => {
      const indoData = surahIndonesian.find(s => s.number === surah.number);
      return {
          nomor: surah.number,
          nama_latin: indoData ? indoData.nama : surah.englishName, // Use Indonesian name if available
          arti: indoData ? indoData.arti : surah.englishNameTranslation, // Use Indonesian meaning
          nama: surah.name,
          jumlah_ayat: surah.numberOfAyahs,
          englishOriginal: surah.englishName // Keep original just in case
      };
  });
};

export const getSurahDetail = async (number) => {
  // Fetching Arabic text
  const arabicResponse = await api.get(`/surah/${number}/quran-uthmani`);
  // Fetching Translation
  const translationResponse = await api.get(`/surah/${number}/id.indonesian`);
  // Fetching Audio
  const audioResponse = await api.get(`/surah/${number}/ar.alafasy`);

  return {
    arabic: arabicResponse.data.data,
    translation: translationResponse.data.data,
    audio: audioResponse.data.data,
  };
};

export const getAyahDetail = async (surahNumber, ayahNumber) => {
    const response = await api.get(`/ayah/${surahNumber}:${ayahNumber}/editions/quran-uthmani,id.indonesian`);
    return response.data.data;
}

export const getTafsir = async (surahNumber) => {
    // Fetch both the Arabic Quran text and the Indonesian explanation
    const response = await api.get(`/surah/${surahNumber}/editions/quran-uthmani,id.indonesian`);
    
    // The API returns an array of editions in the 'data' property
    const editions = response.data.data;

    // We expect 2 items: one for quran, one for tafsir/translation
    // Let's filter or find them to be sure which is which
    const quran = editions.find(e => e.edition.identifier === 'quran-uthmani');
    const tafsir = editions.find(e => e.edition.identifier === 'id.indonesian');

    return {
        quran, 
        tafsir,
        // Common metadata can be taken from either
        englishName: quran ? quran.englishName : (tafsir ? tafsir.englishName : ''), 
        number: surahNumber
    };
}

export const searchAyah = async (keyword) => {
    const response = await api.get(`/search/${keyword}/all/id`);
    return response.data.data;
}

// Prayer Times & Doa APIs
export const searchCity = async (keyword) => {
    const response = await apiMyQuran.get(`/sholat/kota/cari/${keyword}`);
    return response.data; // check structure
}

export const getCitySchedule = async (cityId, year, month, day) => {
     // endpoint: /sholat/jadwal/:id/:tahun/:bulan/:tanggal
    const response = await apiMyQuran.get(`/sholat/jadwal/${cityId}/${year}/${month}/${day}`);
    return response.data.data;
}

export const getRandomDoa = async () => {
    const response = await apiMyQuran.get('/doa/acak');
    return response.data.data;
}

export const getHadith = async (number) => {
    // Endpoint provided: https://api.myquran.com/v2/hadits/bm/:nomor
    // Assuming 'bm' stands for Bukhari. Range for Bukhari is usually around 7000. 
    // We will start with 1 if no number.
    const response = await apiMyQuran.get(`/hadits/bukhari/${number}`);
    return response.data.data;
}

export default api;
