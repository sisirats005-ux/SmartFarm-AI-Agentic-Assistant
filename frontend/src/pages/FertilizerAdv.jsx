import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, HelpCircle, Loader2, ArrowRight } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ChartWrapper from '../components/ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function FertilizerAdv() {
  const [formData, setFormData] = useState({
    crop_name: 'Paddy (Jyothi)',
    ph: '6.2',
    nitrogen: '45',
    phosphorus: '22',
    potassium: '30'
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await apiCall('post', `/advise/fertilizer?crop_name=${encodeURIComponent(formData.crop_name)}`, {
        ph: parseFloat(formData.ph),
        nitrogen: parseFloat(formData.nitrogen),
        phosphorus: parseFloat(formData.phosphorus),
        potassium: parseFloat(formData.potassium)
      });
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Recharts payload structure
  const getChartData = () => {
    if (!result) return [];
    return [
      { name: 'Nitrogen (N)', current: parseFloat(formData.nitrogen), target: parseFloat(formData.nitrogen) + result.n_deficit },
      { name: 'Phosphorus (P)', current: parseFloat(formData.phosphorus), target: parseFloat(formData.phosphorus) + result.p_deficit },
      { name: 'Potassium (K)', current: parseFloat(formData.potassium), target: parseFloat(formData.potassium) + result.k_deficit },
    ];
  };

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Fertilizer Recommendation Agent</h2>
        <p className="text-sm text-gray-400">Calculate soil chemical deficits and determine precision Urea, SSP, and MOP dosage values.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        
        {/* Input Form */}
        <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Soil Nutrient Profiles</h3>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Selected Crop"
              id="crop_name" 
              name="crop_name" 
              value={formData.crop_name} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Soil pH"
              id="ph" 
              name="ph" 
              type="number"
              step="0.1"
              value={formData.ph} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Available Nitrogen (N) - kg/ha"
              id="nitrogen" 
              name="nitrogen" 
              type="number"
              value={formData.nitrogen} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Available Phosphorus (P) - kg/ha"
              id="phosphorus" 
              name="phosphorus" 
              type="number"
              value={formData.phosphorus} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Available Potassium (K) - kg/ha"
              id="potassium" 
              name="potassium" 
              type="number"
              value={formData.potassium} 
              onChange={handleInputChange} 
              required 
            />
            
            <Button type="submit" variant="primary" loading={loading} className="w-full mt-2" icon={ArrowRight} iconPosition="right">
              Calculate Deficits
            </Button>
          </form>
        </Card>

        {/* Advisory Output */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {loading && (
            <Card className="flex flex-col items-center justify-center py-24 gap-4" hoverable={false}>
              <Loader2 className="animate-spin text-emerald-500" size={36} />
              <p className="text-sm text-gray-400">Computing nitrogen, potash, and organic deficits...</p>
            </Card>
          )}

          {!loading && !result && (
            <Card className="flex flex-col items-center justify-center py-28 border-dashed hover:border-white/5" hoverable={false}>
              <Info size={48} className="text-gray-600 mb-4" />
              <p className="text-sm text-gray-400 text-center">Submit soil nutrients to check fertilizer recommendations.</p>
            </Card>
          )}

          {!loading && result && (
            <>
              {/* Deficit Visualizer BarChart */}
              <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
                <ChartWrapper title="Soil Nutrients: Current vs Target" subtitle="Identified chemical deficits" height={180}>
                  <BarChart data={getChartData()} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
                    <Tooltip 
                      contentStyle={{ background: '#101720', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}
                      labelStyle={{ color: 'white', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="current" name="Current (kg/ha)" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" name="Target (kg/ha)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartWrapper>
              </Card>

              {/* Required Quantities */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 text-center">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">Urea (46% N)</span>
                  <h4 className="text-lg font-bold text-white mt-1.5">{result.urea_needed_kg_per_acre} kg</h4>
                  <span className="text-[9px] text-red-400 block mt-1">Deficit: -{result.n_deficit} N</span>
                </div>
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 text-center">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">SSP (16% P)</span>
                  <h4 className="text-lg font-bold text-white mt-1.5">{result.ssp_needed_kg_per_acre} kg</h4>
                  <span className="text-[9px] text-red-400 block mt-1">Deficit: -{result.p_deficit} P</span>
                </div>
                <div className="bg-white/2 border border-white/5 rounded-2xl p-4 text-center">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">MOP (60% K)</span>
                  <h4 className="text-lg font-bold text-white mt-1.5">{result.mop_needed_kg_per_acre} kg</h4>
                  <span className="text-[9px] text-red-400 block mt-1">Deficit: -{result.k_deficit} K</span>
                </div>
              </div>

              {/* Timeline schedule */}
              <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
                <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-4">Fertilization Timeline</h3>
                <div className="flex flex-col gap-4">
                  {Object.entries(result.fertilization_timeline).map(([stage, details], idx) => (
                    <div key={idx} className="flex gap-4 items-start border-l border-white/10 pl-4 relative">
                      <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-obsidian" />
                      <div>
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{stage}</h4>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Organic alternatives */}
              <Card className="bg-obsidian-surface border-l-4 border-l-purple-500 hover:border-y-white/5 hover:border-r-white/5" hoverable={false}>
                <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-2">Recommended Organic Alternatives</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {result.organic_alternatives.map((alt, idx) => (
                    <span key={idx} className="text-[10px] font-semibold bg-purple-950/20 border border-purple-500/10 text-purple-400 px-3 py-1 rounded-full">
                      🌱 {alt}
                    </span>
                  ))}
                </div>
              </Card>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
