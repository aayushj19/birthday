import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Heart, Star, Gift, Coffee, Music, Camera } from 'lucide-react';

const BirthdaySurprise = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [confetti, setConfetti] = useState([]);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [openedEnvelope, setOpenedEnvelope] = useState(null);
  const carouselRef = useRef(null);

  // Hardcoded data
  const photos = [
    {
      id: 1,
      url:"photo1.jpg" ,
    },
    {
      id: 2,
      url:"photo2.jpg" ,
   
    },
    {
      id: 3,
      url:"photo3.jpg" ,
    },
    {
      id: 4,
      url: "photo4.jpg" ,
    },
    { 
      id: 5,
      url:"photo5.jpg" ,
    }
  ];

  const wishes = [
    {
      id: 1,
      text: "Happy Birthday to my bestieee! May your day be filled with as much joy as you bring to everyone around you.",
      color: "from-pink-100 to-pink-50"
    },
    {
      id: 2,
      text: "May you get your dream job taaki mujhpe paise khrch kr skoooo..Happy birthday!",
      color: "from-purple-100 to-purple-50"
    },
    {
      id: 3,
      text: "You deserve all the happiness in the world. Thank you for being the most amazing friend anyone could ask for! 💕",
      color: "from-rose-100 to-rose-50"
    }
  ];

  const letterEnvelopes = [
    {
      id: 1,
      title: "A Memory",
      icon: Camera,
      color: "bg-gradient-to-br from-pink-200 to-pink-100",
      message: "I still remember my birthday — the effort you put in to make it so special meant the world to me. You turned it into a day I'll never forget, and now it's my turn to do the same for you. 🗺️💕"
    },
    {
      id: 2,
      title: "A Promise",
      icon: Heart,
      color: "bg-gradient-to-br from-purple-200 to-purple-100",
      message: "I promise to always be there for your 3am thoughts, your spontaneous adventures, and every moment in between. No matter where life takes us, you'll always have a best friend in me. 💜"
    },
    {
      id: 3,
      title: "A Thank You",
      icon: Star,
      color: "bg-gradient-to-br from-amber-200 to-amber-100",
      message: "Usually I never thank for anything but today through this I want to thank you for everthing you do fot me and others around you. You're the best! never change being Aditi Prabha.  🌟💕"
    },
    {
      id: 4,
      title: "A Wish",
      icon: Gift,
      color: "bg-gradient-to-br from-rose-200 to-rose-100",
      message: "I wish you the best today and always… not that you need it, because you're too busy worrying about everyone else to think about yourself. Time to let the universe take care of you for once! 🎉💕"
    }
  ];

  const reasonsILoveYou = [
    { icon: Heart, text: "Your contagious laughter", color: "text-pink-500" },
    { icon: Star, text: "Your kindness to everyone", color: "text-purple-500" },
    { icon: Sparkles, text: "The way you light up a room", color: "text-amber-500" },
    { icon: Gift, text: "Your thoughtfulness", color: "text-rose-500" },
    { icon: Coffee, text: "Our gossips", color: "text-indigo-500" },
    { icon: Music, text: "Your chit chats", color: "text-pink-500" }
  ];

  // Confetti animation on mount
  useEffect(() => {
    const colors = ['#FFB6C1', '#E6E6FA', '#FFDAB9', '#FFC0CB', '#DDA0DD'];
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setConfetti(newConfetti);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, photos.length]);

  // Pause autoplay when user interacts
  const handleManualChange = (newIndex) => {
    setCurrentSlide(newIndex);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    handleManualChange((currentSlide + 1) % photos.length);
  };

  const prevSlide = () => {
    handleManualChange((currentSlide - 1 + photos.length) % photos.length);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }
    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  const toggleEnvelope = (id) => {
    setOpenedEnvelope(openedEnvelope === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-amber-50 relative overflow-hidden">
      {/* Confetti Animation */}
      {confetti.map((item) => (
        <div
          key={item.id}
          className="absolute w-2 h-2 rounded-full animate-pulse"
          style={{
            left: `${item.left}%`,
            top: '-20px',
            backgroundColor: item.color,
            animation: `fall ${item.duration}s linear ${item.delay}s infinite`,
            opacity: 0.7
          }}
        />
      ))}

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Poppins:wght@300;400;500;600&display=swap');
      `}</style>

      {/* Header */}
      <header className="text-center pt-12 pb-8 px-4 animate-fade-in">
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="text-pink-400 mr-2" size={32} />
          <h1 
            className="text-5xl md:text-7xl text-pink-400 font-bold"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Happy Birthday!
          </h1>
          <Sparkles className="text-pink-400 ml-2" size={32} />
        </div>
        <p className="text-purple-600 text-lg md:text-xl font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
          To my beautiful best friend Aditi Prabhaaaaaaaa✨
        </p>
      </header>

      {/* Photo Carousel Section */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <div 
          ref={carouselRef}
          className="relative bg-white rounded-3xl shadow-2xl overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Image Container */}
          <div className="relative h-64 md:h-96">
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={photo.url}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-lg md:text-xl font-light text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="text-pink-400" size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="text-pink-400" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => handleManualChange(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Letters From My Heart - Interactive Envelopes */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <h2 
          className="text-4xl md:text-5xl text-center text-purple-500 mb-4 font-bold"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Letters From My Heart
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Click each envelope to open a special message 💌
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {letterEnvelopes.map((letter, index) => {
            const IconComponent = letter.icon;
            const isOpen = openedEnvelope === letter.id;
            
            return (
              <div
                key={letter.id}
                className="relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`
                }}
              >
                <button
                  onClick={() => toggleEnvelope(letter.id)}
                  className={`w-full ${letter.color} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <div className="flex flex-col items-center gap-4">
                    <IconComponent className="text-white" size={48} />
                    <h3 
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "'Dancing Script', cursive" }}
                    >
                      {letter.title}
                    </h3>
                    <p className="text-white/80 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      Tap to open
                    </p>
                  </div>
                </button>
                
                {isOpen && (
                  <div
                    className="absolute inset-0 bg-white rounded-3xl p-8 shadow-2xl"
                    style={{
                      animation: 'openLetter 0.6s ease-out both'
                    }}
                  >
                    <div className="flex flex-col h-full">
                      <IconComponent className="text-pink-400 mx-auto mb-4" size={40} />
                      <h3 
                        className="text-2xl font-bold text-purple-500 text-center mb-4"
                        style={{ fontFamily: "'Dancing Script', cursive" }}
                      >
                        {letter.title}
                      </h3>
                      <p 
                        className="text-gray-700 leading-relaxed flex-grow"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {letter.message}
                      </p>
                      <button
                        onClick={() => toggleEnvelope(letter.id)}
                        className="mt-4 text-pink-500 hover:text-pink-600 text-sm font-medium"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        Close ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Birthday Wishes Section */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <h2 
          className="text-4xl md:text-5xl text-center text-purple-500 mb-12 font-bold"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Birthday Wishes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wishes.map((wish, index) => (
            <div
              key={wish.id}
              className={`bg-gradient-to-br ${wish.color} rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300`}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="flex justify-center mb-4">
                <Sparkles className="text-pink-400" size={24} />
              </div>
              <p 
                className="text-gray-700 text-center leading-relaxed"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {wish.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reasons I Love You Section */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <h2 
          className="text-4xl md:text-5xl text-center text-purple-500 mb-12 font-bold"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Things I Love About You
        </h2>
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasonsILoveYou.map((reason, index) => {
              const IconComponent = reason.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 hover:shadow-md transition-all duration-300"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className={`${reason.color} flex-shrink-0`}>
                    <IconComponent size={32} />
                  </div>
                  <p 
                    className="text-gray-700 text-lg"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {reason.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer Signature */}
      <footer className="text-center pb-12 px-4">
        <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg">
          <p 
            className="text-pink-500 text-lg md:text-xl font-medium"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Made with love, from your best friend Aayushhhhh... ❤️
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes openLetter {
          from {
            opacity: 0;
            transform: scale(0.8) rotateY(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BirthdaySurprise;