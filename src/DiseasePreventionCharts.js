import React, { useState } from 'react';
import { AlertCircle, ShieldCheck, Droplet, Bug, Leaf, TrendingUp, PieChart, BarChart3, Info, Search, Filter } from 'lucide-react';

const DiseasePreventionCharts = () => {
  const [selectedTab, setSelectedTab] = useState('diseases');
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('all');

  // Comprehensive Disease Database
  const diseases = [
    {
      id: 1,
      name: 'Blast Disease',
      type: 'Fungal',
      severity: 'High',
      affectedCrops: ['Rice', 'Wheat', 'Barley'],
      symptoms: [
        'Diamond-shaped lesions with gray centers',
        'Brown margins on leaves',
        'Neck breakage in severe cases',
        'Reduced grain filling'
      ],
      causes: [
        'High humidity (>90%)',
        'Excessive nitrogen fertilizer',
        'Close plant spacing',
        'Temperature 25-28°C'
      ],
      prevention: [
        'Use resistant varieties like Pusa Basmati 1121',
        'Avoid excessive nitrogen application',
        'Maintain proper spacing (20x15 cm)',
        'Drain water before spraying',
        'Seed treatment with Tricyclazole'
      ],
      treatment: [
        'Spray Tricyclazole 75% WP @ 120g/acre',
        'Alternative: Hexaconazole 5% SC @ 400ml/acre',
        'Spray at 10-day intervals (2-3 times)',
        'Add sticker @ 0.1% for better adhesion'
      ],
      organic: [
        'Neem oil 3ml/L + soap solution',
        'Pseudomonas fluorescens spray',
        'Trichoderma seed treatment 10g/kg'
      ],
      prevalence: 35,
      economicLoss: '30-40%'
    },
    {
      id: 2,
      name: 'Powdery Mildew',
      type: 'Fungal',
      severity: 'Medium',
      affectedCrops: ['Mango', 'Grapes', 'Pea', 'Cucurbits'],
      symptoms: [
        'White powdery coating on leaves',
        'Curling and distortion of leaves',
        'Stunted plant growth',
        'Premature leaf drop'
      ],
      causes: [
        'Low humidity (<70%)',
        'Temperature 15-27°C',
        'Shaded conditions',
        'Dense planting'
      ],
      prevention: [
        'Ensure proper air circulation',
        'Prune infected parts immediately',
        'Avoid overhead irrigation',
        'Plant in sunny locations',
        'Use resistant varieties'
      ],
      treatment: [
        'Sulfur 80% WP @ 2kg/acre',
        'Hexaconazole 5% SC @ 400ml/acre',
        'Spray at 7-10 day intervals',
        'Alternate between fungicides'
      ],
      organic: [
        'Milk spray (1:9 milk to water ratio)',
        'Baking soda 5g/L + liquid soap',
        'Neem oil 5ml/L spray',
        'Potassium bicarbonate solution'
      ],
      prevalence: 45,
      economicLoss: '20-30%'
    },
    {
      id: 3,
      name: 'Late Blight',
      type: 'Fungal',
      severity: 'Very High',
      affectedCrops: ['Potato', 'Tomato'],
      symptoms: [
        'Dark water-soaked lesions on leaves',
        'White fungal growth on undersides',
        'Brown rot on tubers/fruits',
        'Complete plant collapse in 7-10 days'
      ],
      causes: [
        'High humidity (>90%)',
        'Cool temperature (10-25°C)',
        'Rainy weather',
        'Poor drainage'
      ],
      prevention: [
        'Use certified disease-free seeds',
        'Plant resistant varieties',
        'Earthing up at proper time',
        'Avoid irrigation during cloudy weather',
        'Remove infected plants immediately'
      ],
      treatment: [
        'Metalaxyl 8% + Mancozeb 64% @ 500g/acre',
        'Cymoxanil 8% + Mancozeb 64% @ 500g/acre',
        'Start spraying at disease onset',
        'Repeat every 7-10 days'
      ],
      organic: [
        'Copper oxychloride 50% WP @ 600g/acre',
        'Bordeaux mixture (1% solution)',
        'Remove and destroy infected plants'
      ],
      prevalence: 60,
      economicLoss: '50-70%'
    },
    {
      id: 4,
      name: 'Bacterial Wilt',
      type: 'Bacterial',
      severity: 'Very High',
      affectedCrops: ['Tomato', 'Brinjal', 'Potato', 'Chilli'],
      symptoms: [
        'Sudden wilting without yellowing',
        'Wilting starts from top leaves',
        'Brown vascular discoloration',
        'Milky ooze from cut stems'
      ],
      causes: [
        'Soil-borne bacteria (Ralstonia)',
        'High temperature (30-35°C)',
        'Excess soil moisture',
        'Wounds from cultivation'
      ],
      prevention: [
        'Use resistant varieties',
        'Crop rotation (3-4 years)',
        'Avoid water logging',
        'Soil solarization before planting',
        'Use raised beds'
      ],
      treatment: [
        'Streptocycline 9% + Copper Oxy @ 1g + 25g/10L',
        'Spray/drench at 10-day intervals',
        'Remove infected plants with roots',
        'No complete cure - prevention is key'
      ],
      organic: [
        'Pseudomonas fluorescens soil treatment',
        'Trichoderma application',
        'Bleaching powder in irrigation water'
      ],
      prevalence: 25,
      economicLoss: '60-100%'
    },
    {
      id: 5,
      name: 'Aphid Infestation',
      type: 'Pest',
      severity: 'Medium',
      affectedCrops: ['All vegetables', 'Cotton', 'Mustard', 'Pulses'],
      symptoms: [
        'Curling and yellowing of leaves',
        'Sticky honeydew on leaves',
        'Sooty mold growth',
        'Stunted plant growth',
        'Virus transmission'
      ],
      causes: [
        'Dry weather conditions',
        'Excessive nitrogen',
        'Lack of natural predators',
        'Temperature 15-25°C'
      ],
      prevention: [
        'Use yellow sticky traps',
        'Encourage ladybird beetles',
        'Balanced fertilization',
        'Reflective mulches',
        'Remove alternate weed hosts'
      ],
      treatment: [
        'Imidacloprid 17.8% SL @ 60ml/acre',
        'Thiamethoxam 25% WG @ 40g/acre',
        'Spray during early morning',
        'Target undersides of leaves'
      ],
      organic: [
        'Neem oil 3ml/L + soap',
        'Garlic-chilli extract spray',
        'Strong water spray',
        'Release Chrysoperla (lacewings)'
      ],
      prevalence: 70,
      economicLoss: '15-25%'
    },
    {
      id: 6,
      name: 'Fruit Borer',
      type: 'Pest',
      severity: 'High',
      affectedCrops: ['Tomato', 'Brinjal', 'Okra', 'Chilli'],
      symptoms: [
        'Holes in fruits',
        'Wilted shoots',
        'Fruit drop',
        'Visible larvae inside fruits'
      ],
      causes: [
        'Warm weather (25-30°C)',
        'Continuous cropping',
        'High humidity',
        'Presence of flowering weeds'
      ],
      prevention: [
        'Install pheromone traps @ 15/acre',
        'Remove infested fruits/shoots',
        'Deep summer ploughing',
        'Avoid synthetic pyrethroid overuse',
        'Bird perches in field'
      ],
      treatment: [
        'Spinosad 45% SC @ 75ml/acre',
        'Emamectin Benzoate 5% SG @ 80g/acre',
        'Chlorantraniliprole 18.5% SC @ 60ml/acre',
        'Spray at flower initiation stage'
      ],
      organic: [
        'Bacillus thuringiensis spray',
        'Release Trichogramma cards @ 50,000/acre',
        'NSKE (Neem Seed Kernel Extract) 5%',
        'Hand picking of larvae'
      ],
      prevalence: 55,
      economicLoss: '40-60%'
    }
  ];

  // Prevention Tips by Category
  const preventionTips = {
    cultural: [
      { icon: '🌾', tip: 'Crop Rotation', desc: 'Rotate crops every season to break disease cycles. Never grow same crop family continuously.' },
      { icon: '🚜', tip: 'Deep Summer Ploughing', desc: 'Plough fields 2-3 times in summer to expose pests and pathogens to sunlight.' },
      { icon: '💧', tip: 'Proper Drainage', desc: 'Ensure good drainage to prevent water logging. Make furrows and ridges.' },
      { icon: '📏', tip: 'Correct Spacing', desc: 'Maintain recommended spacing for air circulation and light penetration.' },
      { icon: '🗑️', tip: 'Field Sanitation', desc: 'Remove crop residues and weeds regularly. Burn or compost infected plant parts.' },
      { icon: '🌱', tip: 'Resistant Varieties', desc: 'Use certified disease-resistant seeds from reputable sources.' }
    ],
    biological: [
      { icon: '🐞', tip: 'Beneficial Insects', desc: 'Conserve ladybird beetles, lacewings, and parasitic wasps. Avoid broad-spectrum pesticides.' },
      { icon: '🦅', tip: 'Bird Perches', desc: 'Install T-shaped perches @ 20-25/acre for birds to control insects.' },
      { icon: '🌼', tip: 'Trap Crops', desc: 'Plant marigold, castor on borders to attract and trap pests away from main crop.' },
      { icon: '🦠', tip: 'Biocontrol Agents', desc: 'Use Trichoderma, Pseudomonas for soil-borne diseases. Apply 5kg/acre with FYM.' },
      { icon: '🪤', tip: 'Pheromone Traps', desc: 'Install 12-15 traps/acre for monitoring and mass trapping of moths.' },
      { icon: '💛', tip: 'Sticky Traps', desc: 'Use yellow sticky traps @ 15-20/acre for whitefly, aphids, leaf miners.' }
    ],
    chemical: [
      { icon: '🌾', tip: 'Seed Treatment', desc: 'Treat seeds with Trichoderma 10g/kg or Carbendazim 2g/kg before sowing.' },
      { icon: '💊', tip: 'Soil Treatment', desc: 'Apply Carbofuran 3G @ 10kg/acre or Chlorpyriphos @ 4L/acre for soil pests.' },
      { icon: '💉', tip: 'Prophylactic Spray', desc: 'Spray protective fungicides before disease appearance during favorable conditions.' },
      { icon: '🔄', tip: 'Rotation of Chemicals', desc: 'Alternate between different groups to prevent resistance development.' },
      { icon: '⏰', tip: 'Spray Timing', desc: 'Spray early morning (6-10 AM) or evening (4-6 PM) for better efficacy.' },
      { icon: '💧', tip: 'Water Quality', desc: 'Use clean water. Add sticker @ 0.1% for better spray retention on leaves.' }
    ]
  };

  // Statistics for Charts
  const diseaseStats = {
    byType: [
      { type: 'Fungal', count: 45, color: '#ef4444' },
      { type: 'Bacterial', count: 20, color: '#f59e0b' },
      { type: 'Viral', count: 15, color: '#8b5cf6' },
      { type: 'Pest', count: 20, color: '#10b981' }
    ],
    bySeverity: [
      { severity: 'Very High', count: 25, color: '#dc2626' },
      { severity: 'High', count: 35, color: '#f59e0b' },
      { severity: 'Medium', count: 30, color: '#eab308' },
      { severity: 'Low', count: 10, color: '#22c55e' }
    ],
    monthlyOutbreaks: [
      { month: 'Jan', cases: 15 },
      { month: 'Feb', cases: 12 },
      { month: 'Mar', cases: 20 },
      { month: 'Apr', cases: 25 },
      { month: 'May', cases: 30 },
      { month: 'Jun', cases: 45 },
      { month: 'Jul', cases: 60 },
      { month: 'Aug', cases: 55 },
      { month: 'Sep', cases: 40 },
      { month: 'Oct', cases: 30 },
      { month: 'Nov', cases: 20 },
      { month: 'Dec', cases: 15 }
    ]
  };

  // Filter diseases
  const filteredDiseases = diseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         disease.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterCrop === 'all' || disease.affectedCrops.some(crop => 
      crop.toLowerCase().includes(filterCrop.toLowerCase())
    );
    return matchesSearch && matchesFilter;
  });

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'Very High': return '#dc2626';
      case 'High': return '#f59e0b';
      case 'Medium': return '#eab308';
      default: return '#22c55e';
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header with Back Button */}
<div style={{
  background: 'linear-gradient(135deg, #16a34a, #22c55e)',
  padding: '40px',
  borderRadius: '20px',
  color: 'white',
  marginBottom: '30px',
  boxShadow: '0 10px 30px rgba(22, 163, 74, 0.3)',
  position: 'relative'
}}>
  {/* Back Button */}
  <button
    onClick={() => {
      // Go back to home - this will work with your App.js structure
      if (window.location.pathname === '/') {
        window.location.reload();
      } else {
        window.history.back();
      }
    }}
    style={{
      position: 'absolute',
      top: '30px',
      right: '30px',
      background: 'rgba(255,255,255,0.2)',
      color: 'white',
      border: '2px solid rgba(255,255,255,0.5)',
      padding: '12px 24px',
      borderRadius: '10px',
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s'
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
      e.currentTarget.style.transform = 'translateX(-3px)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
      e.currentTarget.style.transform = 'translateX(0)';
    }}
  >
    <span style={{ fontSize: '18px' }}>←</span>
    Back to Home
  </button>

  <h1 style={{ margin: '0 0 10px 0', fontSize: '36px', fontWeight: 'bold', paddingRight: '180px' }}>
    🛡️ Disease Prevention & Management Center
  </h1>
  <p style={{ margin: 0, fontSize: '18px', opacity: 0.95 }}>
    Comprehensive guide to identify, prevent, and treat crop diseases
  </p>
