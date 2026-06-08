import React, { useState } from 'react';
import { Play, Menu, X, Lock, Heart, Share2, Send } from 'lucide-react';

const AmagaUZ = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const videos = [
    { id: 1, title: "Attack on Titan", type: "Anime", image: "bg-red-600", isPremium: false },
    { id: 2, title: "Solo Leveling", type: "Anime", image: "bg-purple-600", isPremium: true },
    { id: 3, title: "Naruto Shippuden", type: "Anime", image: "bg-orange-600", isPremium: false },
    { id: 4, title: "Death Note", type: "Anime", image: "bg-gray-800", isPremium: false },
    { id: 5, title: "Demon Slayer", type: "Anime", image: "bg-red-800", isPremium: true },
    { id: 6, title: "My Hero Academia", type: "Anime", image: "bg-blue-600", isPremium: false },
    { id: 7, title: "Jujutsu Kaisen", type: "Anime", image: "bg-pink-600", isPremium: true },
    { id: 8, title: "Tower of God", type: "Manhwa", image: "bg-cyan-600", isPremium: false },
  ];

  const handleVideoClick = (video) => {
    if (video.isPremium) {
      setShowPaywall(true);
      setSelectedVideo(video);
    } else {
      setSelectedVideo(video);
      setShowPaywall(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* HEADER */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-red-500/30 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              🎬 AMEGA.UZ
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#trending" className="text-gray-300 hover:text-red-400 transition">TRENDING</a>
            <a href="#top" className="text-gray-300 hover:text-red-400 transition">TOP RATED</a>
            <a href="#vip" className="text-gray-300 hover:text-red-400 transition">VIP</a>
            <button className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition">
              OBUNAGA KIRISH
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/90 border-t border-red-500/30 p-4 space-y-3">
            <a href="#trending" className="block text-gray-300 hover:text-red-400">TRENDING</a>
            <a href="#top" className="block text-gray-300 hover:text-red-400">TOP RATED</a>
            <a href="#vip" className="block text-gray-300 hover:text-red-400">VIP</a>
            <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-lg">
              OBUNAGA KIRISH
            </button>
          </div>
        )}
      </header>

      {/* HERO BANNER */}
      <section className="pt-24 pb-8 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-purple-600 animate-pulse"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Play className="w-20 h-20 text-white mx-auto mb-4 group-hover:scale-110 transition" />
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">AMEGA.UZ</h1>
                <p className="text-xl text-gray-200">O'zbekcha Anime, Drama, Kino, Manga Platform</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition"></div>
          </div>
        </div>
      </section>

      {/* TRENDING NOW */}
      <section id="trending" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
            <span className="text-red-500">🔥</span> TRENDING NOW
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.slice(0, 4).map(video => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="group cursor-pointer relative h-64 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <div className={`w-full h-full ${video.image} flex items-end justify-start p-4 relative`}>
                  {video.isPremium && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" /> VIP
                    </div>
                  )}
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP RATED */}
      <section id="top" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
            <span className="text-yellow-500">⭐</span> TOP RATED
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.slice(4, 6).map(video => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="group cursor-pointer relative h-64 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <div className={`w-full h-full ${video.image} flex items-end justify-start p-4 relative`}>
                  {video.isPremium && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" /> VIP
                    </div>
                  )}
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YANGI */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
            <span className="text-green-500">🆕</span> YANGI VIDEOLAR
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.slice(2, 4).map(video => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="group cursor-pointer relative h-64 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <div className={`w-full h-full ${video.image} flex items-end justify-start p-4 relative`}>
                  {video.isPremium && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" /> VIP
                    </div>
                  )}
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP EXCLUSIVE */}
      <section id="vip" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
            <span className="text-yellow-400">💎</span> VIP EXCLUSIVE
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.filter(v => v.isPremium).map(video => (
              <div
                key={video.id}
                onClick={() => handleVideoClick(video)}
                className="group cursor-pointer relative h-64 rounded-xl overflow-hidden hover:scale-105 transition duration-300 border-2 border-yellow-500/50"
              >
                <div className={`w-full h-full ${video.image} flex items-end justify-start p-4 relative`}>
                  <div className="absolute top-2 right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Lock className="w-3 h-3" /> VIP
                  </div>
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAYWALL POPUP */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-red-500/50 rounded-2xl p-6 max-w-md w-full max-h-96 overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                🔒 EKSKLYUZIV KONTENT
              </h2>
              <button onClick={() => setShowPaywall(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center mb-6">
              <p className="text-xl text-white font-semibold mb-2">Assalomu alaykum! 👋</p>
              <p className="text-gray-300">Bu videoni ko'rish uchun obunaga o'tishingiz kerak!</p>
              <p className="text-gray-400 text-sm mt-3">Quyidagi obunalardan birini tanlang:</p>
            </div>

            {/* VIP PLAN */}
            <div className="mb-4 p-4 border border-red-500/30 rounded-lg hover:border-red-500 transition">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold text-white">💎 VIP OBUNA</h3>
                <span className="text-red-400 font-bold">1 hafta</span>
              </div>
              <p className="text-2xl font-bold text-white mb-4">5,000 so'm</p>
              <button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 rounded-lg transition transform hover:scale-105">
                TO'LAY ➜
              </button>
            </div>

            {/* PRO PLAN */}
            <div className="mb-4 p-4 border border-purple-500/30 rounded-lg hover:border-purple-500 transition">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold text-white">👑 PRO OBUNA</h3>
                <span className="text-purple-400 font-bold">1 oy</span>
              </div>
              <p className="text-2xl font-bold text-white mb-4">10,000 so'm</p>
              <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition transform hover:scale-105">
                TO'LAY ➜
              </button>
            </div>

            {/* PREMIUM PLAN */}
            <div className="mb-6 p-4 border-2 border-yellow-500/50 rounded-lg bg-yellow-500/10 hover:border-yellow-500 transition">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold text-white">🌟 PREMIUM OBUNA</h3>
                <span className="text-yellow-400 font-bold">3 oy</span>
              </div>
              <p className="text-2xl font-bold text-white mb-2">25,000 so'm</p>
              <p className="text-yellow-400 text-sm font-semibold mb-4">⭐ ENG ARZON! ⭐</p>
              <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold py-3 rounded-lg transition transform hover:scale-105">
                TO'LAY ➜
              </button>
            </div>

            {/* TELEGRAM CONTACT */}
            <div className="border-t border-gray-700 pt-4">
              <p className="text-gray-400 text-sm mb-3 text-center">📱 TELEGRAM orqali obuna oling:</p>
              <a href="https://t.me/Amega_uz" className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
                <Send className="w-5 h-5" />
                @Amega_uz ga yozin
              </a>
              <p className="text-gray-500 text-xs text-center mt-3">Savollar bo'lsa, yozin! 💙</p>
            </div>

            <button 
              onClick={() => setShowPaywall(false)}
              className="w-full mt-4 text-gray-400 hover:text-white transition font-semibold py-2"
            >
              ORQAGA QAYT
            </button>
          </div>
        </div>
      )}

      {/* VIDEO PLAYER */}
      {selectedVideo && !showPaywall && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="relative pt-[56.25%] bg-black rounded-lg overflow-hidden mb-6">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900">
                <div className="text-center">
                  <Play className="w-24 h-24 text-red-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white">{selectedVideo.title}</h2>
                  <p className="text-gray-300 mt-2">{selectedVideo.type}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-white mb-4">{selectedVideo.title}</h2>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <button className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition">
                  <Heart className="w-5 h-5" /> Like
                </button>
                <button className="flex items-center gap-2 text-gray-300 hover:text-red-400 transition">
                  <Share2 className="w-5 h-5" /> Share
                </button>
              </div>

              <p className="text-gray-300 mb-4">
                Eng zo'r anime, drama, kino va manga kontenti! HD sifatda, tez yuklash, va oson navigatsiya.
              </p>

              <button 
                onClick={() => setSelectedVideo(null)}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition"
              >
                ORQAGA QAYT
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-red-500/30 bg-black/50 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 AMEGA.UZ - O'zbekcha Anime, Drama, Kino, Manga Platform</p>
          <p className="text-gray-500 text-sm mt-2">📱 Telegram: @Amega_uz | Email: support@amega.uz</p>
        </div>
      </footer>
    </div>
  );
};

export default AmagaUZ;