import { Database } from 'lucide-react';

const ledgerData = [
  { id: 'TX-9902A', date: '2026-04-15 10:23 AM', entity: 'MegaCorp Engineering', action: '+15% Bonus Awarded', reason: 'Early completion of Phase 2', project: 'Smart City Solar Grid', status: 'Completed' },
  { id: 'TX-9884B', date: '2026-04-14 14:05 PM', entity: 'MetroBuild Ltd.', action: '40% Initial Release', reason: 'Escrow unlock upon verification', project: 'Metro Line V Development', status: 'Completed' },
  { id: 'TX-9871A', date: '2026-04-12 09:12 AM', entity: 'National Highways Auth.', action: '₹450 Cr Escrowed', reason: 'Project Initialization', project: 'National Highway 44 Expansion', status: 'Completed' },
  { id: 'TX-9865A', date: '2026-04-10 16:45 PM', entity: 'Bridges & Co.', action: '-5% Penalty deduction', reason: 'Missed safety compliance deadline', project: 'River crossing viaduct', status: 'Completed' },
];

const Ledger = () => {
  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center space-x-3 mb-2">
        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
          <Database size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-teal-300">
            Public Ledger
          </h2>
          <p className="text-slate-400 text-sm">Immutable record of smart contract allocations.</p>
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700/80 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="text-xs uppercase bg-slate-900/50 text-slate-400 border-b border-slate-700">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Transaction ID</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Timestamp</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Entity</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Action</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {ledgerData.map((row) => (
                <tr key={row.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400">
                    {row.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                    {row.date}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-200">
                    {row.entity}
                    <div className="text-xs text-slate-500 mt-1">{row.project}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${
                      row.action.includes('+') || row.action.includes('Bonus') ? 'bg-emerald-500/10 text-emerald-400' : 
                      row.action.includes('-') || row.action.includes('Penalty') ? 'bg-red-500/10 text-red-400' :
                      'bg-blue-500/10 text-blue-400'
                    }`}>
                      {row.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400 max-w-xs truncate">
                    {row.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ledger;
