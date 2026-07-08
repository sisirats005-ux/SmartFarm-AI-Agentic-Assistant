import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, ShieldAlert, Cpu, Heart, Landmark, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function LandingPage({ onGetStarted }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const stats = [
    { label: "Precision Accuracy", value: "98.4%", icon: Cpu },
    { label: "Yield Growth Index", value: "+32%", icon: Sprout },
    { label: "Active Plots Scanned", value: "4.2k+", icon: Landmark },
    { label: "Mandi Price Profitability", value: "1.4x", icon: TrendingUp }
  ];

  const features = [
    {
      title: "AI Voice Assistant",
      desc: "Talk in Malayalam or English to consult local weather forecasts, crop health reports, and optimal top dressing suggestions.",
      icon: Cpu,
      color: "text-emerald-400"
    },
    {
      title: "OpenCV Disease Scanner",
      desc: "Scan infected crop leaves using our advanced Computer Vision model to immediately isolate blast contours and display cures.",
      icon: ShieldAlert,
      color: "text-red-400"
    },
    {
      title: "Interactive Farm Map",
      desc: "Monitor micro-irrigation zones, boundary layouts, and sensor nodes overlays via live Leaflet GIS maps.",
      icon: Sprout,
      color: "text-blue-400"
    },
    {
      title: "Government Schemes RAG",
      desc: "Search ChromaDB semantic indexes to locate irrigation subsidies, crop insurance schemes, and apply online directly.",
      icon: Landmark,
      color: "text-amber-400"
    }
  ];

  return (
    <div className="min-h-screen bg-obsidian text-gray-100 flex flex-col selection:bg-emerald-600/30 selection:text-emerald-400">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-40 bg-obsidian/75 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🌱</span>
          <div>
            <h1 className="text-lg font-secondary font-bold text-white leading-tight">SmartFarm AI</h1>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-widest uppercase">IBM Watsonx SaaS</span>
          </div>
        </div>
        <Button variant="outline" onClick={onGetStarted} className="border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/5">
          Access Platform
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 max-w-6xl mx-auto flex flex-col items-center text-center overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] -z-10" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/30 border border-emerald-500/10 text-emerald-400 text-xs font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            Empowering Farmers with Granite Multi-Agent Intelligence
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-secondary font-bold text-white tracking-tight leading-[1.1] max-w-3xl mb-6">
            The Autonomous Copilot for <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Precision Agriculture</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-base md:text-lg text-gray-400 max-w-2xl font-primary leading-relaxed mb-8">
            SmartFarm AI combines IoT telemetry, computer vision leaf scanning, and semantic RAG document search to maximize yield and optimize crop diagnostics.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button variant="primary" onClick={onGetStarted} className="px-8 py-3 text-base" icon={ArrowRight} iconPosition="right">
              Launch Farm Dashboard
            </Button>
            <a href="#features">
              <Button variant="outline" className="px-8 py-3 text-base border-white/5 text-gray-400 hover:text-white">
                Explore Features
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl border-t border-white/5 pt-12"
        >
          {stats.map((stat, i) => {
            const StatIcon = stat.icon;
            return (
              <motion.div key={i} variants={itemVariants} className="flex flex-col items-center">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-emerald-400 mb-3">
                  <StatIcon size={20} />
                </div>
                <span className="text-2xl md:text-3xl font-secondary font-bold text-white">{stat.value}</span>
                <span className="text-xs text-gray-500 font-primary font-medium mt-1">{stat.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Feature Showcase Grid */}
      <section id="features" className="py-20 bg-obsidian-surface/30 border-t border-b border-white/5 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-secondary font-bold text-white mb-4">Precision Management Modules</h2>
            <p className="text-gray-400 font-primary max-w-lg mx-auto">High-fidelity smart systems working in harmony to secure and optimize your farm operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feat, idx) => {
              const FeatIcon = feat.icon;
              return (
                <Card key={idx} className="flex gap-5 items-start bg-obsidian-surface/40 hover:border-emerald-500/10">
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/5 ${feat.color} shrink-0`}>
                    <FeatIcon size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-secondary font-semibold text-white mb-2">{feat.title}</h3>
                    <p className="text-sm text-gray-400 font-primary leading-relaxed">{feat.desc}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-secondary font-bold text-white mb-3">Agronomist Approved</h2>
          <p className="text-gray-400 font-primary">Listen to agricultural directors and cooperative farmers using SmartFarm AI.</p>
        </div>

        <Card className="bg-obsidian-card border border-white/5 max-w-3xl mx-auto flex flex-col md:flex-row gap-6 items-center p-8">
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-bold text-xl text-emerald-400 shrink-0">
            KP
          </div>
          <div>
            <p className="text-gray-300 font-primary italic leading-relaxed mb-4">
              "SmartFarm AI removed the guesswork from my irrigation scheduling. Penman-Evapotranspiration forecasts saved over 40,000 liters of water during last month's dry spell, and the voice transcription is highly accurate in Malayalam."
            </p>
            <h4 className="text-sm font-secondary font-bold text-white">Kishore Palakkad</h4>
            <span className="text-xs text-gray-500 font-primary">Lead Cultivator, Cooperative Society Plot #3</span>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 py-8 px-6 md:px-12 text-center text-xs text-gray-600 font-primary flex flex-col md:flex-row justify-between items-center max-w-6xl w-full mx-auto gap-4">
        <span>© 2026 SmartFarm AI. Powered by IBM Cloud watsonx Granite Models.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Documentation</a>
        </div>
      </footer>
    </div>
  );
}
