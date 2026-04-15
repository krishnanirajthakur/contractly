import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();

  // In a real app we'd fetch this based on ID
  const project = { id, name: 'National Highway 44 Expansion', status: 'On Track', budget: '₹450 Cr' };

  return (
    <div className="space-y-6 fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link to="/dashboard" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-white">{project.name}</h2>
          <p className="text-slate-400 text-sm font-medium">{project.status} • Budget: {project.budget}</p>
        </div>
      </div>

      {/* Smart Allocation Section */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-400 to-cyan-300">
            Smart Allocation
          </h3>
          <ShieldCheck className="text-emerald-500" size={24} />
        </div>
        
        <p className="text-slate-400 text-sm mb-4">Real-time dynamic fund distribution governed by smart contracts.</p>

        {/* Progress Bar Visualization */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-slate-400 font-medium mb-2 uppercase tracking-wide">
            <span>Disbursed (40%)</span>
            <span>Bonus (15%)</span>
            <span>Escrowed (45%)</span>
          </div>
          <div className="h-4 w-full flex rounded-full overflow-hidden bg-slate-900 border border-slate-700">
            <div className="bg-emerald-500 h-full border-r border-emerald-600 transition-all duration-1000" style={{ width: '40%' }}></div>
            <div className="bg-amber-500 h-full border-r border-amber-600 opacity-50 relative group transition-all duration-1000" style={{ width: '15%' }}>
               <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-all"></div>
            </div>
            <div className="bg-slate-700 flex-1 h-full relative" style={{ width: '45%' }}>
               <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)' }}></div>
            </div>
          </div>
          <div className="flex justify-between mt-3 text-xs">
            <div className="flex items-center space-x-1 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-500"></span><span>Initial Award</span></div>
            <div className="flex items-center space-x-1 text-amber-500"><span className="w-2 h-2 rounded-full bg-amber-500"></span><span>Bonus Slot</span></div>
            <div className="flex items-center space-x-1 text-slate-500"><span className="w-2 h-2 rounded-full bg-slate-600"></span><span>Remaining Allocation</span></div>
          </div>
        </div>
      </div>

      {/* Milestone Status Card */}
      <div className="bg-slate-800 border border-emerald-500/30 rounded-xl p-6 shadow-[0_0_30px_rgba(16,185,129,0.05)] relative overflow-hidden">
        <div className="absolute -right-10 -top-10 text-emerald-500/5">
          <CheckCircle size={150} />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 mb-2 font-medium">
              <Clock size={18} />
              <span>Pending Verification</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Earthworks & Foundation</h3>
            <p className="text-slate-400 text-sm">Contractor has marked 40% completion on-site. Field verification required to unlock next escrow tranche.</p>
          </div>
          
          <button className="whitespace-nowrap px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] focus:ring-4 focus:ring-emerald-500/30">
            Verify 40% Milestone
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
