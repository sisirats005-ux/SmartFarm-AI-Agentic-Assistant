import React, { useState } from 'react';
import { Sprout, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function CropRecommender() {
  const [formData, setFormData] = useState({
    n_val: '45',
    p_val: '22',
    k_val: '30',
    soil_ph: '6.2',
    season: 'Monsoon'
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await apiCall('post', '/advise/crop', {
        soil_ph: parseFloat(formData.soil_ph),
        n_val: parseFloat(formData.n_val),
        p_val: parseFloat(formData.p_val),
        k_val: parseFloat(formData.k_val),
        season: formData.season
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

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Crop Advisory Agent</h2>
        <p className="text-sm text-gray-400">Input soil parameters to find the most compatible and profitable crop recommendations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        
        {/* Soil Input Form */}
        <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Soil Parameters</h3>
          <form onSubmit={handleSubmit}>
            <Input 
              label="Nitrogen (N) - kg/ha"
              id="n_val" 
              name="n_val" 
              type="number"
              value={formData.n_val} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Phosphorus (P) - kg/ha"
              id="p_val" 
              name="p_val" 
              type="number"
              value={formData.p_val} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Potassium (K) - kg/ha"
              id="k_val" 
              name="k_val" 
              type="number"
              value={formData.k_val} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Soil pH"
              id="soil_ph" 
              name="soil_ph" 
              type="number"
              step="0.1"
              value={formData.soil_ph} 
              onChange={handleInputChange} 
              required 
            />
            <Input 
              label="Sowing Season"
              id="season"
              name="season"
              value={formData.season}
              onChange={handleInputChange}
              options={[
                { value: 'Monsoon', label: 'Kharif (Monsoon)' },
                { value: 'Winter', label: 'Rabi (Winter)' },
                { value: 'Summer', label: 'Zaid (Summer)' }
              ]}
            />
            
            <Button type="submit" variant="primary" loading={loading} className="w-full mt-2" icon={ArrowRight} iconPosition="right">
              Analyze Soil
            </Button>
          </form>
        </Card>

        {/* Results Panel */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {loading && (
            <Card className="flex flex-col items-center justify-center py-20 gap-4" hoverable={false}>
              <Loader2 className="animate-spin text-emerald-500" size={36} />
              <p className="text-sm text-gray-400">Evaluating soil chemistry & historical district yields...</p>
            </Card>
          )}

          {!loading && !result && (
            <Card className="flex flex-col items-center justify-center py-24 border-dashed hover:border-white/5" hoverable={false}>
              <Sprout size={48} className="text-gray-600 mb-4" />
              <p className="text-sm text-gray-400 text-center">Submit the soil report to generate AI crop advisory.</p>
            </Card>
          )}

          {!loading && result && (
            <>
              {/* Recommendations list */}
              <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
                <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-4">Top Recommended Crops</h3>
                <div className="flex flex-col gap-4">
                  {result.recommendations.map((crop, idx) => (
                    <div 
                      key={idx}
                      className={`bg-white/2 border border-white/5 rounded-xl p-5 ${
                        idx === 0 ? 'border-l-4 border-l-emerald-500' : ''
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-white text-base">{crop.crop_name}</h4>
                        <span className="text-emerald-400 font-bold text-sm">{crop.match_percentage}% Match</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed mb-4">{crop.justification}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {crop.suitability_factors.map((factor, fIdx) => (
                          <span 
                            key={fIdx} 
                            className="inline-flex items-center gap-1 text-[10px] font-semibold bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-gray-300"
                          >
                            <CheckCircle2 size={12} className="text-emerald-400" />
                            {factor}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Land Prep */}
              <Card className="bg-obsidian-surface border-l-4 border-l-blue-500 hover:border-y-white/5 hover:border-r-white/5" hoverable={false}>
                <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-2">Land Preparation Guide</h3>
                <p className="text-xs text-gray-300 leading-relaxed">{result.land_preparation}</p>
              </Card>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
