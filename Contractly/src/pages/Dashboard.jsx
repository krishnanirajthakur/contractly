import { Link } from 'react-router-dom';
import { ArrowRight, Activity, TrendingUp, AlertCircle } from 'lucide-react';

const projects = [
  { id: 1, name: 'National Highway 44 Expansion', status: 'On Track', budget: '₹450 Cr', progress: 40 },
  { id: 2, name: 'Metro Line V Development', status: 'Delayed', budget: '₹1200 Cr', progress: 15 },
  { id: 3, name: 'Smart City Solar Grid', status: 'Completed', budget: '₹200 Cr', progress: 100 },
];

import { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/firestore';
import BiddingArena from '../components/BiddingArena';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalProjects: 0, completedKM: 0, budgetAllocated: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then(data => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div></div>;

  return (
    <div className="space-y-6 fade-in">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-400 to-teal-200">
            Active Projects
          </h2>
          <p className="text-slate-400 mt-1 text-sm md:text-base">Monitor and manage government infrastructure initiatives.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-emerald-500/30 transition-colors">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400"><Activity size={20} /></div>
            <h3 className="text-slate-300 font-medium tracking-wide">Total Projects</h3>
          </div>
          <p className="text-2xl font-bold">{stats.totalProjects}</p>
          {stats.totalProjects === 0 && <p className="text-sm text-slate-500 mt-1">No active government contracts found</p>}
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-blue-500/30 transition-colors">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><TrendingUp size={20} /></div>
            <h3 className="text-slate-300 font-medium tracking-wide">Completed KM</h3>
          </div>
          <p className="text-2xl font-bold">{stats.completedKM.toLocaleString()}</p>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-amber-500/30 transition-colors">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400"><AlertCircle size={20} /></div>
            <h3 className="text-slate-300 font-medium tracking-wide">Budget Allocated</h3>
          </div>
          <p className="text-2xl font-bold">₹{stats.budgetAllocated.toLocaleString()} Cr</p>
        </div>
      </div>

      {/* Bidding Arena */}
      <BiddingArena />


      {/* Projects List */}
      <div className="space-y-4">
        {projects.map(project => (
          <Link to={`/projects/${project.id}`} key={project.id} className="block group">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:border-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">{project.name}</h3>
                  <div className="flex items-center space-x-3 text-sm mt-1">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      project.status === 'On Track' ? 'bg-emerald-500/10 text-emerald-400' :
                      project.status === 'Delayed' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-blue-500/10 text-blue-400'
                    }`}>
                      {project.status}
                    </span>
                    <span className="text-slate-400 font-medium">{project.budget}</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-slate-900 transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
              {/* Simple progress bar preview */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-400 mb-1 font-medium">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                       project.status === 'Completed' ? 'bg-blue-500' :
                       project.status === 'Delayed' ? 'bg-amber-500' :
                       'bg-emerald-500'
                    }`} 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
