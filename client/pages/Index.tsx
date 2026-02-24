import { useState, useEffect, useRef } from "react";
import {
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Cake,
  Gift,
  PartyPopper,
  Sparkles,
} from "lucide-react";
import {
  createConfetti,
  createHeartConfetti,
  createBalloonRise,
} from "@/lib/confetti";
import Spline from "@splinetool/react-spline";

export default function Index() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [loading, setLoading] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [cardHovered, setCardHovered] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [revealedCards, setRevealedCards] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
  ]);
  const [quizAnswered, setQuizAnswered] = useState<number[]>([-1, -1, -1, -1]);
  const [giftOpen, setGiftOpen] = useState(false);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);

  // Simple state for Spline loading
  const [splineLoading, setSplineLoading] = useState(true);

  const pages = [
    { title: "Happy Birthday!", id: "cover" },
    { title: "Sweet Messages", id: "messages" },
    { title: "Reasons I Adore You", id: "reasons" },
    { title: "Birthday Quiz", id: "quiz" },
    { title: "Your Gift", id: "gift" },
    { title: "One More Thing...", id: "surprise" },
  ];

  // Countdown Timer
  useEffect(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    let birthdayDate = new Date(currentYear, 1, 25);

    if (now > birthdayDate) {
      birthdayDate = new Date(currentYear + 1, 1, 25);
    }

    const targetDate = birthdayDate.getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Music control
  useEffect(() => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked by browser");
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [musicPlaying]);

  const toggleMusic = () => {
    setMusicPlaying(!musicPlaying);
  };

  const toggleCard = (index: number) => {
    const newCards = [...revealedCards];
    newCards[index] = !newCards[index];
    setRevealedCards(newCards);
  };

  const handleQuizAnswer = (quizIndex: number, optionIndex: number) => {
    const newAnswered = [...quizAnswered];
    newAnswered[quizIndex] = optionIndex;
    setQuizAnswered(newAnswered);
    createConfetti();
  };

  const openGift = () => {
    setGiftOpen(true);
    createHeartConfetti();
    createBalloonRise();
    // Reset loading state when opening gift
    setSplineLoading(true);
  };

  const revealSurprise = () => {
    setSurpriseRevealed(true);
    createConfetti();
    createHeartConfetti();
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSplineLoad = (spline) => {
    setSplineLoading(false);

    // Set the camera zoom to 0.5
    if (spline) {
      spline.setZoom(0.5);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-amber-50 to-rose-50 flex items-center justify-center overflow-hidden">
        <div className="text-center">
          <div className="inline-block mb-6">
            <div className="animate-bounce text-6xl">🎂</div>
          </div>
          <h1 className="text-4xl font-bold text-rose-800 mb-2">
            Happy Birthday!
          </h1>
          <p className="text-rose-600 text-lg">Loading your special day...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-amber-50 to-rose-50 overflow-x-hidden">
      {/* Continuous Heart Ripple Effect */}
      <div className="continuous-ripple">
        <div className="ripple-heart ripple-heart-1">💕</div>
        <div className="ripple-heart ripple-heart-2">💕</div>
        <div className="ripple-heart ripple-heart-3">💕</div>
      </div>

      {/* Background Audio */}
      <audio
        ref={audioRef}
        src="https://cdn.builder.io/o/assets%2Fa74a90bec1d2403b939b1779f1786bee%2Fd29d7608d8c34d979917125a2a47c66f?alt=media&token=e934eb60-6933-435b-ad6e-70578bf343e9&apiKey=a74a90bec1d2403b939b1779f1786bee"
        loop
      />

      {/* Floating Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={`heart-${i}`}
            className="absolute text-2xl opacity-60 animate-float"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            💕
          </div>
        ))}

        {[0, 1, 2].map((i) => (
          <div
            key={`balloon-${i}`}
            className="absolute text-3xl opacity-70 animate-float"
            style={{
              right: `${10 + i * 15}%`,
              top: `${30 + i * 20}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            🎈
          </div>
        ))}

        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute text-xl opacity-50 animate-shine"
            style={{
              left: `${20 + i * 15}%`,
              top: `${40 + i * 12}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Music Toggle Button */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-gradient-to-r from-rose-400 to-rose-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 animate-pulse"
        title={musicPlaying ? "Turn Music Off" : "Turn Music On"}
      >
        {musicPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Main Content - Birthday Card */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <div
          className={`relative w-full max-w-4xl min-h-[600px] max-h-[85vh] transition-all duration-700 ${cardHovered ? "scale-105" : "scale-100"}`}
          onMouseEnter={() => setCardHovered(true)}
          onMouseLeave={() => setCardHovered(false)}
        >
          {/* Card Container with Decorative Borders */}
          <div
            className={`absolute inset-0 rounded-3xl shadow-2xl overflow-hidden transition-all duration-700 ${cardHovered ? "shadow-rose-300/50 shadow-2xl" : "shadow-lg"
              }`}
            style={{
              perspective: "1000px",
              transformStyle: "preserve-3d",
              transform: cardHovered ? "rotateY(15deg)" : "rotateY(0deg)",
            }}
          >
            {/* Card Background - Cream/Rose */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-rose-50 to-amber-50 z-0" />

            {/* Decorative Pattern */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-40 h-40 bg-rose-200 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-amber-100 rounded-full blur-3xl" />
            </div>

            {/* Card Content */}
            <div className="relative z-10 w-full h-full flex flex-col p-12 overflow-y-auto">
              {/* Cover Page – refined */}
              {currentPage === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
                  {/* Top mini label */}
                  <p className="text-xs tracking-[0.25em] uppercase text-rose-500 mb-4">
                    A Little Birthday Website For Tanviuu!
                  </p>

                  {/* Cake + Name block */}
                  <div className="mb-8 flex flex-col items-center">
                    <div className="mb-6 flex items-center justify-center">
                      <div className="relative">
                        <div className="absolute -inset-3 bg-rose-200/40 blur-xl rounded-full" />
                        <span className="relative text-6xl md:text-7xl">🎂</span>
                      </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-500 to-rose-700 mb-3">
                      Happy Birthday, Tanvi
                    </h1>

                    <p className="text-sm md:text-base text-rose-700/90 font-medium">
                      for the girl who makes ordinary days feel a little bit magical ✨
                    </p>

                    <p className="mt-2 text-xs md:text-sm text-rose-500 font-semibold">
                      (yes, this whole site is just for you)
                    </p>
                  </div>

                  {/* Center card with countdown */}
                  <div className="mt-4 bg-white/70 backdrop-blur-xl rounded-3xl px-8 py-7 md:px-10 md:py-8 border border-rose-200 shadow-[0_18px_45px_rgba(244,114,182,0.20)] max-w-md w-full">
                    <p className="text-[0.75rem] md:text-sm tracking-[0.18em] uppercase text-rose-600 font-semibold mb-4">
                      Next little celebration in
                    </p>

                    <div className="grid grid-cols-4 gap-3 md:gap-4">
                      {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Minutes", value: timeLeft.minutes },
                        { label: "Seconds", value: timeLeft.seconds },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="text-center bg-rose-50/70 rounded-2xl py-3 md:py-3.5 border border-rose-100"
                        >
                          <div className="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-rose-500 to-rose-700">
                            {String(item.value).padStart(2, "0")}
                          </div>
                          <p className="text-[0.65rem] md:text-xs text-rose-600 font-medium mt-1">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* small subline */}
                    <p className="mt-4 text-[0.7rem] md:text-xs text-rose-500">
                      because one birthday isn't enough for someone like you 💕
                    </p>
                  </div>
                </div>
              )}

              {/* Sweet Messages Page */}
              {currentPage === 1 && (
                <div className="flex flex-col h-full animate-fade-in">
                  <h2 className="text-4xl font-bold text-center mb-4 text-rose-800">
                    Sweet Messages 💌
                  </h2>
                  <p className="text-center text-rose-600 text-sm font-semibold mb-6">
                    ✨ Tap each box to reveal the message ✨
                  </p>
                  <div className="flex flex-wrap gap-6 flex-1 items-center justify-center overflow-y-auto">
                    {/* Rose Gift Box 1 */}
                    <button
                      onClick={() => toggleCard(0)}
                      className="relative group hover:scale-110 transition-transform duration-100 cursor-pointer"
                    >
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-20">
                        <div className="flex gap-2">
                          <div className="relative">
                            <div className="w-6 h-3 bg-rose-300"></div>
                            <div className="w-8 h-3 bg-rose-400"></div>
                            <div className="w-8 h-3 bg-rose-300"></div>
                            <div className="w-6 h-3 bg-rose-200"></div>
                          </div>
                          <div className="relative">
                            <div className="w-6 h-3 bg-rose-300"></div>
                            <div className="w-8 h-3 bg-rose-400"></div>
                            <div className="w-8 h-3 bg-rose-300"></div>
                            <div className="w-6 h-3 bg-rose-200"></div>
                          </div>
                        </div>
                        <div className="absolute top-1 left-1/2 -translate-x-1/2">
                          <div className="w-8 h-4 bg-rose-600 border-2 border-white"></div>
                        </div>
                        <div className="absolute top-12 left-4">
                          <div className="w-4 h-3 bg-rose-400"></div>
                          <div className="w-3 h-3 bg-rose-300 ml-0.5"></div>
                          <div className="w-2 h-3 bg-rose-200 ml-1"></div>
                        </div>
                        <div className="absolute top-12 right-4">
                          <div className="w-4 h-3 bg-rose-400"></div>
                          <div className="w-3 h-3 bg-rose-300"></div>
                          <div className="w-2 h-3 bg-rose-200"></div>
                        </div>
                      </div>
                      <div className="w-24 h-32 bg-rose-100 border-4 border-rose-500 relative shadow-[8px_8px_0px_0px_rgba(244,63,94,0.3)]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full bg-rose-300 border-x-2 border-rose-500"></div>
                        <div className="absolute top-2 left-2 w-3 h-3 bg-rose-50"></div>
                        <div className="absolute top-2 right-2 w-3 h-3 bg-rose-50"></div>
                        <div className="absolute bottom-2 left-2 w-4 h-4 bg-rose-300"></div>
                        <div className="absolute bottom-2 right-2 w-4 h-4 bg-rose-300"></div>
                        {revealedCards[0] && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-400/90 rounded text-xs font-bold text-white text-center p-2">
                            You light up every room!
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Burgundy Gift Box 2 */}
                    <button
                      onClick={() => toggleCard(1)}
                      className="relative group hover:scale-110 transition-transform duration-100 cursor-pointer"
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20">
                        <div className="relative">
                          <div className="w-2 h-2 bg-rose-600 mx-auto"></div>
                          <div className="w-6 h-2 bg-rose-700 mx-auto"></div>
                          <div className="w-10 h-2 bg-rose-600"></div>
                          <div className="w-6 h-2 bg-rose-700 mx-auto"></div>
                          <div className="w-2 h-2 bg-rose-600 mx-auto"></div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-amber-200 border border-amber-400"></div>
                        </div>
                      </div>
                      <div className="w-28 h-28 bg-rose-200 border-4 border-rose-700 relative shadow-[8px_8px_0px_0px_rgba(159,18,57,0.3)]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-full bg-rose-400 border-x-2 border-rose-700"></div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-10 bg-rose-400 border-y-2 border-rose-700"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-rose-500 border-4 border-white">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-rose-300"></div>
                        </div>
                        <div className="absolute top-1 left-1 w-2 h-2 bg-rose-100"></div>
                        <div className="absolute top-1 right-1 w-2 h-2 bg-rose-100"></div>
                        <div className="absolute bottom-1 left-1 w-2 h-2 bg-rose-400"></div>
                        <div className="absolute bottom-1 right-1 w-2 h-2 bg-rose-400"></div>
                        {revealedCards[1] && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-600/90 rounded text-xs font-bold text-white text-center p-2">
                            Your smile is contagious!
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Cream/Gold Gift Box 3 */}
                    <button
                      onClick={() => toggleCard(2)}
                      className="relative group hover:scale-110 transition-transform duration-100 cursor-pointer"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20">
                        <div className="relative">
                          <div className="flex gap-2">
                            <div>
                              <div className="w-3 h-2 bg-amber-300"></div>
                              <div className="w-3 h-2 bg-amber-400"></div>
                            </div>
                            <div>
                              <div className="w-3 h-2 bg-amber-300"></div>
                              <div className="w-3 h-2 bg-amber-400"></div>
                            </div>
                          </div>
                          <div className="w-8 h-2 bg-amber-400"></div>
                          <div className="w-6 h-2 bg-amber-300 mx-auto"></div>
                          <div className="w-4 h-2 bg-amber-400 mx-auto"></div>
                          <div className="w-2 h-2 bg-amber-300 mx-auto"></div>
                        </div>
                      </div>
                      <div className="w-32 h-24 bg-amber-50 border-4 border-amber-500 relative shadow-[8px_8px_0px_0px_rgba(217,119,6,0.3)]">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-8 bg-amber-200 border-y-2 border-amber-500"></div>
                        <div className="absolute top-2 left-3 w-3 h-3 bg-amber-300 border border-amber-400"></div>
                        <div className="absolute top-2 right-5 w-3 h-3 bg-amber-300 border border-amber-400"></div>
                        <div className="absolute bottom-2 left-5 w-3 h-3 bg-amber-300 border border-amber-400"></div>
                        <div className="absolute bottom-2 right-6 w-3 h-3 bg-amber-300 border border-amber-400"></div>
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                          <div className="flex gap-1">
                            <div className="w-5 h-5 bg-amber-400 border-2 border-white"></div>
                            <div className="w-5 h-5 bg-amber-400 border-2 border-white"></div>
                          </div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-amber-500 border-2 border-white"></div>
                        </div>
                        {revealedCards[2] && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-amber-400/90 rounded text-xs font-bold text-white text-center p-2">
                            You deserve all the happiness!
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Dusty Rose Gift Box 4 */}
                    <button
                      onClick={() => toggleCard(3)}
                      className="relative group hover:scale-110 transition-transform duration-100 cursor-pointer"
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                        <div className="flex gap-1">
                          <div>
                            <div className="w-5 h-2 bg-rose-300"></div>
                            <div className="w-6 h-2 bg-rose-400"></div>
                            <div className="w-5 h-2 bg-rose-300"></div>
                          </div>
                          <div>
                            <div className="w-5 h-2 bg-rose-300"></div>
                            <div className="w-6 h-2 bg-rose-400"></div>
                            <div className="w-5 h-2 bg-rose-300"></div>
                          </div>
                        </div>
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-5 h-4 bg-rose-600 border-2 border-white"></div>
                      </div>
                      <div className="w-20 h-28 bg-rose-100 border-4 border-rose-500 relative shadow-[8px_8px_0px_0px_rgba(225,29,72,0.3)]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-full bg-rose-300 border-x-2 border-rose-500"></div>
                        <div className="absolute top-3 left-2 right-2 h-2 bg-rose-200"></div>
                        <div className="absolute top-6 left-2 right-2 h-2 bg-rose-100"></div>
                        <div className="absolute top-9 left-2 right-2 h-2 bg-rose-200"></div>
                        <div className="absolute bottom-9 left-2 right-2 h-2 bg-rose-100"></div>
                        <div className="absolute bottom-6 left-2 right-2 h-2 bg-rose-200"></div>
                        <div className="absolute bottom-3 left-2 right-2 h-2 bg-rose-100"></div>
                        <div className="absolute top-2 left-2 w-2 h-2 bg-rose-50"></div>
                        <div className="absolute top-2 right-2 w-2 h-2 bg-rose-50"></div>
                        {revealedCards[3] && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-500/90 rounded text-xs font-bold text-white text-center p-2">
                            You are one of a kind!
                          </div>
                        )}
                      </div>
                    </button>

                    {/* Deep Rose Gift Box 5 */}
                    <button
                      onClick={() => toggleCard(4)}
                      className="relative group hover:scale-110 transition-transform duration-100 cursor-pointer"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20">
                        <div className="relative">
                          <div className="w-2 h-2 bg-rose-700 mx-auto"></div>
                          <div className="w-2 h-2 bg-rose-600 mx-auto"></div>
                          <div className="flex gap-0 justify-center">
                            <div className="w-2 h-2 bg-rose-600"></div>
                            <div className="w-3 h-3 bg-rose-800 border border-rose-900"></div>
                            <div className="w-2 h-2 bg-rose-600"></div>
                          </div>
                          <div className="w-2 h-2 bg-rose-600 mx-auto"></div>
                          <div className="w-2 h-2 bg-rose-700 mx-auto"></div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white"></div>
                        </div>
                      </div>
                      <div className="w-28 h-28 bg-rose-100 border-4 border-rose-800 relative shadow-[8px_8px_0px_0px_rgba(136,19,55,0.3)]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                          <div className="flex gap-1">
                            <div className="w-6 h-6 bg-rose-600 border-2 border-white"></div>
                            <div className="w-6 h-6 bg-rose-600 border-2 border-white"></div>
                          </div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-rose-700 border-2 border-white">
                            <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-rose-300"></div>
                          </div>
                        </div>
                        <div className="absolute top-1 left-1 w-2 h-2 bg-rose-50"></div>
                        <div className="absolute top-1 right-1 w-2 h-2 bg-rose-50"></div>
                        <div className="absolute bottom-1 left-1 w-2 h-2 bg-rose-400"></div>
                        <div className="absolute bottom-1 right-1 w-2 h-2 bg-rose-400"></div>
                        {revealedCards[4] && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-rose-700/90 rounded text-xs font-bold text-white text-center p-2">
                            Life is better with you!
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Reasons Page */}
              {currentPage === 2 && (
                <div className="flex flex-col h-full animate-fade-in">
                  <h2 className="text-4xl font-bold text-center mb-8 text-rose-800">
                    Reasons I Adore You ✨
                  </h2>
                  <div className="space-y-3 flex-1 overflow-y-auto pr-4">
                    {[
                      "✨ Your infectious voice brightens my darkest days!",
                      "💖 The way you care about me and others is truly awesome",
                      "🌈 You find joy in the smallest things in life",
                      "🎯 Your determination and drive are remarkable",
                      "🎨 You see beauty where others see nothing",
                      "🌍 You make the world a better place just by being in it",
                      "💪 Your strength in difficult times amazes me",
                      "🎭 Your authenticity and realness are refreshing",
                    ].map((reason, idx) => (
                      <div
                        key={idx}
                        className="bg-gradient-to-r from-rose-100/80 to-amber-50/80 rounded-lg p-4 shadow-md card-glow animate-slide-in border border-rose-200/50"
                        style={{
                          animationDelay: `${idx * 0.05}s`,
                        }}
                      >
                        <p className="text-sm text-rose-900 font-semibold">
                          {reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quiz Page */}
              {currentPage === 3 && (
                <div className="flex flex-col h-full animate-fade-in">
                  <h2 className="text-4xl font-bold text-center mb-6 text-rose-800">
                    Birthday Quiz 🎉
                  </h2>
                  <div className="space-y-4 flex-1 overflow-y-auto pr-4">
                    {[
                      {
                        question:
                          "What is your favorite thing about celebrations?",
                        options: ["Cake", "People", "Memories"],
                      },
                      {
                        question: "How do you like to spend your birthday?",
                        options: ["Party", "Quiet time", "Adventure"],
                      },
                      {
                        question: "What makes you feel loved?",
                        options: ["Gifts", "Quality time", "Kind words"],
                      },
                      {
                        question: "What's your birthday vibe?",
                        options: ["Glam & bold", "Cozy & chill", "Fun & silly"],
                      },
                    ].map((quiz, idx) => (
                      <div
                        key={idx}
                        className="bg-white/80 backdrop-blur-md rounded-lg p-4 shadow-md card-glow border border-rose-100"
                      >
                        <h3 className="text-lg font-bold text-rose-800 mb-3">
                          {quiz.question}
                        </h3>
                        <div className="grid grid-cols-3 gap-2">
                          {quiz.options.map((option, optIdx) => (
                            <button
                              key={optIdx}
                              onClick={() =>
                                quizAnswered[idx] === -1 &&
                                handleQuizAnswer(idx, optIdx)
                              }
                              disabled={quizAnswered[idx] !== -1}
                              className={`p-2 rounded text-xs font-semibold transition-all duration-300 ${quizAnswered[idx] === optIdx
                                ? "bg-gradient-to-r from-rose-400 to-rose-600 text-white"
                                : quizAnswered[idx] !== -1
                                  ? "bg-stone-200 text-stone-500"
                                  : "bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200"
                                }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gift Page with Sweet Loading Message */}
              {currentPage === 4 && (
                <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
                  <h2 className="text-4xl font-bold mb-4 text-rose-800">
                    Your Gift ✨
                  </h2>

                  {!giftOpen ? (
                    <button
                      onClick={openGift}
                      className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-400 to-rose-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                    >
                      Open Gift
                    </button>
                  ) : (
                    <div className="relative w-full max-w-xl h-80 mt-4 rounded-2xl overflow-hidden border-2 border-rose-300 shadow-xl bg-white/40 backdrop-blur-md">
                      {/* Sweet loading message before Spline loads */}
                      {splineLoading && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 to-amber-50 z-10">
                          <div className="text-center">
                            <div className="animate-pulse text-5xl mb-4">🎁</div>
                            <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700 mb-2">
                              Wrapping up your 3D surprise...
                            </p>
                            <p className="text-sm text-rose-600 font-medium">
                              Just a moment, gorgeous! ✨
                            </p>
                            <p className="text-xs text-rose-400 mt-2">
                              Your special gift is getting ready...
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Spline 3D Model */}
                      <div className={`w-full h-full ${splineLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}`}>
                        <Spline
                          scene="https://prod.spline.design/WzpYKYDHSw5aRtuw/scene.splinecode"
                          onLoad={handleSplineLoad}
                        />
                      </div>

                      {/* Watermark Cover */}
                      <div className="absolute bottom-4 right-3 w-30 h-11 rounded-md backdrop-blur-lg bg-gradient-to-r from-rose-200/95 to-amber-100/95 border border-rose-300/70 shadow-lg flex items-center justify-center z-20">
                        <div className="flex items-center gap-2">
                          <Sparkles className="text-rose-500" size={14} />
                          <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-rose-800">
                            Made with Love 💖
                          </span>
                          <Sparkles className="text-rose-400" size={14} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Surprise Page */}
              {currentPage === 5 && (
                <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
                  <h2 className="text-4xl font-bold mb-8 text-rose-800">
                    One More Thing... 💝
                  </h2>
                  {!surpriseRevealed ? (
                    <button
                      onClick={revealSurprise}
                      className="bg-gradient-to-r from-rose-400 to-rose-600 hover:from-rose-500 hover:to-rose-700 text-white px-8 py-4 rounded-lg text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      Click to Reveal
                    </button>
                  ) : (
                    <div className="animate-slide-up max-w-lg">
                      <div className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-2xl p-8 shadow-lg card-glow border-2 border-rose-200">
                        <div className="mb-6 flex justify-center gap-3 text-3xl">
                          <span className="animate-bounce">✨</span>
                          <span
                            className="animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          >
                            💕
                          </span>
                          <span
                            className="animate-bounce"
                            style={{ animationDelay: "0.4s" }}
                          >
                            🎀
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700 mb-6">
                          A Message Just For You, Gorgeous! 💖
                        </p>
                        <p className="text-sm text-rose-900 leading-relaxed mb-6 font-medium">
                          On this incredibly special day, I want the whole world
                          to know how absolutely amazing you are! ✨ You're not
                          just a friend, you're a ray of pure sunshine that
                          brightens every single moment. 🌟
                        </p>
                        <div className="bg-white/70 rounded-lg p-4 mb-4 border border-rose-200">
                          <p className="text-xs text-rose-800 leading-relaxed">
                            Your kindness knows no bounds 💝 • Your laugh is
                            pure magic ✨ • Your strength inspires me daily 💪 •
                            Your beauty radiates from within 🌸 • You deserve
                            every happiness in the universe 🌈
                          </p>
                        </div>
                        <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700">
                          Wishing you a day as beautiful & fabulous as YOU! 👑💫
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Page Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${currentPage === idx
                    ? "bg-gradient-to-r from-rose-400 to-rose-600 w-8"
                    : "bg-rose-300 hover:bg-rose-400"
                    }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            {currentPage > 0 && (
              <button
                onClick={prevPage}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
              >
                <ChevronLeft className="text-rose-600" size={24} />
              </button>
            )}
            {currentPage < pages.length - 1 && (
              <button
                onClick={nextPage}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
              >
                <ChevronRight className="text-rose-600" size={24} />
              </button>
            )}
          </div>

          {/* Top Border Decorations */}
          <div className="absolute top-0 left-0 right-0 flex justify-around items-center h-20 pointer-events-none">
            <div
              className="w-4 h-4 bg-rose-400 rounded-full animate-bounce"
              style={{ animationDelay: "0s", animationDuration: "2s" }}
            />
            <div
              className="w-3 h-3 bg-amber-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s", animationDuration: "2s" }}
            />
            <PartyPopper className="text-rose-500 animate-pulse" size={28} />
            <div
              className="w-4 h-4 bg-rose-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.4s", animationDuration: "2s" }}
            />
            <Sparkles className="text-amber-400 animate-pulse" size={24} />
            <div
              className="w-3 h-3 bg-rose-200 rounded-full animate-bounce"
              style={{ animationDelay: "0.6s", animationDuration: "2s" }}
            />
            <div
              className="w-4 h-4 bg-rose-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.8s", animationDuration: "2s" }}
            />
          </div>

          {/* Bottom Border Decorations */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-around items-center h-20 pointer-events-none">
            <div
              className="w-3 h-3 bg-rose-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s", animationDuration: "2s" }}
            />
            <Cake className="text-rose-500 animate-pulse" size={28} />
            <div
              className="w-4 h-4 bg-amber-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.3s", animationDuration: "2s" }}
            />
            <Gift className="text-rose-600 animate-pulse" size={26} />
            <div
              className="w-4 h-4 bg-rose-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.5s", animationDuration: "2s" }}
            />
            <Sparkles className="text-amber-400 animate-pulse" size={24} />
            <div
              className="w-3 h-3 bg-rose-200 rounded-full animate-bounce"
              style={{ animationDelay: "0.7s", animationDuration: "2s" }}
            />
          </div>

          {/* Left Border Decorations */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-around items-center w-20 pointer-events-none">
            <div
              className="w-4 h-4 bg-rose-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s", animationDuration: "2s" }}
            />
            <Gift className="text-rose-500 animate-pulse" size={26} />
            <div
              className="w-3 h-3 bg-rose-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.4s", animationDuration: "2s" }}
            />
            <Sparkles className="text-amber-400 animate-pulse" size={24} />
            <div
              className="w-4 h-4 bg-amber-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.6s", animationDuration: "2s" }}
            />
            <PartyPopper className="text-rose-600 animate-pulse" size={26} />
            <div
              className="w-3 h-3 bg-rose-200 rounded-full animate-bounce"
              style={{ animationDelay: "0.8s", animationDuration: "2s" }}
            />
          </div>

          {/* Right Border Decorations */}
          <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-around items-center w-20 pointer-events-none">
            <div
              className="w-3 h-3 bg-rose-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.3s", animationDuration: "2s" }}
            />
            <Sparkles className="text-amber-400 animate-pulse" size={24} />
            <div
              className="w-4 h-4 bg-rose-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.5s", animationDuration: "2s" }}
            />
            <Cake className="text-rose-500 animate-pulse" size={26} />
            <div
              className="w-4 h-4 bg-rose-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.7s", animationDuration: "2s" }}
            />
            <Gift className="text-rose-600 animate-pulse" size={26} />
            <div
              className="w-3 h-3 bg-amber-300 rounded-full animate-bounce"
              style={{ animationDelay: "0.9s", animationDuration: "2s" }}
            />
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-2 left-2 pointer-events-none">
            <Sparkles
              className="text-amber-400 animate-spin"
              size={32}
              style={{ animationDuration: "4s" }}
            />
          </div>
          <div className="absolute top-2 right-2 pointer-events-none">
            <Sparkles
              className="text-rose-400 animate-spin"
              size={32}
              style={{ animationDuration: "4s" }}
            />
          </div>
          <div className="absolute bottom-2 left-2 pointer-events-none">
            <Sparkles
              className="text-rose-300 animate-spin"
              size={32}
              style={{ animationDuration: "4s" }}
            />
          </div>
          <div className="absolute bottom-2 right-2 pointer-events-none">
            <Sparkles
              className="text-rose-500 animate-spin"
              size={32}
              style={{ animationDuration: "4s" }}
            />
          </div>

          {/* Scattered Confetti Elements */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-pulse pointer-events-none"
              style={{
                backgroundColor: [
                  "#fda4af", // rose-300
                  "#fcd34d", // amber-300
                  "#fb7185", // rose-400
                  "#fecdd3", // rose-200
                  "#e11d48", // rose-600
                ][i % 5],
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
                opacity: 0.6,
              }}
            />
          ))}

          {/* Card Open Glow Effect */}
          {cardHovered && (
            <div className="absolute -inset-8 bg-gradient-to-r from-rose-300 to-amber-200 rounded-3xl blur-xl opacity-20 -z-10" />
          )}
        </div>
      </div>
    </div>
  );
}