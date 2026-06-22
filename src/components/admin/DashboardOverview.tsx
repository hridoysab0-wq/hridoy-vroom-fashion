import React from 'react';
import { 
  BarChart, TrendingUp, Download, RefreshCw, Flame, AlertTriangle, CheckCircle 
} from 'lucide-react';

interface DashboardOverviewProps {
  dailySalesSimVal: number;
  weeklySalesSimVal: number;
  monthlySalesSimVal: number;
  yearlySalesSimVal: number;
  totalSales: number;
  totalCOGS: number;
  grossProfit: number;
  netProfitOrLoss: number;
  activityLogs: string[];
  systemAlerts: any[];
  onTriggerBackup: () => void;
  onTriggerRestore: () => void;
  onClearAlert: (id: number) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  dailySalesSimVal,
  weeklySalesSimVal,
  monthlySalesSimVal,
  yearlySalesSimVal,
  totalSales,
  totalCOGS,
  grossProfit,
  netProfitOrLoss,
  activityLogs,
  systemAlerts,
  onTriggerBackup,
  onTriggerRestore,
  onClearAlert
}) => {
  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Sales Aggregate Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3" id="sales-aggregate-cards">
        <div className="bg-[#111111] border border-zinc-900 p-3.5 rounded-lg" id="card-daily-sales">
          <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Daily Sales</span>
          <p className="text-base font-black text-[#D4AF37] font-mono mt-0.5">৳{dailySalesSimVal.toLocaleString()}</p>
        </div>
        <div className="bg-[#111111] border border-zinc-900 p-3.5 rounded-lg" id="card-weekly-sales">
          <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Weekly Sales</span>
          <p className="text-base font-black text-[#D4AF37] font-mono mt-0.5">৳{weeklySalesSimVal.toLocaleString()}</p>
        </div>
        <div className="bg-[#111111] border border-zinc-900 p-3.5 rounded-lg" id="card-monthly-sales">
          <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Monthly Sales</span>
          <p className="text-base font-black text-[#D4AF37] font-mono mt-0.5">৳{monthlySalesSimVal.toLocaleString()}</p>
        </div>
        <div className="bg-[#111111] border border-zinc-900 p-3.5 rounded-lg font-serif" id="card-yearly-sales">
          <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-mono">Yearly Target</span>
          <p className="text-base font-black text-white font-mono mt-0.5">৳{yearlySalesSimVal.toLocaleString()}</p>
        </div>
        <div className="bg-[#111111] border border-[#D4AF37]/30 p-3.5 rounded-lg lg:col-span-1 col-span-2" id="card-gross-revenue">
          <span className="text-[9px] uppercase tracking-wider text-green-400 font-mono block">Delivered Net Rev</span>
          <p className="text-lg font-black text-green-400 font-mono mt-0.5 font-sans">৳{totalSales.toLocaleString()}</p>
        </div>
      </div>

      {/* Profit & Loss Comprehensive Ledger Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="overview-financials-grid">
        {/* Profit/Loss Statement */}
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="accounting-ledger">
          <h3 className="text-xs font-black uppercase tracking-wider text-[#D4AF37] font-mono border-b border-zinc-900 pb-2 flex items-center justify-between">
            <span>Accounting Profit Ledger</span>
            <TrendingUp size={12} />
          </h3>

          <div className="space-y-2.5 text-[11px] font-sans">
            <div className="flex justify-between">
              <span className="text-zinc-400">Merchant Net Receipts</span>
              <span className="font-mono text-white font-bold">৳{totalSales.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Less: Wholesale Fabric COGS</span>
              <span className="font-mono text-red-500 font-bold">-৳{totalCOGS.toLocaleString()}</span>
            </div>
            <div className="border-t border-zinc-900 my-1 pt-1.5 flex justify-between font-bold text-sm">
              <span className="text-[#D4AF37]">Gross Profit Margin</span>
              <span className="font-mono text-[#D4AF37]">৳{grossProfit.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-zinc-550 italic">
              <span>Marketing Outflows</span>
              <span className="font-mono">৳0</span>
            </div>
            <div className="flex justify-between text-zinc-550 italic">
              <span>MFS Bank Transfer Fees</span>
              <span className="font-mono">৳0</span>
            </div>
            <div className="border-t border-zinc-800 pt-2 flex justify-between items-baseline font-black">
              <span className="text-zinc-200">Net Estimated Profit</span>
              <span className={`font-mono text-base ${netProfitOrLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                ৳{netProfitOrLoss.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Live SVG Graph Performance */}
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl md:col-span-2 space-y-4" id="graph-panel">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] font-mono border-b border-zinc-900 pb-2">
            Hourly Sales Performance Stream BDT
          </h3>
          <div className="h-40 flex items-end justify-between px-3 pt-6 border-b border-zinc-900 pb-3 gap-3">
            {[
              { l: '08:00', v: totalSales * 0.1 },
              { l: '10:00', v: totalSales * 0.2 },
              { l: '12:00', v: totalSales * 0.15 },
              { l: '14:00', v: totalSales * 0.3 },
              { l: '16:00', v: totalSales * 0.25 },
              { l: '18:00', v: totalSales * 0.1 }
            ].map((d, i) => {
              const maxVal = Math.max(totalSales, 5000);
              const pct = maxVal > 0 ? (d.v / maxVal) * 100 : 20;
              const heightPct = `${Math.min(100, Math.max(10, pct))}%`;
              return (
                <div key={i} className="flex-1 flex flex-col items-center group cursor-help h-full justify-end">
                  <div className="text-[9px] font-mono font-bold text-zinc-500 opacity-0 group-hover:opacity-100 transition duration-150 mb-1">
                    ৳{Math.round(d.v).toLocaleString()}
                  </div>
                  <div 
                    className="w-full bg-zinc-850 group-hover:bg-[#D4AF37] border-t border-[#D4AF37]/45 transition-all duration-300 rounded-t-sm" 
                    style={{ height: heightPct }} 
                  />
                  <span className="text-[9px] font-mono text-zinc-500 mt-2 block">{d.l}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Alerts and Activity Logs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="logs-and-alerts-panels">
        {/* Alerts Box */}
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="live-alerts">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] font-mono border-b border-zinc-900 pb-2 flex items-center justify-between">
            <span>Critical Node Alerts</span>
            <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
          </h3>
          <div className="space-y-2 text-xs">
            {systemAlerts.map(alert => (
              <div 
                key={alert.id} 
                className={`p-3 rounded border flex justify-between gap-3 ${
                  alert.read 
                    ? 'bg-zinc-950 border-zinc-900 text-zinc-400' 
                    : 'bg-red-500/5 border-red-500/20 text-zinc-200'
                }`}
              >
                <div className="flex space-x-2 text-left">
                  <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={14} />
                  <div>
                    <p className="font-semibold leading-relaxed text-[11px]">{alert.msg}</p>
                    <span className="text-[9px] text-zinc-500 block font-mono mt-0.5">{alert.timestamp}</span>
                  </div>
                </div>
                <button 
                  onClick={() => onClearAlert(alert.id)}
                  className="text-zinc-650 hover:text-white font-extrabold text-[11px] self-center shrink-0 hover:bg-zinc-900/60 p-1.5 rounded-md"
                >
                  Dismiss
                </button>
              </div>
            ))}
            {systemAlerts.length === 0 && (
              <p className="text-zinc-550 text-center italic py-4">No unresolved node exceptions.</p>
            )}
          </div>
        </div>

        {/* Console Activity Checklist */}
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4 font-mono text-xs" id="logs-feed">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#D4AF37] border-b border-zinc-900 pb-2 flex items-center justify-between">
            <span>Server Activity Logs</span>
            <CheckCircle className="text-green-500" size={14} />
          </h3>
          <div className="space-y-2 max-h-[160px] overflow-y-auto">
            {activityLogs.map((log, i) => (
              <div key={i} className="text-zinc-400 border-b border-zinc-900 pb-1.5 text-[10px] text-left leading-normal flex items-start space-x-2">
                <span className="text-[#D4AF37] font-black">{`>`}</span>
                <span>{log}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-900 flex justify-end space-x-2">
            <button 
              onClick={onTriggerBackup}
              className="px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-[10px] uppercase font-bold tracking-wider cursor-pointer flex items-center space-x-1 hover:bg-zinc-800"
            >
              <Download size={10} />
              <span>Full Export</span>
            </button>
            <button 
              onClick={onTriggerRestore}
              className="px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-[10px] uppercase font-bold tracking-wider cursor-pointer flex items-center space-x-1"
            >
              <RefreshCw size={10} />
              <span>Restore DB</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
