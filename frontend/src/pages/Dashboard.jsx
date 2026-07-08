import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sprout, 
  CloudRain, 
  TrendingUp, 
  AlertTriangle, 
  ArrowUpRight, 
  TrendingDown, 
  Thermometer, 
  Droplet,
  Compass,
  MapPin,
  Wifi
} from 'lucide-react';
import Card from '../components/ui/Card';
import ChartWrapper from '../components/ui/ChartWrapper';
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MapContainer, TileLayer, Polygon, Marker, Popup, CircleMarker } from 'react-leaflet';

export default function Dashboard({ setActiveTab, user }) {
  // Mock telemetry data
  const telemetry = {
    crop: "Paddy (Jyothi)",
    progress: 65,
    stage: "Vegetative Stage",
    waterNeeded: 0,
    moisture: 78,
    moistureTarget: 60,
    mandiPrice: 2250,
    mandiPriceTrend: "+6.5%",
    soilHealthScore: 84,
  };

  const chartData = [
    { name: 'Mon', moisture: 50, temp: 32 },
    { name: 'Tue', moisture: 55, temp: 31 },
    { name: 'Wed', moisture: 72, temp: 28 },
    { name: 'Thu', moisture: 78, temp: 29 },
    { name: 'Fri', moisture: 75, temp: 30 },
    { name: 'Sat', moisture: 68, temp: 31 },
    { name: 'Sun', moisture: 78, temp: 28 },
  ];

  // Map settings center around Palakkad, Kerala
  const position = [10.7867, 76.6548];
  
  // Boundary of plot
  const plotBoundary = [
    [10.7875, 76.6538],
    [10.7885, 76.6540],
    [10.7882, 76.6558],
    [10.7872, 76.6555],
    [10.7875, 76.6538]
  ];

  // Sensor node coordinates
  const sensors = [
    { id: 1, pos: [10.7878, 76.6544], name: "Telemetry Node #1", temp: "28°C", moisture: "78%" },
    { id: 2, pos: [10.7880, 76.6552], name: "Telemetry Node #2", temp: "29°C", moisture: "75%" }
  ];

  // Disease hotspot zones
  const hotspot = [10.7874, 76.6550];

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Farmer Dashboard</h2>
          <p className="text-sm text-gray-400 font-primary">Real-time telemetry analytics for Plot #3 – {user?.district || 'Palakkad'} East</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/30 border border-emerald-500/10 text-emerald-400 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            System Live
          </span>
          <span className="text-xs text-gray-500 font-primary">Synced: Just Now</span>
        </div>
      </div>

      {/* Overview stats cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <Card className="bg-obsidian-surface hover:border-emerald-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">Active Crop</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Sprout size={18} />
            </div>
          </div>
          <h3 className="text-xl font-secondary font-bold text-white leading-tight">{telemetry.crop}</h3>
          <div className="flex items-center gap-3 mt-4">
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${telemetry.progress}%` }}></div>
            </div>
            <span className="text-xs font-semibold text-white">{telemetry.progress}%</span>
          </div>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mt-2">Day 78 of 120 ({telemetry.stage})</span>
        </Card>

        <Card className="bg-obsidian-surface hover:border-blue-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">Irrigation Requirement</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <CloudRain size={18} />
            </div>
          </div>
          <h3 className="text-xl font-secondary font-bold text-white leading-tight">{telemetry.waterNeeded} Liters</h3>
          <span className="text-xs font-semibold text-emerald-400 block mt-4">✓ Soil is saturated</span>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mt-2">Moisture: {telemetry.moisture}% (Target: {telemetry.moistureTarget}%)</span>
        </Card>

        <Card className="bg-obsidian-surface hover:border-amber-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">Mandi Price Forecast</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <TrendingUp size={18} />
            </div>
          </div>
          <h3 className="text-xl font-secondary font-bold text-white leading-tight">
            Rs {telemetry.mandiPrice.toLocaleString()} 
            <span className="text-xs font-bold text-emerald-400 ml-2">{telemetry.mandiPriceTrend}</span>
          </h3>
          <span className="text-xs text-gray-400 block mt-4">{user?.district || 'Palakkad'} Town Mandi</span>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mt-2">Projected 30-day Trend: Upward</span>
        </Card>

        <Card className="bg-obsidian-surface hover:border-purple-500/10">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 font-primary">Sustainability Index</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Compass size={18} />
            </div>
          </div>
          <h3 className="text-xl font-secondary font-bold text-white leading-tight">{telemetry.soilHealthScore}%</h3>
          <div className="flex items-center gap-3 mt-4">
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full" style={{ width: `${telemetry.soilHealthScore}%` }}></div>
            </div>
            <span className="text-xs font-semibold text-white">{telemetry.soilHealthScore}/100</span>
          </div>
          <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mt-2">Organic Carbon: 0.65% (Optimal)</span>
        </Card>

      </div>

      {/* GIS map & charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left GIS Leaflet Map Container */}
        <Card className="lg:col-span-2 bg-obsidian-surface p-0 overflow-hidden flex flex-col hover:border-white/5" hoverable={false}>
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
            <div>
              <h3 className="text-sm font-semibold font-secondary text-gray-200">Interactive GIS Farm Boundary</h3>
              <span className="text-xs text-gray-400 font-primary">Palakkad Plot coordinates sensor overlays</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/20 px-2.5 py-1 rounded-lg border border-emerald-500/10">
              <Wifi size={14} /> GPS Sync OK
            </div>
          </div>
          
          <div className="h-[300px] w-full z-10 relative">
            <MapContainer center={position} zoom={17} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {/* Boundary */}
              <Polygon positions={plotBoundary} pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.1, weight: 3 }} />
              
              {/* Sensors markers */}
              {sensors.map(s => (
                <CircleMarker 
                  key={s.id} 
                  center={s.pos} 
                  radius={8} 
                  pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.8 }}
                >
                  <Popup>
                    <div className="p-1 font-primary">
                      <h4 className="font-bold text-xs text-blue-400">{s.name}</h4>
                      <div className="text-[10px] text-gray-600 mt-1">
                        <div>Temp: {s.temp}</div>
                        <div>Moisture: {s.moisture}</div>
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}

              {/* Disease hotspot circle */}
              <CircleMarker 
                center={hotspot} 
                radius={16} 
                pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.3, dashArray: '5, 5' }}
              >
                <Popup>
                  <div className="p-1 font-primary">
                    <h4 className="font-bold text-xs text-red-500">Infection Alert Zone</h4>
                    <span className="text-[10px] text-gray-600">Possible Leaf Blast hotspot contour detected by CV scanner.</span>
                  </div>
                </Popup>
              </CircleMarker>
            </MapContainer>
          </div>
        </Card>

        {/* Right Area telemetries */}
        <Card className="bg-obsidian-surface flex flex-col justify-between hover:border-white/5" hoverable={false}>
          <ChartWrapper 
            title="Soil Moisture & Temp Trends" 
            subtitle="Weekly sensor readings comparison"
            height={200}
          >
            <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMoist" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
              <Tooltip 
                contentStyle={{ background: '#101720', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px' }}
                labelStyle={{ color: 'white', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="moisture" name="Moisture (%)" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorMoist)" />
              <Area type="monotone" dataKey="temp" name="Temp (°C)" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" />
            </AreaChart>
          </ChartWrapper>

          <div className="flex gap-4 mt-6 justify-center text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-blue-500 inline-block" />
              <span className="text-gray-400">Moisture</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-amber-500 inline-block" />
              <span className="text-gray-400">Temperature</span>
            </div>
          </div>
        </Card>

      </div>

      {/* Alerts and recommendations list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Card className="bg-obsidian-surface border-l-4 border-amber-500 p-6 flex flex-col gap-3 hover:border-y-white/5 hover:border-r-white/5" hoverable={false}>
          <div className="flex gap-2 items-center text-amber-500 font-bold text-sm">
            <AlertTriangle size={18} /> Weather Alert
          </div>
          <p className="text-xs text-gray-300 font-primary leading-relaxed">
            Heavy monsoon downpour predicted tomorrow in Palakkad East district. Ensure secondary drainage canals are cleared to prevent waterlogging in Paddy roots.
          </p>
        </Card>

        <Card className="md:col-span-2 bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-4">Recommended Actions</h3>
          <div className="flex flex-col gap-3">
            
            <div className="flex items-center gap-4 bg-white/2 border border-white/5 p-4 rounded-xl">
              <span className="text-2xl shrink-0">🌾</span>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">Nitrogen Deficit Identified</h4>
                <p className="text-xs text-gray-400 mt-0.5">Deficit matches -55 kg/ha. Top dress 25 kg Urea per acre at vegetative stage.</p>
              </div>
              <button 
                onClick={() => setActiveTab('crop')}
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
              >
                Open Advisor →
              </button>
            </div>

            <div className="flex items-center gap-4 bg-white/2 border border-white/5 p-4 rounded-xl">
              <span className="text-2xl shrink-0">📸</span>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">Perform Disease Inspection</h4>
                <p className="text-xs text-gray-400 mt-0.5">Leaf contours show possible blast zones. Snap a leaf photo for OpenCV scanning.</p>
              </div>
              <button 
                onClick={() => setActiveTab('pest')}
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
              >
                Scan Leaf →
              </button>
            </div>

          </div>
        </Card>

      </div>
    </div>
  );
}
