import React, { useState } from 'react';

const GovernmentSchemes = ({ onBack }) => {
  const [selectedScheme, setSelectedScheme] = useState(null);

  // COMPACT SCHEMES DATABASE - Top 6 Most Important
  const schemes = {
    pmkisan: {
      id: 'pmkisan',
      name: 'PM-KISAN',
      icon: '💰',
      amount: '₹6,000/year',
      description: 'Direct income support. ₹2,000 every 4 months to all farmers.',
      eligibility: ['✓ All farmers with land', '✓ Aadhaar card required', '✓ Bank account mandatory', '❌ Not for tax payers'],
      benefits: ['₹2,000 × 3 times per year', 'Direct bank transfer', 'No middlemen'],
      documents: ['Aadhaar card', 'Bank passbook', 'Land papers', 'Mobile number'],
      apply: 'Visit pmkisan.gov.in → New Registration → Enter Aadhaar → Submit',
      helpline: '📞 155261 | 🌐 pmkisan.gov.in',
      status: 'Check status on pmkisan.gov.in with Aadhaar'
    },

    fasalbima: {
      id: 'fasalbima',
      name: 'Fasal Bima (Crop Insurance)',
      icon: '🛡️',
      amount: 'Premium: 1.5-2% only',
      description: 'Crop insurance against drought, flood, pests. Very low premium, high coverage.',
      eligibility: ['✓ All farmers', '✓ Landowner or tenant', '✓ Apply before sowing deadline'],
      benefits: ['Premium: 2% for Kharif, 1.5% for Rabi', 'Govt pays 90% premium', 'Coverage up to ₹50,000/acre'],
      documents: ['Aadhaar', 'Bank account', 'Land papers/Tenancy', 'Sowing certificate'],
      apply: 'Visit bank or pmfby.gov.in before sowing. KCC holders auto-enrolled.',
      helpline: '📞 18001801551 | 🌐 pmfby.gov.in',
      status: 'Report crop loss within 72 hours. Call helpline immediately.'
    },

    kcc: {
      id: 'kcc',
      name: 'Kisan Credit Card (KCC)',
      icon: '💳',
      amount: 'Up to ₹3 lakh',
      description: 'Low-interest agriculture loan. Interest only 2% with govt subsidy.',
      eligibility: ['✓ Farmers with land', '✓ Age 18-75 years', '✓ Good CIBIL score'],
      benefits: ['Interest: 7% - 2% subsidy - 3% rebate = 2% effective', 'No collateral up to ₹3L', 'ATM card facility'],
      documents: ['KCC form', 'Aadhaar/PAN', 'Land papers', '2 photos'],
      apply: 'Visit any bank → Fill KCC form → Submit documents → Get card in 15 days',
      helpline: '📞 022-26539895 (NABARD)',
      status: 'Valid 5 years. Renew before expiry at bank.'
    },

    soilcard: {
      id: 'soilcard',
      name: 'Soil Health Card',
      icon: '🔬',
      amount: 'FREE Testing',
      description: 'Free soil testing with nutrient recommendations. Save 20-30% fertilizer cost.',
      eligibility: ['✓ All farmers', '✓ Free for everyone', '✓ Every 2 years'],
      benefits: ['FREE soil NPK testing', 'Fertilizer dose recommendations', 'Save fertilizer costs'],
      documents: ['No documents needed', 'Just provide land location'],
      apply: 'Visit Agriculture Dept or soilhealth.dac.gov.in → Register → Book test',
      helpline: '📞 District Agriculture Office',
      status: 'Results in 10-20 days. Card valid 2 years.'
    },

    pkvy: {
      id: 'pkvy',
      name: 'PKVY Organic Farming',
      icon: '🌱',
      amount: '₹50,000 (3 years)',
      description: 'Support for organic farming. ₹50,000 over 3 years plus free certification.',
      eligibility: ['✓ Farmer groups (50+ farmers)', '✓ 50 acre cluster', '✓ 3 year commitment'],
      benefits: ['₹50,000 over 3 years', 'Free organic certification', 'Training included'],
      documents: ['Group details', 'Land records', 'Cluster proposal'],
      apply: 'Form 50-farmer group → Submit to District Agriculture Office → Get approval',
      helpline: '📞 District ATMA Office',
      status: 'Contact agriculture office for active clusters.'
    },

    subsidy: {
      id: 'subsidy',
      name: 'Equipment Subsidy',
      icon: '🚜',
      amount: '40-50% subsidy',
      description: 'Get 40-50% subsidy on tractors, drip irrigation, farm equipment.',
      eligibility: ['✓ All farmers', '✓ Small farmers: 50%', '✓ Others: 40%'],
      benefits: ['Tractor: ₹2.5L subsidy', 'Drip: ₹40,000/acre', 'Implements: 40% off'],
      documents: ['Aadhaar', 'Land papers', 'Bank details', 'Quotation from dealer'],
      apply: 'Visit Agriculture Dept → Apply during notification → Buy equipment → Get subsidy',
      helpline: '📞 022-26539895 (NABARD)',
      status: 'Apply when notification released. First-come-first-serve.'
    }
  };

  // Detail View
  if (selectedScheme) {
    const s = schemes[selectedScheme];
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
        <div style={{ background: 'white', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <button onClick={() => setSelectedScheme(null)} style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>← Back</button>
              <span style={{ fontSize: '40px' }}>{s.icon}</span>
              <div>
                <h1 style={{ margin: 0, fontSize: '24px', color: '#2d5016' }}>{s.name}</h1>
                <p style={{ margin: '5px 0 0 0', color: '#757575' }}>{s.amount}</p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
          {/* Description */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>📋 Overview</h2>
            <p style={{ color: '#424242', fontSize: '16px', lineHeight: '1.8' }}>{s.description}</p>
          </div>

          {/* Eligibility */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>✅ Eligibility</h2>
            {s.eligibility.map((item, i) => (
              <div key={i} style={{ padding: '12px 15px', background: item.startsWith('✓') ? '#e8f5e9' : '#ffebee', borderRadius: '8px', marginBottom: '10px', color: item.startsWith('✓') ? '#1b5e20' : '#c62828', fontSize: '15px', fontWeight: '500' }}>
                {item}
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>✨ Benefits</h2>
            {s.benefits.map((item, i) => (
              <div key={i} style={{ padding: '12px 15px', background: '#f9fbe7', borderRadius: '8px', marginBottom: '10px', color: '#f57f17', fontSize: '15px', fontWeight: '500' }}>• {item}</div>
            ))}
          </div>

          {/* Documents */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>📄 Documents Required</h2>
            {s.documents.map((item, i) => (
              <div key={i} style={{ padding: '12px 15px', background: '#e3f2fd', borderRadius: '8px', marginBottom: '10px', color: '#0d47a1', fontSize: '15px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '25px', height: '25px', background: '#1976d2', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>{i + 1}</span>
                {item}
              </div>
            ))}
          </div>

          {/* How to Apply */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>📝 How to Apply</h2>
            <div style={{ padding: '20px', background: '#fff3e0', borderRadius: '10px', color: '#e65100', fontSize: '15px', lineHeight: '1.8', fontWeight: '500' }}>
              {s.apply}
            </div>
          </div>

          {/* Status Check */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '15px', fontSize: '22px' }}>🔍 Check Status</h2>
            <div style={{ padding: '20px', background: '#e1f5fe', borderRadius: '10px', color: '#01579b', fontSize: '15px', lineHeight: '1.8', fontWeight: '500' }}>
              {s.status}
            </div>
          </div>

          {/* Helpline */}
          <div style={{ background: 'linear-gradient(135deg, #4a7c2c, #6b9b47)', borderRadius: '16px', padding: '30px', color: 'white', boxShadow: '0 8px 25px rgba(74, 124, 44, 0.4)' }}>
            <h2 style={{ marginBottom: '15px', fontSize: '22px' }}>📞 Contact & Helpline</h2>
            <div style={{ fontSize: '18px', fontWeight: 'bold', lineHeight: '2' }}>
              {s.helpline}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main List View
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
      <div style={{ background: 'white', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ color: '#2d5016', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>🏛️ Government Schemes for Farmers</h1>
          <button onClick={onBack} style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>← Back</button>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        <h2 style={{ color: 'white', marginBottom: '30px', fontSize: '24px', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
          📚 Top 6 Government Schemes ({Object.keys(schemes).length} Schemes)
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
          {Object.values(schemes).map((scheme) => (
            <div
              key={scheme.id}
              onClick={() => setSelectedScheme(scheme.id)}
              style={{ background: 'white', borderRadius: '16px', padding: '30px', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 5px 20px rgba(0,0,0,0.12)', border: '2px solid transparent' }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
                e.currentTarget.style.borderColor = '#4a7c2c';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.12)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>{scheme.icon}</div>
              <h3 style={{ color: '#2d5016', margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>{scheme.name}</h3>
              <p style={{ color: '#757575', margin: '0 0 15px 0', fontSize: '13px', lineHeight: '1.6' }}>
                {scheme.description}
              </p>
              
              <div style={{ background: '#e8f5e9', padding: '10px', borderRadius: '8px', textAlign: 'center', marginBottom: '15px' }}>
                <div style={{ color: '#2e7d32', fontSize: '18px', fontWeight: 'bold' }}>{scheme.amount}</div>
              </div>

              <div style={{ padding: '12px', background: '#f5f5f5', borderRadius: '8px', textAlign: 'center', color: '#4a7c2c', fontSize: '14px', fontWeight: 'bold' }}>
                View Full Details →
              </div>
            </div>
          ))}
        </div>

        {/* Quick Info Banner */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginTop: '40px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#2d5016', marginBottom: '20px', fontSize: '24px', fontWeight: 'bold' }}>💡 Quick Tips</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div style={{ padding: '20px', background: '#e8f5e9', borderRadius: '12px' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📞</div>
              <div style={{ color: '#1b5e20', fontWeight: 'bold', marginBottom: '5px' }}>Kisan Call Centre</div>
              <div style={{ color: '#2e7d32', fontSize: '14px' }}>1800-180-1551 (24×7 FREE)</div>
            </div>
            <div style={{ padding: '20px', background: '#fff3e0', borderRadius: '12px' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>🌐</div>
              <div style={{ color: '#bf360c', fontWeight: 'bold', marginBottom: '5px' }}>PM-KISAN Portal</div>
              <div style={{ color: '#e65100', fontSize: '14px' }}>pmkisan.gov.in</div>
            </div>
            <div style={{ padding: '20px', background: '#e3f2fd', borderRadius: '12px' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>🏢</div>
              <div style={{ color: '#0d47a1', fontWeight: 'bold', marginBottom: '5px' }}>Visit Office</div>
              <div style={{ color: '#1565c0', fontSize: '14px' }}>District Agriculture Dept</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSchemes;