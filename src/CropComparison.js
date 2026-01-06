import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

const CropComparison = ({ onBack, crops }) => {
  const [selectedCrops, setSelectedCrops] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  // Toggle crop selection
  const toggleCrop = (cropId) => {
    if (selectedCrops.includes(cropId)) {
      setSelectedCrops(selectedCrops.filter(id => id !== cropId));
    } else {
      if (selectedCrops.length < 4) {
        setSelectedCrops([...selectedCrops, cropId]);
      } else {
        alert('Maximum 4 crops can be compared at once!');
      }
    }
  };

  // Get comparison data
  const getComparisonData = () => {
    return selectedCrops.map(cropId => crops[cropId]);
  };

  // Chart colors
  const CHART_COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'];

  // Comparison View
  if (showComparison && selectedCrops.length >= 2) {
    const comparisonCrops = getComparisonData();

    // Prepare chart data
    const profitData = comparisonCrops.map((crop, idx) => ({
      name: crop.name,
      profit: parseInt(crop.profit.replace(/[^\d]/g, '')),
      fill: CHART_COLORS[idx]
    }));

    const costRevenueData = comparisonCrops.map((crop, idx) => ({
      name: crop.name,
      cost: parseInt(crop.cost.replace(/[^\d]/g, '')),
      revenue: parseInt(crop.revenue.replace(/[^\d]/g, '')),
      fill: CHART_COLORS[idx]
    }));

    const yieldData = comparisonCrops.map((crop, idx) => ({
      name: crop.name,
      yield: parseInt(crop.yield.replace(/[^\d]/g, '')),
      fill: CHART_COLORS[idx]
    }));

    const radarData = [
      {
        attribute: 'Profit (₹1000s)',
        ...comparisonCrops.reduce((acc, crop, idx) => {
          acc[crop.name] = parseInt(crop.profit.replace(/[^\d]/g, '')) / 1000;
          return acc;
        }, {})
      },
      {
        attribute: 'Yield (q/acre)',
        ...comparisonCrops.reduce((acc, crop, idx) => {
          acc[crop.name] = parseInt(crop.yield.replace(/[^\d]/g, ''));
          return acc;
        }, {})
      },
      {
        attribute: 'Revenue (₹1000s)',
        ...comparisonCrops.reduce((acc, crop, idx) => {
          acc[crop.name] = parseInt(crop.revenue.replace(/[^\d]/g, '')) / 1000;
          return acc;
        }, {})
      }
    ];

    // Find best crop
    const bestProfit = comparisonCrops.reduce((prev, current) => 
      parseInt(current.profit.replace(/[^\d]/g, '')) > parseInt(prev.profit.replace(/[^\d]/g, '')) ? current : prev
    );

    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
        {/* Header */}
        <div style={{ background: 'rgba(255,255,255,0.95)', padding: '20px 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
            <h1 style={{ color: '#2d5016', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>📊 Crop Comparison Results</h1>
            <button 
              onClick={() => setShowComparison(false)}
              style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              ← Change Selection
            </button>
          </div>
        </div>

        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
          {/* Best Crop Recommendation */}
          <div style={{ background: 'linear-gradient(135deg, #10B981, #059669)', borderRadius: '20px', padding: '40px', marginBottom: '30px', color: 'white', boxShadow: '0 10px 35px rgba(16, 185, 129, 0.4)' }}>
            <h2 style={{ margin: '0 0 15px 0', fontSize: '28px', fontWeight: 'bold' }}>🏆 Best Profit: {bestProfit.name}</h2>
            <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '10px' }}>{bestProfit.profit}</div>
            <p style={{ fontSize: '16px', opacity: 0.95, margin: 0 }}>
              Highest net profit per acre among selected crops. Expected yield: {bestProfit.yield}
            </p>
          </div>

          {/* Side-by-Side Statistics */}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${comparisonCrops.length}, 1fr)`, gap: '20px', marginBottom: '30px' }}>
            {comparisonCrops.map((crop, idx) => (
              <div key={crop.id} style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', border: `3px solid ${CHART_COLORS[idx]}` }}>
                <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '15px' }}>{crop.emoji}</div>
                <h3 style={{ textAlign: 'center', color: '#2d5016', margin: '0 0 20px 0', fontSize: '22px', fontWeight: 'bold' }}>{crop.name}</h3>
                
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div style={{ padding: '12px', background: '#e8f5e9', borderRadius: '8px' }}>
                    <div style={{ color: '#2e7d32', fontSize: '12px', marginBottom: '4px' }}>Season</div>
                    <div style={{ color: '#1b5e20', fontWeight: 'bold', fontSize: '14px' }}>{crop.season}</div>
                  </div>
                  <div style={{ padding: '12px', background: '#fff3e0', borderRadius: '8px' }}>
                    <div style={{ color: '#e65100', fontSize: '12px', marginBottom: '4px' }}>Duration</div>
                    <div style={{ color: '#bf360c', fontWeight: 'bold', fontSize: '14px' }}>{crop.duration}</div>
                  </div>
                  <div style={{ padding: '12px', background: '#e8f5e9', borderRadius: '8px' }}>
                    <div style={{ color: '#2e7d32', fontSize: '12px', marginBottom: '4px' }}>Yield</div>
                    <div style={{ color: '#1b5e20', fontWeight: 'bold', fontSize: '14px' }}>{crop.yield}</div>
                  </div>
                  <div style={{ padding: '12px', background: '#fff9c4', borderRadius: '8px' }}>
                    <div style={{ color: '#f57f17', fontSize: '12px', marginBottom: '4px' }}>Market Price</div>
                    <div style={{ color: '#f57f17', fontWeight: 'bold', fontSize: '14px' }}>{crop.price}</div>
                  </div>
                  <div style={{ padding: '12px', background: '#ffebee', borderRadius: '8px' }}>
                    <div style={{ color: '#c62828', fontSize: '12px', marginBottom: '4px' }}>Cost</div>
                    <div style={{ color: '#b71c1c', fontWeight: 'bold', fontSize: '14px' }}>{crop.cost}</div>
                  </div>
                  <div style={{ padding: '12px', background: `${CHART_COLORS[idx]}20`, borderRadius: '8px' }}>
                    <div style={{ color: CHART_COLORS[idx], fontSize: '12px', marginBottom: '4px' }}>Net Profit</div>
                    <div style={{ color: CHART_COLORS[idx], fontWeight: 'bold', fontSize: '18px' }}>{crop.profit}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Profit Comparison Chart */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '35px', marginBottom: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold' }}>💰 Net Profit Comparison</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={profitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" stroke="#616161" style={{ fontSize: '14px', fontWeight: 'bold' }} />
                <YAxis stroke="#616161" style={{ fontSize: '13px' }} label={{ value: 'Profit (₹)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 'bold' } }} />
                <Tooltip 
                  contentStyle={{ background: 'white', border: '2px solid #4a7c2c', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Net Profit']}
                />
                <Bar dataKey="profit" radius={[8, 8, 0, 0]}>
                  {profitData.map((entry, index) => (
                    <Bar key={`cell-${index}`} dataKey="profit" fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Cost vs Revenue Chart */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '35px', marginBottom: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold' }}>📊 Cost vs Revenue Analysis</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={costRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" stroke="#616161" style={{ fontSize: '14px', fontWeight: 'bold' }} />
                <YAxis stroke="#616161" style={{ fontSize: '13px' }} label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 'bold' } }} />
                <Tooltip 
                  contentStyle={{ background: 'white', border: '2px solid #4a7c2c', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="cost" fill="#EF4444" name="Total Cost" radius={[8, 8, 0, 0]} />
                <Bar dataKey="revenue" fill="#10B981" name="Total Revenue" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Yield Comparison */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '35px', marginBottom: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold' }}>🌾 Expected Yield Comparison</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" stroke="#616161" style={{ fontSize: '14px', fontWeight: 'bold' }} />
                <YAxis stroke="#616161" style={{ fontSize: '13px' }} label={{ value: 'Yield (quintals/acre)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fontWeight: 'bold' } }} />
                <Tooltip 
                  contentStyle={{ background: 'white', border: '2px solid #4a7c2c', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value) => [`${value} quintals/acre`, 'Yield']}
                />
                <Bar dataKey="yield" radius={[8, 8, 0, 0]}>
                  {yieldData.map((entry, index) => (
                    <Bar key={`cell-${index}`} dataKey="yield" fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Overall Performance Radar */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '35px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold' }}>🎯 Overall Performance Radar</h2>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#c8e6c9" />
                <PolarAngleAxis dataKey="attribute" tick={{ fill: '#2d5016', fontSize: 13, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={90} domain={[0, 'auto']} tick={{ fill: '#757575' }} />
                <Tooltip contentStyle={{ background: 'white', border: '2px solid #4a7c2c', borderRadius: '10px' }} />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                {comparisonCrops.map((crop, idx) => (
                  <Radar 
                    key={crop.id}
                    name={crop.name} 
                    dataKey={crop.name} 
                    stroke={CHART_COLORS[idx]} 
                    fill={CHART_COLORS[idx]} 
                    fillOpacity={0.5}
                    strokeWidth={2}
                  />
                ))}
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  // Selection View
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
      {/* Header */}
      <div style={{ background: 'rgba(255,255,255,0.95)', padding: '20px 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
          <h1 style={{ color: '#2d5016', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>📊 Compare Crops</h1>
          <button 
            onClick={onBack}
            style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            ← Back to Home
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Instructions */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '30px', marginBottom: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '24px', fontWeight: 'bold' }}>📋 How to Compare</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', background: '#10B981', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', flexShrink: 0 }}>1</div>
              <div>
                <div style={{ color: '#2d5016', fontWeight: 'bold', marginBottom: '5px' }}>Select 2-4 Crops</div>
                <div style={{ color: '#757575', fontSize: '14px' }}>Click on crop cards below to select</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', background: '#3B82F6', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', flexShrink: 0 }}>2</div>
              <div>
                <div style={{ color: '#2d5016', fontWeight: 'bold', marginBottom: '5px' }}>Click Compare</div>
                <div style={{ color: '#757575', fontSize: '14px' }}>View side-by-side analysis</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <div style={{ width: '40px', height: '40px', background: '#F59E0B', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', flexShrink: 0 }}>3</div>
              <div>
                <div style={{ color: '#2d5016', fontWeight: 'bold', marginBottom: '5px' }}>Make Decision</div>
                <div style={{ color: '#757575', fontSize: '14px' }}>Choose best crop for your farm</div>
              </div>
            </div>
          </div>

          {/* Selected Crops Badge */}
          <div style={{ marginTop: '20px', padding: '15px', background: selectedCrops.length >= 2 ? '#e8f5e9' : '#fff3e0', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ color: selectedCrops.length >= 2 ? '#2e7d32' : '#e65100', fontWeight: 'bold', fontSize: '16px' }}>
                Selected: {selectedCrops.length} crop{selectedCrops.length !== 1 ? 's' : ''}
              </span>
              {selectedCrops.length < 2 && (
                <span style={{ color: '#f57f17', fontSize: '14px', marginLeft: '10px' }}>
                  (Minimum 2 crops required)
                </span>
              )}
            </div>
            {selectedCrops.length >= 2 && (
              <button 
                onClick={() => setShowComparison(true)}
                style={{ 
                  background: 'linear-gradient(135deg, #10B981, #059669)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '12px 30px', 
                  borderRadius: '8px', 
                  cursor: 'pointer', 
                  fontWeight: 'bold',
                  fontSize: '16px',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Compare Now →
              </button>
            )}
          </div>
        </div>

        {/* Crop Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {Object.values(crops).map((crop) => {
            const isSelected = selectedCrops.includes(crop.id);
            return (
              <div
                key={crop.id}
                onClick={() => toggleCrop(crop.id)}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '25px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: isSelected ? '0 8px 30px rgba(16, 185, 129, 0.4)' : '0 5px 20px rgba(0,0,0,0.12)',
                  border: isSelected ? '3px solid #10B981' : '2px solid transparent',
                  position: 'relative'
                }}
                onMouseOver={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.borderColor = '#4a7c2c';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'transparent';
                  }
                }}
              >
                {isSelected && (
                  <div style={{ position: 'absolute', top: '15px', right: '15px', width: '30px', height: '30px', background: '#10B981', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold' }}>
                    ✓
                  </div>
                )}
                <div style={{ fontSize: '55px', textAlign: 'center', marginBottom: '12px' }}>{crop.emoji}</div>
                <h4 style={{ textAlign: 'center', color: '#2d5016', marginBottom: '6px', fontSize: '20px', fontWeight: 'bold' }}>{crop.name}</h4>
                <p style={{ textAlign: 'center', color: '#6b9b47', fontSize: '12px', marginBottom: '18px', fontWeight: '600' }}>{crop.season} • {crop.duration}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid #e8f5e9' }}>
                  <span style={{ color: '#4a7c2c', fontSize: '13px', fontWeight: '600' }}>Profit:</span>
                  <span style={{ color: '#10B981', fontWeight: 'bold', fontSize: '13px' }}>{crop.profit}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CropComparison;