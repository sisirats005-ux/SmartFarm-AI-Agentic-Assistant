import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function ProfileSettings() {
  const { user, updateUserProfile } = useAuth();
  
  const [formData, setFormData] = useState({
    name: user?.name || 'Kishore Palakkad',
    phone: user?.phone || '+91 94471 23456',
    state: user?.state || 'Kerala',
    district: user?.district || 'Palakkad',
    preferred_language: user?.preferred_language || 'Malayalam',
    plot_size: '2.0',
    latitude: '10.7867',
    longitude: '76.6548',
    contrast: 'normal',
    fontScale: '100'
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update AuthContext global user info
    updateUserProfile({
      name: formData.name,
      phone: formData.phone,
      state: formData.state,
      district: formData.district,
      preferred_language: formData.preferred_language
    });
    
    // Apply contrast / font scaling adjustments to body tag
    document.documentElement.style.fontSize = `${parseInt(formData.fontScale) / 100}rem`;
    if (formData.contrast === 'high') {
      document.documentElement.classList.add('contrast-high');
    } else {
      document.documentElement.classList.remove('contrast-high');
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Profile & Preferences</h2>
        <p className="text-sm text-gray-400">Configure your farm boundaries coordinates, telemetry alerts, and layout preferences.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Personal Details */}
        <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
          <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Farmer Profile</h3>
          <Input 
            label="Full Name" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleInputChange} 
            required 
          />
          <Input 
            label="Phone Number" 
            id="phone" 
            name="phone" 
            value={formData.phone} 
            onChange={handleInputChange} 
            required 
          />
          <Input 
            label="State" 
            id="state" 
            name="state" 
            value={formData.state} 
            onChange={handleInputChange} 
            options={[
              { value: 'Kerala', label: 'Kerala' },
              { value: 'Tamil Nadu', label: 'Tamil Nadu' },
              { value: 'Karnataka', label: 'Karnataka' }
            ]}
          />
          <Input 
            label="District" 
            id="district" 
            name="district" 
            value={formData.district} 
            onChange={handleInputChange} 
            options={[
              { value: 'Palakkad', label: 'Palakkad' },
              { value: 'Malappuram', label: 'Malappuram' },
              { value: 'Coimbatore', label: 'Coimbatore' }
            ]}
          />
        </Card>

        {/* Plot & Accessibility Settings */}
        <div className="flex flex-col gap-6">
          <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
            <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Plot Telemetry & GIS Boundary</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Plot Size (Acres)" 
                id="plot_size" 
                name="plot_size" 
                type="number"
                value={formData.plot_size} 
                onChange={handleInputChange} 
                required 
              />
              <Input 
                label="Preferred Language" 
                id="preferred_language" 
                name="preferred_language" 
                value={formData.preferred_language} 
                onChange={handleInputChange} 
                options={[
                  { value: 'Malayalam', label: 'Malayalam' },
                  { value: 'English', label: 'English' }
                ]}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Latitude Center" 
                id="latitude" 
                name="latitude" 
                type="number"
                step="0.0001"
                value={formData.latitude} 
                onChange={handleInputChange} 
                required 
              />
              <Input 
                label="Longitude Center" 
                id="longitude" 
                name="longitude" 
                type="number"
                step="0.0001"
                value={formData.longitude} 
                onChange={handleInputChange} 
                required 
              />
            </div>
          </Card>

          <Card className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
            <h3 className="text-sm font-semibold font-secondary text-gray-200 mb-5">Accessibility Controls</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Contrast Mode" 
                id="contrast" 
                name="contrast" 
                value={formData.contrast} 
                onChange={handleInputChange} 
                options={[
                  { value: 'normal', label: 'Normal' },
                  { value: 'high', label: 'High Contrast' }
                ]}
              />
              <Input 
                label="Font Scaling (%)" 
                id="fontScale" 
                name="fontScale" 
                value={formData.fontScale} 
                onChange={handleInputChange} 
                options={[
                  { value: '100', label: '100% (Default)' },
                  { value: '110', label: '110% (Medium)' },
                  { value: '120', label: '120% (Large)' },
                  { value: '130', label: '130% (Extra Large)' }
                ]}
              />
            </div>
          </Card>

          <Button type="submit" variant="primary" className="w-full py-3.5 mt-2 justify-center">
            Save Platform Changes
          </Button>
        </div>

      </form>
    </div>
  );
}
