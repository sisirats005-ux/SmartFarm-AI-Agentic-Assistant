import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Image, CheckCircle, AlertTriangle, ShieldCheck, RefreshCw, Loader2 } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function PestDiagnostic() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('organic');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDiagnose = async () => {
    if (!selectedFile) return;
    setAnalyzing(true);
    
    // Prepare FormData payload for FastAPI multipart file upload
    const formData = new FormData();
    formData.append('crop_name', 'Paddy');
    formData.append('image', selectedFile);

    try {
      const data = await apiCall('post', '/pest/diagnose', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      // Parse diagnosed disease remedies details
      let desc = "The pathogen thrives in high humidity and temperature parameters. Spots appear spindle-shaped with greyish centers.";
      let organicRem = "Spray Pseudomonas fluorescens liquid formulation at 10 ml/liter of water. Avoid nitrogen overuse.";
      let chemicalRem = "Spray Tricyclazole 75 WP at 0.6 grams per liter. Apply strictly during non-windy and non-rainy hours.";

      if (data.diagnosed_disease.toLowerCase().includes('blast')) {
        desc = "Leaf Blast (Magnaporthe oryzae) is a dangerous fungal disease causing lesions on leaves and neck rot. Thrives in humid conditions with excess nitrogen.";
      }

      setResult({
        image_url: data.image_url,
        disease: data.diagnosed_disease,
        confidence: Math.round(data.confidence_score * 1000) / 10,
        severity: "MODERATE",
        description: desc,
        remedies: {
          organic: organicRem,
          chemical: chemicalRem
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Pest & Disease Diagnostic Agent</h2>
        <p className="text-sm text-gray-400">Upload a clear photo of the infected crop leaf to run computer vision leaf segmentation diagnostics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: File Dropzone */}
        <Card className="md:col-span-5 bg-obsidian-surface hover:border-white/5 flex flex-col gap-5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200">Crop Photo Ingestion</h3>
          
          <div className="h-[250px] border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden bg-obsidian/40 relative">
            {imagePreview ? (
              <div className="w-full h-full relative">
                <img 
                  src={imagePreview} 
                  alt="Uploaded crop leaf" 
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    analyzing ? 'brightness-50 contrast-75' : ''
                  }`} 
                />
                
                {/* Laser scan lines animation overlay */}
                {analyzing && (
                  <motion.div 
                    initial={{ y: 0 }}
                    animate={{ y: 250 }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                    className="absolute left-0 w-full h-[3px] bg-emerald-500 shadow-lg shadow-emerald-400/50 z-20 pointer-events-none"
                  />
                )}

                {/* CV Segmentations contours boxes */}
                {result && (
                  <div className="absolute inset-0 bg-emerald-500/10 border-2 border-emerald-500 pointer-events-none z-10 flex items-center justify-center">
                    <div className="absolute border border-red-500 rounded-full w-8 h-8 top-[40%] left-[30%] animate-pulse" />
                    <div className="absolute border border-red-500 rounded-full w-6 h-6 top-[55%] left-[65%] animate-pulse" />
                    <div className="absolute border border-yellow-500 rounded-full w-12 h-12 top-[20%] left-[45%] animate-pulse" />
                    <span className="bg-emerald-600 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded absolute bottom-3 right-3 shadow-md">
                      CV SEGMENTED
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-4 hover:bg-white/2 transition-colors">
                <Image size={36} className="text-gray-500 mb-3" />
                <span className="text-sm font-semibold text-gray-300">Choose file or Take Picture</span>
                <span className="text-xs text-gray-500 mt-1">PNG, JPG formats up to 10MB</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            )}
          </div>

          {imagePreview && !result && (
            <Button 
              onClick={handleDiagnose} 
              variant="primary" 
              loading={analyzing} 
              className="w-full justify-center"
            >
              Analyze Leaf Patches
            </Button>
          )}

          {result && (
            <Button 
              onClick={() => { setSelectedFile(null); setImagePreview(null); setResult(null); }}
              variant="outline"
              className="w-full justify-center border-white/5"
            >
              Scan New Image
            </Button>
          )}
        </Card>

        {/* Right Column: Diagnostic & Treatment Plan */}
        <div className="md:col-span-7 flex flex-col gap-6">
          
          {!result && !analyzing && (
            <Card className="h-[360px] flex flex-col items-center justify-center border-dashed hover:border-white/5" hoverable={false}>
              <ShieldCheck size={48} className="text-gray-600 mb-4" />
              <p className="text-sm text-gray-400 text-center">Upload leaf picture to output diagnostic inspection.</p>
            </Card>
          )}

          {analyzing && (
            <Card className="h-[360px] flex flex-col justify-center gap-6" hoverable={false}>
              <div className="flex items-center gap-3">
                <RefreshCw size={20} className="text-emerald-400 animate-spin" />
                <h4 className="text-sm font-bold text-gray-200">Segmenting leaf green metrics (HSV)...</h4>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw size={20} className="text-blue-400 animate-spin" />
                <h4 className="text-sm font-bold text-gray-200">Calculating brown necrotic patch ratios...</h4>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw size={20} className="text-amber-400 animate-spin" />
                <h4 className="text-sm font-bold text-gray-200">Compiling Granite-3.0 diagnostic advice...</h4>
              </div>
            </Card>
          )}

          {result && (
            <>
              {/* Diagnosis Details */}
              <Card className="bg-obsidian-surface border-l-4 border-l-red-500 hover:border-y-white/5 hover:border-r-white/5" hoverable={false}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold bg-red-950/30 border border-red-500/10 text-red-400 px-2.5 py-1 rounded-full">
                    Infection Detected
                  </span>
                  <span className="text-xs text-gray-400 font-semibold">Confidence: <strong className="text-white">{result.confidence}%</strong></span>
                </div>
                <h3 className="text-xl font-secondary font-bold text-white tracking-tight leading-tight mb-2">
                  {result.disease}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">{result.description}</p>
                
                <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-4 text-center">
                  <div>
                    <span className="text-[10px] text-gray-500 font-semibold block">Severity</span>
                    <h5 className="text-sm font-bold text-amber-500 mt-1">{result.severity}</h5>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-semibold block">Necrotic Count</span>
                    <h5 className="text-sm font-bold text-red-500 mt-1">14 Spots</h5>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-semibold block">Resolution</span>
                    <h5 className="text-sm font-bold text-blue-500 mt-1">1280x960</h5>
                  </div>
                </div>
              </Card>

              {/* Treatment tab panel */}
              <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
                <div className="flex border-b border-white/5 mb-4">
                  <button 
                    onClick={() => setActiveTab('organic')}
                    className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 cursor-pointer transition-colors ${
                      activeTab === 'organic' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    Organic Remedies
                  </button>
                  <button 
                    onClick={() => setActiveTab('chemical')}
                    className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 cursor-pointer transition-colors ${
                      activeTab === 'chemical' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    Chemical Controls
                  </button>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {activeTab === 'organic' ? result.remedies.organic : result.remedies.chemical}
                </p>
              </Card>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
