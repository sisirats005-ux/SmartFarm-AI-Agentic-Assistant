import React, { useState } from 'react';
import { DollarSign, Percent, TrendingUp, Calendar, CheckSquare, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import ChartWrapper from '../components/ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function FarmPlanner() {
  const budget = {
    crop: "Paddy (Jyothi)",
    yield_tons_ha: 6.5,
    costs: {
      seeds: 3500,
      fertilizer: 8200,
      irrigation: 1500,
      labor: 12000,
      harvesting: 6000
    },
    selling_price_rs_quintal: 2250,
    land_area_acres: 2.0
  };

  const [tasks, setTasks] = useState([
    { id: 1, week: 1, task: "Soil ploughing and incorporation of Farmyard Manure.", status: "Done" },
    { id: 2, week: 3, task: "Sowing / Transplanting seeds. Apply Basal dose (SSP and 20% Urea).", status: "Done" },
    { id: 3, week: 6, task: "First manual weeding and check for leaf blast anomalies.", status: "Done" },
    { id: 4, week: 9, task: "Apply first vegetative top dressing of Urea and MOP.", status: "Pending" },
    { id: 5, week: 12, task: "Check soil moisture. Prepare fields for potential monsoon downpour.", status: "Pending" },
    { id: 6, week: 15, task: "Apply flowering top dressing. Maintain shallow water levels.", status: "Pending" },
    { id: 7, week: 18, task: "Harvesting, threshing, and cleaning grains.", status: "Pending" }
  ]);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Done' ? 'Pending' : 'Done' } : t));
  };

  // Convert yield to quintals (1 ton = 10 quintals)
  const totalYieldQuintals = budget.yield_tons_ha * 10 * (budget.land_area_acres / 2.471); // 2.471 acres in 1 Hectare
  const grossRevenue = totalYieldQuintals * budget.selling_price_rs_quintal;
  const totalCost = Object.values(budget.costs).reduce((a, b) => a + b, 0) * budget.land_area_acres;
  const netProfit = grossRevenue - totalCost;
  const roi = (netProfit / totalCost) * 100;

  // Convert budget to charts format
  const chartData = Object.entries(budget.costs).map(([key, value]) => ({
    name: key.toUpperCase(),
    Cost: value * budget.land_area_acres
  }));

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Farm Planning & Supervisor Agent</h2>
        <p className="text-sm text-gray-400 font-primary">Consolidates weather, soil parameters, and market pricing estimates into financial spreadsheets.</p>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        
        <Card className="bg-obsidian-surface hover:border-white/5 flex flex-col gap-2" hoverable={false}>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Total Cultivation Cost</span>
          <h2 className="text-2xl font-secondary font-bold text-red-500 leading-none">
            Rs {Math.round(totalCost).toLocaleString()}
          </h2>
          <span className="text-[10px] text-gray-500 font-medium">For {budget.land_area_acres} Acres of paddy crop</span>
        </Card>

        <Card className="bg-obsidian-surface hover:border-white/5 flex flex-col gap-2" hoverable={false}>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Estimated Gross Revenue</span>
          <h2 className="text-2xl font-secondary font-bold text-emerald-400 leading-none">
            Rs {Math.round(grossRevenue).toLocaleString()}
          </h2>
          <span className="text-[10px] text-gray-500 font-medium">Yield: {totalYieldQuintals.toFixed(1)} Quintals</span>
        </Card>

        <Card className="bg-obsidian-surface hover:border-white/5 flex flex-col gap-2" hoverable={false}>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Net Profit Projection</span>
          <h2 className="text-2xl font-secondary font-bold text-blue-400 leading-none">
            Rs {Math.round(netProfit).toLocaleString()}
          </h2>
          <span className="text-[10px] text-gray-500 font-medium">ROI projection: <strong>{roi.toFixed(1)}%</strong></span>
        </Card>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Weekly Calendar */}
        <Card className="md:col-span-7 bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5 flex items-center gap-2">
            <Calendar size={18} className="text-emerald-400" /> Crop Management Calendar
          </h3>
          <div className="flex flex-col gap-4">
            {tasks.map((t) => (
              <div 
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`flex gap-4 items-start bg-white/2 border border-white/5 hover:border-emerald-500/10 p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                  t.status === 'Done' ? 'opacity-50' : ''
                }`}
              >
                <div 
                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    t.status === 'Done' ? 'bg-emerald-600 border-emerald-500 text-white' : 'border-white/10 bg-transparent'
                  }`}
                >
                  {t.status === 'Done' && <CheckSquare size={12} />}
                </div>
                <div className="flex-1">
                  <h4 className={`text-xs font-bold ${t.status === 'Done' ? 'text-gray-400 line-through' : 'text-white'}`}>
                    Week {t.week} Task
                  </h4>
                  <p className={`text-xs mt-1 leading-relaxed ${t.status === 'Done' ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                    {t.task}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Cost Breakdown BarChart */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
            <ChartWrapper title="Cost Breakdown (Rs)" subtitle="Category-wise cultivation cost ledger" height={190}>
              <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={8} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={8} />
                <Tooltip 
                  contentStyle={{ background: '#101720', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}
                  labelStyle={{ color: 'white', fontWeight: 'bold' }}
                />
                <Bar dataKey="Cost" fill="#ef4444" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ChartWrapper>
          </Card>

          <Card className="bg-obsidian-surface border-l-4 border-l-purple-500 hover:border-y-white/5 hover:border-r-white/5 flex gap-3 items-start" hoverable={false}>
            <Sparkles size={20} className="text-purple-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white">Optimize Operations</h4>
              <p className="text-[10px] text-gray-400 leading-normal mt-1">
                Transition to organic compost formulas can save up to 25% of fertilizer expenses (approx Rs 4,100).
              </p>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