</div>

        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'diseases', label: 'Disease Database', icon: <AlertCircle /> },
            { id: 'prevention', label: 'Prevention Tips', icon: <ShieldCheck /> },
            { id: 'charts', label: 'Statistics & Charts', icon: <BarChart3 /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              style={{
                padding: '15px 30px',
                background: selectedTab === tab.id ? '#16a34a' : 'white',
                color: selectedTab === tab.id ? 'white' : '#374151',
                border: '2px solid #16a34a',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Disease Database Tab */}
        {selectedTab === 'diseases' && (
          <div>
            {/* Search and Filter */}
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '20px',
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap'
            }}>
              <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
                <Search style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={20} />
                <input
                  type="text"
                  placeholder="Search diseases, symptoms, crops..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 12px 12px 45px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '10px',
                    fontSize: '15px',
                    outline: 'none'
                  }}
                />
              </div>
              <select
                value={filterCrop}
                onChange={(e) => setFilterCrop(e.target.value)}
                style={{
                  padding: '12px 20px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '15px',
                  cursor: 'pointer',
                  background: 'white'
                }}
              >
                <option value="all">All Crops</option>
                <option value="rice">Rice</option>
                <option value="wheat">Wheat</option>
                <option value="tomato">Tomato</option>
                <option value="potato">Potato</option>
                <option value="cotton">Cotton</option>
              </select>
            </div>

            {/* Disease Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
              {filteredDiseases.map(disease => (
                <div
                  key={disease.id}
                  onClick={() => setSelectedDisease(disease.id === selectedDisease ? null : disease.id)}
                  style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '24px',
                    cursor: 'pointer',
                    border: `3px solid ${selectedDisease === disease.id ? '#16a34a' : '#e5e7eb'}`,
                    transition: 'all 0.3s',
                    boxShadow: selectedDisease === disease.id ? '0 10px 30px rgba(22, 163, 74, 0.2)' : '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                    <div>
                      <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', color: '#111827' }}>
                        {disease.name}
                      </h3>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{
                          padding: '4px 12px',
                          background: disease.type === 'Pest' ? '#10b981' : disease.type === 'Bacterial' ? '#f59e0b' : '#ef4444',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {disease.type}
                        </span>
                        <span style={{
                          padding: '4px 12px',
                          background: getSeverityColor(disease.severity),
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {disease.severity}
                        </span>
                      </div>
                    </div>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '12px',
                      background: `linear-gradient(135deg, ${getSeverityColor(disease.severity)}20, ${getSeverityColor(disease.severity)}40)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '28px'
                    }}>
                      {disease.type === 'Pest' ? '🐛' : disease.type === 'Bacterial' ? '🦠' : '🍄'}
                    </div>
                  </div>

                  {/* Affected Crops */}
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>
                      AFFECTED CROPS:
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {disease.affectedCrops.map((crop, idx) => (
                        <span key={idx} style={{
                          padding: '4px 10px',
                          background: '#f3f4f6',
                          borderRadius: '6px',
                          fontSize: '12px',
                          color: '#374151'
                        }}>
                          🌾 {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    marginBottom: '15px'
                  }}>
                    <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '11px', color: '#92400e', fontWeight: '600', marginBottom: '4px' }}>
                        PREVALENCE
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#92400e' }}>
                        {disease.prevalence}%
                      </div>
                    </div>
                    <div style={{ background: '#fee2e2', padding: '12px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '11px', color: '#991b1b', fontWeight: '600', marginBottom: '4px' }}>
                        CROP LOSS
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#991b1b' }}>
                        {disease.economicLoss}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedDisease === disease.id && (
                    <div style={{
                      marginTop: '20px',
                      paddingTop: '20px',
                      borderTop: '2px solid #e5e7eb'
                    }}>
                      {/* Symptoms */}
                      <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#16a34a', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <AlertCircle size={18} /> Symptoms
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#4b5563', fontSize: '14px', lineHeight: '1.8' }}>
                          {disease.symptoms.map((symptom, idx) => (
                            <li key={idx}>{symptom}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Causes */}
                      <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#16a34a', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Info size={18} /> Favorable Conditions
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#4b5563', fontSize: '14px', lineHeight: '1.8' }}>
                          {disease.causes.map((cause, idx) => (
                            <li key={idx}>{cause}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Prevention */}
                      <div style={{ marginBottom: '20px', background: '#f0fdf4', padding: '15px', borderRadius: '10px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#16a34a', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <ShieldCheck size={18} /> Prevention Methods
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#15803d', fontSize: '14px', lineHeight: '1.8' }}>
                          {disease.prevention.map((method, idx) => (
                            <li key={idx}>{method}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Treatment */}
                      <div style={{ marginBottom: '15px', background: '#fef3c7', padding: '15px', borderRadius: '10px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#92400e', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          💊 Chemical Treatment
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#92400e', fontSize: '14px', lineHeight: '1.8' }}>
                          {disease.treatment.map((method, idx) => (
                            <li key={idx}>{method}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Organic */}
                      <div style={{ background: '#ecfdf5', padding: '15px', borderRadius: '10px' }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#047857', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          🌿 Organic Control
                        </h4>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#047857', fontSize: '14px', lineHeight: '1.8' }}>
                          {disease.organic.map((method, idx) => (
                            <li key={idx}>{method}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Click to expand indicator */}
                  <div style={{
                    marginTop: '15px',
                    textAlign: 'center',
                    color: '#16a34a',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}>
                    {selectedDisease === disease.id ? '▲ Click to collapse' : '▼ Click for details'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prevention Tips Tab */}
        {selectedTab === 'prevention' && (
          <div>
            {/* Cultural Practices */}
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '28px',
                color: '#16a34a',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <Leaf size={32} /> Cultural Practices
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {preventionTips.cultural.map((tip, idx) => (
                  <div key={idx} style={{
                    background: 'white',
                    padding: '24px',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#16a34a';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(22, 163, 74, 0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>{tip.icon}</div>
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#111827' }}>{tip.tip}</h3>
                    <p style={{ margin: 0, color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Biological Control */}
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '28px',
                color: '#16a34a',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <Bug size={32} /> Biological Control
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {preventionTips.biological.map((tip, idx) => (
                  <div key={idx} style={{
                    background: 'white',
                    padding: '24px',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#10b981';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(16, 185, 129, 0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>{tip.icon}</div>
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#111827' }}>{tip.tip}</h3>
                    <p style={{ margin: 0, color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chemical Control */}
            <div>
              <h2 style={{
                fontSize: '28px',
                color: '#16a34a',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <Droplet size={32} /> Chemical Control
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {preventionTips.chemical.map((tip, idx) => (
                  <div key={idx} style={{
                    background: 'white',
                    padding: '24px',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#f59e0b';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(245, 158, 11, 0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>{tip.icon}</div>
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#111827' }}>{tip.tip}</h3>
                    <p style={{ margin: 0, color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Statistics & Charts Tab */}
        {selectedTab === 'charts' && (
          <div>
            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                color: 'white',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(239, 68, 68, 0.3)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>🍄</div>
                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>45%</div>
                <div style={{ fontSize: '16px', opacity: 0.9 }}>Fungal Diseases</div>
              </div>
              
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: 'white',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(245, 158, 11, 0.3)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>🦠</div>
                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>20%</div>
                <div style={{ fontSize: '16px', opacity: 0.9 }}>Bacterial Diseases</div>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>🐛</div>
                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>20%</div>
                <div style={{ fontSize: '16px', opacity: 0.9 }}>Pest Attacks</div>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                color: 'white',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>🦟</div>
                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>15%</div>
                <div style={{ fontSize: '16px', opacity: 0.9 }}>Viral Diseases</div>
              </div>
            </div>

            {/* Disease Distribution by Type */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '16px',
              marginBottom: '30px',
              border: '2px solid #e5e7eb'
            }}>
              <h3 style={{
                margin: '0 0 25px 0',
                fontSize: '22px',
                color: '#111827',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <PieChart size={24} /> Disease Distribution by Type
              </h3>
              <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Pie Chart Visualization */}
                <div style={{ position: 'relative', width: '250px', height: '250px' }}>
                  <svg width="250" height="250" viewBox="0 0 250 250">
                    <circle cx="125" cy="125" r="100" fill="#ef4444" stroke="white" strokeWidth="3" />
                    <path d="M 125 125 L 125 25 A 100 100 0 0 1 216.5 88.4 Z" fill="#f59e0b" stroke="white" strokeWidth="3" />
                    <path d="M 125 125 L 216.5 88.4 A 100 100 0 0 1 216.5 161.6 Z" fill="#8b5cf6" stroke="white" strokeWidth="3" />
                    <path d="M 125 125 L 216.5 161.6 A 100 100 0 0 1 125 225 Z" fill="#10b981" stroke="white" strokeWidth="3" />
                    <circle cx="125" cy="125" r="60" fill="white" />
                    <text x="125" y="125" textAnchor="middle" dy=".3em" style={{ fontSize: '32px', fontWeight: 'bold', fill: '#111827' }}>100%</text>
                  </svg>
                </div>

                {/* Legend */}
                <div style={{ flex: 1 }}>
                  {diseaseStats.byType.map((item, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '15px',
                      marginBottom: '10px',
                      background: '#f9fafb',
                      borderRadius: '10px',
                      borderLeft: `5px solid ${item.color}`
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '4px',
                          background: item.color
                        }} />
                        <span style={{ fontSize: '16px', color: '#374151', fontWeight: '500' }}>
                          {item.type} Diseases
                        </span>
                      </div>
                      <span style={{ fontSize: '20px', fontWeight: 'bold', color: item.color }}>
                        {item.count}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Severity Distribution */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '16px',
              marginBottom: '30px',
              border: '2px solid #e5e7eb'
            }}>
              <h3 style={{
                margin: '0 0 25px 0',
                fontSize: '22px',
                color: '#111827',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <BarChart3 size={24} /> Disease Severity Distribution
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {diseaseStats.bySeverity.map((item, idx) => {
                  const maxCount = Math.max(...diseaseStats.bySeverity.map(i => i.count));
                  const percentage = (item.count / maxCount) * 100;
                  return (
                    <div key={idx}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '8px'
                      }}>
                        <span style={{ fontSize: '15px', fontWeight: '600', color: '#374151' }}>
                          {item.severity}
                        </span>
                        <span style={{ fontSize: '15px', fontWeight: 'bold', color: item.color }}>
                          {item.count}%
                        </span>
                      </div>
                      <div style={{
                        height: '30px',
                        background: '#f3f4f6',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        position: 'relative'
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${percentage}%`,
                          background: `linear-gradient(90deg, ${item.color}, ${item.color}dd)`,
                          borderRadius: '8px',
                          transition: 'width 1s ease-out',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          paddingRight: '12px'
                        }}>
                          <span style={{ color: 'white', fontSize: '13px', fontWeight: 'bold' }}>
                            {item.count} diseases
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Monthly Outbreak Trends */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '16px',
              border: '2px solid #e5e7eb'
            }}>
              <h3 style={{
                margin: '0 0 25px 0',
                fontSize: '22px',
                color: '#111827',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <TrendingUp size={24} /> Monthly Disease Outbreak Trends
              </h3>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '300px', paddingTop: '20px' }}>
                {diseaseStats.monthlyOutbreaks.map((month, idx) => {
                  const maxCases = Math.max(...diseaseStats.monthlyOutbreaks.map(m => m.cases));
                  const height = (month.cases / maxCases) * 250;
                  const color = month.cases > 40 ? '#ef4444' : month.cases > 25 ? '#f59e0b' : '#10b981';
                  
                  return (
                    <div key={idx} style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <div style={{
                        fontSize: '13px',
                        fontWeight: 'bold',
                        color: color,
                        minHeight: '20px'
                      }}>
                        {month.cases}
                      </div>
                      <div style={{
                        width: '100%',
                        height: `${height}px`,
                        background: `linear-gradient(180deg, ${color}, ${color}cc)`,
                        borderRadius: '8px 8px 0 0',
                        transition: 'height 1s ease-out',
                        position: 'relative',
                        boxShadow: `0 -4px 15px ${color}40`
                      }}>
                        {month.cases > 40 && (
                          <div style={{
                            position: 'absolute',
                            top: '-25px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '20px'
                          }}>
                            ⚠️
                          </div>
                        )}
                      </div>
                      <div style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#6b7280',
                        textAlign: 'center'
                      }}>
                        {month.month}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Legend */}
              <div style={{
                marginTop: '30px',
                display: 'flex',
                justifyContent: 'center',
                gap: '30px',
                flexWrap: 'wrap'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '20px', height: '20px', background: '#10b981', borderRadius: '4px' }} />
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>Low (0-25)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '20px', height: '20px', background: '#f59e0b', borderRadius: '4px' }} />
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>Medium (26-40)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '20px', height: '20px', background: '#ef4444', borderRadius: '4px' }} />
                  <span style={{ fontSize: '14px', color: '#6b7280' }}>High (40+)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseasePreventionCharts;