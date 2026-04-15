import { NavLink } from 'react-router-dom';
import { Home, BookOpen } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      {/* Top Header */}
        <nav className="w-full max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white drop-shadow-md">Contractly</h1>
          </div>
          <div className="hidden md:flex space-x-6">
            <NavLink to="/dashboard" className={({isActive}) => `flex items-center space-x-1 hover:text-emerald-400 transition-colors ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400'}`}>
              <Home size={18} /><span>Dashboard</span>
            </NavLink>
            <NavLink to="/ledger" className={({isActive}) => `flex items-center space-x-1 hover:text-emerald-400 transition-colors ${isActive ? 'text-emerald-400 font-medium' : 'text-slate-400'}`}>
              <BookOpen size={18} /><span>Ledger</span>
            </NavLink>
          </div>
        </nav>
      </header>


      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 pb-24 md:pb-6 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 pb-safe z-10">
        <div className="flex justify-around items-center h-16">
          <NavLink to="/dashboard" className={({isActive}) => `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-emerald-200'}`}>
            <Home size={20} />
            <span className="text-[10px] font-medium tracking-wide">Dash</span>
          </NavLink>
          <NavLink to="/ledger" className={({isActive}) => `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-emerald-200'}`}>
            <BookOpen size={20} />
            <span className="text-[10px] font-medium tracking-wide">Ledger</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
