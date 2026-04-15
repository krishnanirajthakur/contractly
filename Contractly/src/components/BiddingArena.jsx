import { useState, useEffect } from 'react';
import { getBids } from '../services/firestore';
import { Trophy, Clock, TrendingUp, FileText } from 'lucide-react';

const BiddingArena = () => {
  const [bids, setBids] = useState([]);
  const [timeLeft, setTimeLeft] = useState('');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ quotation: '', days: '', qualityPlan: '' });

  useEffect(() => {
    getBids().then(data => {
      setBids(data);
      setLoading(false);
    });

    // Countdown timer (24h from now)
    const endTime = Date.now() + 24 * 60 * 60 * 1000;
    const interval = setInterval(() => {
      const diff = endTime - Date.now();
      if (diff <= 0) {
        setTimeLeft('Bidding Closed');
        clearInterval(interval);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours}h ${minutes}m`);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit bid logic
    console.log('Bid submitted:', formData);
    alert('Bid submitted! (Firestore integration needed)');
  };

  const calculateSmartScore = (bidAmount, days) => {
    const normalizedBid = 100 - (bidAmount / 10000000 * 100); // Lower bid = higher score
    const normalizedDays = 100 - (days / 365 * 100);
    return Math.round((normalizedBid * 0.6 + normalizedDays * 0.4));
  };

  // Top 5 bids sorted by smart score
  const topBids = bids.sort((a, b) => calculateSmartScore(b.bidAmount, b.days) - calculateSmartScore(a.bidAmount, a.days)).slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center bg-linear-to-r from-slate-800 to-slate-900 border border-emerald-500/30 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-400 to-teal-400 mb-4">
          MTHL Expansion - Phase 4
        </h1>
        <div className="flex items-center justify-center space-x-4">
          <Clock size={28} className="text-emerald-400" />
          <span className="text-2xl font-mono bg-slate-800 px-6 py-3 rounded-xl border border-slate-700">
            {timeLeft}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel: Leaderboard */}
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center space-x-3">
            <Trophy className="text-emerald-400" />
            <span>Leaderboard (Top 5)</span>
          </h2>
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-slate-700 rounded-xl"></div>
              <div className="h-12 bg-slate-700 rounded-xl"></div>
            </div>
          ) : topBids.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-slate-800 rounded-full flex items-center justify-center">
                <Trophy className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-400 mb-2">Waiting for initial bids...</h3>
              <p className="text-slate-500">Be the first to bid and secure the 40% Division!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {topBids.map((bid, index) => (
                <div key={bid.id || index} className="group bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500 rounded-xl p-6 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="w-10 h-10 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center font-bold text-slate-900 text-xl shadow-lg">
                      #{index + 1}
                    </div>
                    <div className="font-semibold text-slate-200">{bid.contractor_name || 'Anonymous'}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-slate-400">
                    <div>₹{bid.quotation?.toLocaleString()}</div>
                    <div>{bid.days} days</div>
                    <div className="text-emerald-400 font-bold text-lg col-span-2">{calculateSmartScore(bid.quotation, bid.days)} Smart Score</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Center Visual */}
        <div className="lg:col-span-1 flex flex-col items-center">
          <h2 className="text-2xl font-bold text-slate-100 mb-8">Progress</h2>
          <div className="w-full max-w-md bg-slate-800 rounded-full h-4 border border-slate-700 overflow-hidden shadow-inner">
            <div className="h-full bg-slate-700" style={{ width: '0%' }}></div>
          </div>
          <p className="mt-4 text-lg font-medium text-slate-400">Pending Initial 40% Allocation</p>
          <div className="mt-4 text-sm text-slate-500 space-y-1">
            <div>Initial (40%): Not awarded</div>
            <div>Bonus (15%): Locked</div>
            <div>Remaining (45%): Escrowed</div>
          </div>
        </div>

        {/* Right Panel: Bid Form */}
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center space-x-3">
            <TrendingUp className="text-emerald-400" />
            <span>Submit Your Bid</span>
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Quotation Amount (₹)</label>
              <input 
                type="number" 
                placeholder="Enter bid amount"
                className="w-full p-4 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                value={formData.quotation}
                onChange={(e) => setFormData({...formData, quotation: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Estimated Days (100%)</label>
              <input 
                type="number" 
                placeholder="Days required"
                className="w-full p-4 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                value={formData.days}
                onChange={(e) => setFormData({...formData, days: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Quality Assurance Plan</label>
              <textarea 
                placeholder="Outline your QA methodology..."
                className="w-full p-4 h-32 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-vertical"
                value={formData.qualityPlan}
                onChange={(e) => setFormData({...formData, qualityPlan: e.target.value})}
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-900 font-bold py-4 rounded-xl shadow-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all text-lg"
            >
              Submit Bid for 40% Division
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BiddingArena;

