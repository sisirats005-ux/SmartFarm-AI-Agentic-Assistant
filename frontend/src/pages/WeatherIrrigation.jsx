import React, { useState } from 'react';
import { CloudRain, Sun, Cloud, Info, Thermometer, Droplet, ArrowRight } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ChartWrapper from '../components/ui/ChartWrapper';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function WeatherIrrigation() {
  const [formData, setFormData] = useState({
    crop: 'Paddy (Jyothi)',
    stage: '78',
    moisture: '45'
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({
    net_irrigation: 1800.0,
    schedule: "Irrigate for 35 minutes in the morning (6:00 AM) and 20 minutes in the evening (5:30 PM). Apply 1,800 Liters per Hectare.",
    alert: "Warning: High temperature of 34°C expected on Thursday. Increase drip duration by 10% if soil moisture drops below 40%."
  });

  const forecast = [
    { day: "Mon", temp: "31°C", moist: 78, rain: 12.5, label: "Heavy Rain" },
    { day: "Tue", temp: "32°C", moist: 75, rain: 4.2, label: "Light Shower" },
    { day: "Wed", temp: "33°C", moist: 68, rain: 0.0, label: "Cloudy" },
    { day: "Thu", temp: "34°C", moist: 45, rain: 0.0, label: "Sunny" },
    { day: "Fri", temp: "33°C", moist: 50, rain: 0.0, label: "Sunny" },
    { day: "Sat", temp: "32°C", moist: 55, rain: 2.5, label: "Overcast" },
    { day: "Sun", temp: "31°C", moist: 78, rain: 8.0, label: "Showers" }
  ];

  const handleRecalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await apiCall('post', '/weather/irrigation', {
        crop_name: formData.crop,
        growth_stage_days: parseInt(formData.stage),
        soil_moisture: parseFloat(formData.moisture)
      });
      
      setResult({
        net_irrigation: data.net_irrigation_requirement_liters_per_hectare,
        schedule: data.daily_schedule,
        alert: data.weather_alert
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Convert forecast to charts format
  const getChartData = () => {
    return forecast.map(f => ({
      name: f.day,
      "Rainfall (mm)": f.rain,
      "Humidity (%)": f.moist
    }));
  };

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Weather & Irrigation Agent</h2>
        <p className="text-sm text-gray-400">Integrates regional weather forecasts to compute FAO Penman-Monteith crop evapotranspiration (ETo) limits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-6">
        
        {/* Forecast Grid */}
        <Card className="md:col-span-8 bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">7-Day Agro-Meteorological Forecast</h3>
          <div className="grid grid-cols-7 gap-2.5">
            {forecast.map((f, idx) => (
              <div 
                key={idx} 
                className="bg-white/2 border border-white/5 rounded-xl p-3 text-center flex flex-col items-center gap-2"
              >
                <span className="text-[10px] text-gray-500 font-semibold uppercase">{f.day}</span>
                <span className="text-xl">
                  {f.rain > 5.0 ? '🌧️' : f.rain > 0.0 ? '🌦️' : '☀️'}
                </span>
                <span className="text-xs font-bold text-white">{f.temp}</span>
                <div className="text-[9px] text-gray-500 font-medium">
                  <div>💧 {f.moist}%</div>
                  <div className="text-blue-400">🌧️ {f.rain}m</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Dynamic Calculator parameters */}
        <Card className="md:col-span-4 bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Plot Telemetry Input</h3>
          <form onSubmit={handleRecalculate}>
            <Input label="Active Crop" id="crop" value={formData.crop} disabled />
            <Input 
              label="Days since Sowing" 
              id="stage" 
              name="stage" 
              type="number"
              value={formData.stage} 
              onChange={(e) => setFormData(prev => ({ ...prev, stage: e.target.value }))} 
              required 
            />
            <Input 
              label="Soil Moisture Sensor (%)" 
              id="moisture" 
              name="moisture" 
              type="number"
              value={formData.moisture} 
              onChange={(e) => setFormData(prev => ({ ...prev, moisture: e.target.value }))} 
              required 
            />
            <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
              Recalculate Volume
            </Button>
          </form>
        </Card>

      </div>

      {/* Advisory Output */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        <Card className="md:col-span-4 bg-obsidian-surface border-l-4 border-l-blue-500 hover:border-y-white/5 hover:border-r-white/5 flex flex-col justify-center py-6" hoverable={false}>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Crop Water Requirement (CWR)</span>
          <h2 className="text-2xl font-secondary font-bold text-white tracking-tight mt-2">
            {result.net_irrigation.toLocaleString()}
            <span className="text-xs text-gray-400 font-medium block mt-1">Liters / Hectare</span>
          </h2>
          <p className="text-[10px] text-gray-500 font-primary mt-2">Calculated using live Penman-ETo estimates.</p>
        </Card>

        <Card className="md:col-span-8 bg-obsidian-surface hover:border-white/5 flex flex-col justify-between" hoverable={false}>
          <ChartWrapper title="Forecast Rainfall vs Humidity" subtitle="Key ETo parameters" height={150}>
            <BarChart data={getChartData()} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
              <Tooltip 
                contentStyle={{ background: '#101720', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}
                labelStyle={{ color: 'white', fontWeight: 'bold' }}
              />
              <Bar dataKey="Rainfall (mm)" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Humidity (%)" fill="#10b981" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ChartWrapper>

          <div className="text-xs text-gray-300 font-primary bg-white/2 border border-white/5 p-4 rounded-xl mt-4">
            <h4 className="font-bold text-white mb-1">Recommended Schedule:</h4>
            {result.schedule}
          </div>
          
          {result.alert && (
            <div className="flex gap-2.5 items-start mt-3.5 bg-blue-950/20 border border-blue-500/10 p-3 rounded-xl">
              <Info size={14} className="text-blue-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-blue-300 font-primary leading-normal">{result.alert}</p>
            </div>
          )}
        </Card>

      </div>
    </div>
  );
}
