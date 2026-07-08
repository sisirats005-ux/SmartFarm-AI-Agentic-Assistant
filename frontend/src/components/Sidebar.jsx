import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Sprout, 
  Activity, 
  CloudRain, 
  TrendingUp, 
  Coins, 
  Calendar,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'chat', label: 'AI Voice Assistant', icon: MessageSquare },
    { id: 'crop', label: 'Crop Advisory', icon: Sprout },
    { id: 'fertilizer', label: 'Fertilizer Guide', icon: TrendingDown },
    { id: 'pest', label: 'Pest Diagnostic', icon: Activity },
    { id: 'weather', label: 'Weather & Water', icon: CloudRain },
    { id: 'market', label: 'Market Insights', icon: TrendingUp },
    { id: 'schemes', label: 'Gov Schemes RAG', icon: Coins },
    { id: 'planner', label: 'Farm Planner', icon: Calendar },
    { id: 'profile', label: 'Profile Settings', icon: Settings },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ type: 'spring', damping: 20 }}
      className="bg-obsidian-surface border-r border-white/5 flex flex-col h-screen sticky top-0 shrink-0 font-primary z-30 select-none overflow-hidden"
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-white/5 flex items-center justify-between">
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <span className="text-2xl">🌱</span>
            <div>
              <h3 className="text-sm font-secondary font-bold text-white leading-tight">SmartFarm AI</h3>
              <span className="text-[9px] text-emerald-400 font-semibold tracking-wider uppercase">IBM Watsonx</span>
            </div>
          </motion.div>
        )}
        
        {collapsed && (
          <span className="text-2xl mx-auto">🌱</span>
        )}

        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg ml-auto shrink-0 hidden md:block"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3.5 w-full px-3.5 py-3 rounded-xl transition-all duration-150 cursor-pointer ${
                isActive 
                  ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-950/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="text-xs">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* User profile footer */}
      <div className="p-4 border-t border-white/5 bg-white/2 flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 uppercase">
            {user?.name?.substring(0, 2) || 'KP'}
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h4 className="text-xs font-semibold text-white leading-tight truncate">{user?.name || 'Kishore Palakkad'}</h4>
              <span className="text-[9px] text-gray-500 truncate block mt-0.5">ID: {user?.username || 'farmer_102'}</span>
            </div>
          )}
        </div>
        {!collapsed && (
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 mt-2 px-3 py-2 border border-white/5 hover:border-red-500/10 bg-white/2 text-gray-400 hover:text-red-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut size={12} /> Log Out
          </button>
        )}
      </div>
    </motion.div>
  );
}
