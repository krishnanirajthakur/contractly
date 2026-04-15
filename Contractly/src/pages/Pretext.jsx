import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Pretext = () => {
  const [hasSeen, setHasSeen] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('seenPretext')) {
      navigate('/dashboard');
    } else {
      setLoading(false);
    }
  }, [navigate]);

  const handleEnter = () => {
    localStorage.setItem('seenPretext', 'true');
    document.body.classList.add('fade-out');
    setTimeout(() => navigate('/dashboard'), 600);
  };

  if (loading) return <div className="flex items-center justify-center h-screen bg-slate-900"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div></div>;

  return (
    <div className="h-screen bg-slate-900 flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Spline Scene - replace URL with your scene */}
      <iframe 
        src="https://my.spline.design/your-scene-url/" 
        className="w-full h-[70vh] max-w-4xl rounded-2xl shadow-2xl"
        frameBorder="0"
        onLoad={() => setLoading(false)}
      />
      <div className="mt-8 space-y-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-linear-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Contractly
        </h1>
        <p className="text-xl text-slate-400 max-w-md mx-auto">
          Government Infrastructure Management PWA
        </p>
        <button 
          onClick={handleEnter}
          className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] text-lg"
        >
          Enter Dashboard
        </button>
      </div>
      <style jsx>{`
        .fade-out * {
          animation: fadeOut 0.6s ease-out forwards;
        }
        @keyframes fadeOut {
          to { opacity: 0; transform: translateY(20px); }
        }
      `}</style>
    </div>
  );
};

export default Pretext;

