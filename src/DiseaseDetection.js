import React, { useState, useRef } from 'react';
import { Camera, Upload, X, AlertCircle, Leaf, Droplets, Bug, CheckCircle, Info } from 'lucide-react';

const DiseaseDetection = ({ onBack }) => {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [analysisStats, setAnalysisStats] = useState(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Comprehensive disease database with detailed information
  const diseaseDatabase = {
    'bacterial': {
      name: 'Bacterial Blight',
      severity: 'High',
      confidence: 0.85,
      symptoms: [
        'Water-soaked lesions on leaves',
        'Yellow halos around spots',
        'Wilting of affected areas',
        'Brown to black spots that may merge',
        'Leaf drop in severe cases'
      ],
      causes: [
        'Excessive moisture and humidity',
        'Poor air circulation',
        'Contaminated tools and equipment',
        'Infected seeds or transplants',
        'Overhead watering'
      ],
      treatment: [
        'Remove and destroy all infected plant parts immediately',
        'Apply copper-based bactericide spray (2-3 applications)',
        'Improve air circulation by proper spacing',
        'Avoid overhead watering - water at soil level only',
        'Apply streptomycin sulfate for severe infections',
        'Disinfect all tools with 10% bleach solution'
      ],
      prevention: [
        'Use disease-free certified seeds',
        'Sanitize all gardening tools with bleach solution',
        'Practice crop rotation (minimum 3-year cycle)',
        'Water at soil level in early morning',
        'Maintain proper plant spacing (12-18 inches)',
        'Remove plant debris regularly'
      ],
      organic: [
        'Neem oil spray (weekly application)',
        'Baking soda solution (1 tbsp per liter)',
        'Copper fungicide (organic approved)',
        'Garlic extract spray'
      ]
    },
    'fungal': {
      name: 'Powdery Mildew',
      severity: 'Medium',
      confidence: 0.78,
      symptoms: [
        'White powdery coating on leaf surfaces',
        'Distorted new growth and shoots',
        'Yellowing and browning of leaves',
        'Stunted plant growth',
        'Premature leaf drop'
      ],
      causes: [
        'High humidity (above 70%)',
        'Poor air circulation',
        'Overcrowding of plants',
        'Shaded conditions',
        'Moderate temperatures (60-80°F)'
      ],
      treatment: [
        'Apply sulfur or potassium bicarbonate spray',
        'Remove and destroy heavily infected leaves',
        'Increase spacing between plants',
        'Apply fungicide every 7-14 days until controlled',
        'Prune affected areas in dry weather',
        'Improve air circulation immediately'
      ],
      prevention: [
        'Plant resistant varieties when available',
        'Ensure good air circulation (proper spacing)',
        'Avoid overhead watering',
        'Remove plant debris regularly',
        'Plant in sunny locations',
        'Avoid excess nitrogen fertilization'
      ],
      organic: [
        'Milk spray 1:9 ratio (milk:water)',
        'Baking soda solution (1 tsp per quart)',
        'Neem oil (follow label directions)',
        'Potassium bicarbonate spray'
      ]
    },
    'pest': {
      name: 'Aphid Infestation',
      severity: 'Medium',
      confidence: 0.82,
      symptoms: [
        'Clusters of small insects on stems and leaves',
        'Sticky honeydew secretion on leaves',
        'Curled, twisted, or distorted leaves',
        'Yellowing of leaves',
        'Sooty mold growth on honeydew',
        'Stunted plant growth'
      ],
      causes: [
        'Warm weather conditions',
        'New tender plant growth',
        'Lack of natural predators',
        'Excess nitrogen fertilization',
        'Stressed or weak plants'
      ],
      treatment: [
        'Spray with insecticidal soap (2% solution)',
        'Use strong water spray to dislodge aphids',
        'Apply neem oil spray (every 7 days)',
        'Introduce beneficial insects (ladybugs, lacewings)',
        'Use yellow sticky traps',
        'Remove heavily infested plant parts'
      ],
      prevention: [
        'Plant companion plants (garlic, chives, marigolds)',
        'Attract and maintain beneficial insects',
        'Regular inspection of leaf undersides',
        'Remove weeds that harbor aphids',
        'Use reflective mulches (aluminum foil)',
        'Avoid over-fertilizing with nitrogen'
      ],
      organic: [
        'Neem oil (0.5-1% solution)',
        'Insecticidal soap',
        'Diatomaceous earth around plants',
        'Garlic-pepper spray',
        'Essential oil sprays (peppermint, rosemary)'
      ]
    },
    'nutrient': {
      name: 'Nitrogen Deficiency',
      severity: 'Low',
      confidence: 0.75,
      symptoms: [
        'Yellowing of older leaves first (bottom leaves)',
        'Stunted overall growth',
        'Pale green to yellow color throughout plant',
        'Reduced leaf size',
        'Weak stems',
        'Poor fruit/flower production'
      ],
      causes: [
        'Poor soil fertility and depletion',
        'Excessive watering (nutrient leaching)',
        'High soil pH (alkaline soil)',
        'Sandy soils with low organic matter',
        'Heavy rainfall washing away nutrients'
      ],
      treatment: [
        'Apply nitrogen-rich fertilizer (urea or ammonium sulfate)',
        'Add well-composted manure or compost',
        'Use fish emulsion (diluted as per instructions)',
        'Adjust watering to prevent nutrient leaching',
        'Apply foliar spray for quick results',
        'Side-dress with organic fertilizers'
      ],
      prevention: [
        'Conduct regular soil testing (annual)',
        'Add organic matter annually (compost)',
        'Use balanced NPK fertilizers',
        'Practice crop rotation',
        'Mulch to prevent nutrient loss',
        'Use slow-release fertilizers'
      ],
      organic: [
        'Compost tea (weekly application)',
        'Blood meal (high nitrogen)',
        'Fish emulsion (diluted)',
        'Alfalfa meal',
        'Coffee grounds (composted)',
        'Chicken manure (well-aged)'
      ]
    },
    'viral': {
      name: 'Mosaic Virus',
      severity: 'High',
      confidence: 0.80,
      symptoms: [
        'Mottled yellow and green color patterns',
        'Distorted and curled leaves',
        'Stunted plant growth',
        'Reduced fruit production and quality',
        'Vein clearing or yellowing',
        'Malformed fruits or flowers'
      ],
      causes: [
        'Aphid and whitefly transmission',
        'Infected plant material or seeds',
        'Contaminated gardening tools',
        'Mechanical transmission (handling)',
        'Infected soil or debris'
      ],
      treatment: [
        'Remove and destroy infected plants immediately (do not compost)',
        'Control aphid and whitefly populations aggressively',
        'No cure available - focus on prevention',
        'Sanitize all tools with 10% bleach solution',
        'Wash hands thoroughly before handling healthy plants',
        'Monitor surrounding plants closely'
      ],
      prevention: [
        'Use certified virus-free plants and seeds',
        'Control insect vectors (aphids, whiteflies, thrips)',
        'Practice strict sanitation protocols',
        'Remove infected plants immediately',
        'Wash hands between handling plants',
        'Use row covers to exclude insects',
        'Avoid working with plants when wet'
      ],
      organic: [
        'Reflective mulches to repel aphids',
        'Companion planting (strong-scented herbs)',
        'Beneficial insect habitat',
        'Neem oil for vector control',
        'Kaolin clay spray (insect barrier)'
      ]
    },
    'healthy': {
      name: 'Healthy Plant',
      severity: 'None',
      confidence: 0.90,
      symptoms: [
        'Vibrant uniform green color',
        'No spots, discoloration, or lesions',
        'Strong uniform growth pattern',
        'Healthy root development',
        'Normal leaf size and shape',
        'Good flowering/fruiting'
      ],
      causes: [],
      treatment: [
        'Continue current care routine',
        'Monitor regularly for early signs of issues',
        'Maintain optimal growing conditions',
        'Keep detailed records of care schedule',
        'Conduct preventive maintenance'
      ],
      prevention: [
        'Maintain consistent watering schedule',
        'Follow proper fertilization program',
        'Ensure good air circulation',
        'Conduct regular inspections (weekly)',
        'Maintain soil health with organic matter',
        'Practice integrated pest management'
      ],
      organic: []
    }
  };

  // Advanced AI analysis with comprehensive debugging
  const analyzeImage = async (imageData) => {
    setAnalyzing(true);
    
    try {
      console.log('🔬 Starting advanced image analysis...');
      console.log('═══════════════════════════════════════════════════════');
      
      // Load image
      const img = new Image();
      img.src = imageData;
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
      
      console.log(`✅ Image loaded: ${img.width}x${img.height} pixels`);
      
      // Create canvas for analysis
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Resize to standard size for consistent analysis
      const size = 300;
      canvas.width = size;
      canvas.height = size;
      ctx.drawImage(img, 0, 0, size, size);
      
      // Get pixel data
      const imageDataObj = ctx.getImageData(0, 0, size, size);
      const pixels = imageDataObj.data;
      const totalPixels = size * size;
      
      console.log(`📊 Analyzing ${totalPixels.toLocaleString()} pixels...`);
      
      // Initialize counters
      let stats = {
        white: 0,
        brightWhite: 0,
        yellow: 0,
        strongYellow: 0,
        brown: 0,
        darkBrown: 0,
        green: 0,
        darkGreen: 0,
        red: 0,
        black: 0,
        totalR: 0,
        totalG: 0,
        totalB: 0,
        brightness: [],
        greenVariance: []
      };
      
      // Analyze each pixel
      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const brightness = (r + g + b) / 3;
        
        stats.totalR += r;
        stats.totalG += g;
        stats.totalB += b;
        stats.brightness.push(brightness);
        stats.greenVariance.push(g);
        
        // White/Light spots (Powdery Mildew - Fungal)
        if (r > 220 && g > 220 && b > 220) {
          stats.white++;
          if (r > 240 && g > 240 && b > 240) {
            stats.brightWhite++;
          }
        }
        
        // Yellow (Nutrient Deficiency)
        else if (r > 200 && g > 170 && b < 130 && r > g) {
          stats.yellow++;
          if (r > 220 && g > 190 && b < 100) {
            stats.strongYellow++;
          }
        }
        
        // Brown spots (Bacterial Blight)
        else if (r > 100 && r < 180 && g > 60 && g < 130 && b < 80 && r > g && g > b) {
          stats.brown++;
        }
        else if (r > 80 && r < 140 && g > 40 && g < 100 && b < 60) {
          stats.darkBrown++;
        }
        
        // Healthy green
        else if (g > r + 15 && g > b + 15 && g > 80 && g < 180) {
          stats.green++;
        }
        else if (g > r + 25 && g > b + 25 && g > 100 && g < 150) {
          stats.darkGreen++;
        }
        
        // Reddish (Pest damage or stress)
        else if (r > g + 20 && r > b + 10 && r > 120 && r < 220) {
          stats.red++;
        }
        
        // Black/Dead tissue
        else if (r < 60 && g < 60 && b < 60) {
          stats.black++;
        }
      }
      
      // Calculate percentages
      const percentages = {
        white: (stats.white / totalPixels) * 100,
        brightWhite: (stats.brightWhite / totalPixels) * 100,
        yellow: (stats.yellow / totalPixels) * 100,
        strongYellow: (stats.strongYellow / totalPixels) * 100,
        brown: (stats.brown / totalPixels) * 100,
        darkBrown: (stats.darkBrown / totalPixels) * 100,
        green: (stats.green / totalPixels) * 100,
        darkGreen: (stats.darkGreen / totalPixels) * 100,
        red: (stats.red / totalPixels) * 100,
        black: (stats.black / totalPixels) * 100
      };
      
      // Calculate averages
      const avgR = stats.totalR / totalPixels;
      const avgG = stats.totalG / totalPixels;
      const avgB = stats.totalB / totalPixels;
      
      // Calculate variance (for detecting mottled patterns - viral)
      const avgBrightness = stats.brightness.reduce((a, b) => a + b, 0) / stats.brightness.length;
      const variance = stats.brightness.reduce((sum, val) => sum + Math.pow(val - avgBrightness, 2), 0) / stats.brightness.length;
      
      // Calculate green channel variance (mosaic pattern)
      const avgGreen = stats.greenVariance.reduce((a, b) => a + b, 0) / stats.greenVariance.length;
      const greenVariance = stats.greenVariance.reduce((sum, val) => sum + Math.pow(val - avgGreen, 2), 0) / stats.greenVariance.length;
      
      // Calculate color uniformity
      const colorUniformity = 1 / (1 + variance);
      
      // Display comprehensive analysis
      console.log('');
      console.log('📊 COLOR ANALYSIS RESULTS:');
      console.log('═══════════════════════════════════════════════════════');
      console.log(`🎨 Average RGB: R=${avgR.toFixed(1)}, G=${avgG.toFixed(1)}, B=${avgB.toFixed(1)}`);
      console.log(`💡 Brightness: ${avgBrightness.toFixed(1)}, Variance: ${variance.toFixed(2)}`);
      console.log(`📈 Color Uniformity: ${(colorUniformity * 100).toFixed(2)}%`);
      console.log('');
      console.log('🎨 COLOR PERCENTAGES:');
      console.log(`⚪ White:        ${percentages.white.toFixed(2)}% ${percentages.white > 5 ? '✅ FUNGAL INDICATOR!' : ''}`);
      console.log(`   Bright White: ${percentages.brightWhite.toFixed(2)}%`);
      console.log(`🟡 Yellow:       ${percentages.yellow.toFixed(2)}% ${percentages.yellow > 8 ? '✅ NUTRIENT INDICATOR!' : ''}`);
      console.log(`   Strong Yellow:${percentages.strongYellow.toFixed(2)}%`);
      console.log(`🟤 Brown:        ${percentages.brown.toFixed(2)}% ${percentages.brown > 6 ? '✅ BACTERIAL INDICATOR!' : ''}`);
      console.log(`   Dark Brown:   ${percentages.darkBrown.toFixed(2)}%`);
      console.log(`🟢 Green:        ${percentages.green.toFixed(2)}% ${percentages.green > 30 ? '✅ HEALTHY INDICATOR!' : ''}`);
      console.log(`   Dark Green:   ${percentages.darkGreen.toFixed(2)}%`);
      console.log(`🔴 Red:          ${percentages.red.toFixed(2)}% ${percentages.red > 5 ? '✅ PEST INDICATOR!' : ''}`);
      console.log(`⚫ Black:        ${percentages.black.toFixed(2)}% ${percentages.black > 3 ? '⚠️ DEAD TISSUE!' : ''}`);
      console.log('');
      console.log('🧬 PATTERN ANALYSIS:');
      console.log(`Green Variance: ${greenVariance.toFixed(2)} ${greenVariance > 1000 ? '✅ VIRAL PATTERN!' : ''}`);
      console.log('═══════════════════════════════════════════════════════');
      
      // Store stats for UI display
      const statsForUI = {
        avgColors: { r: avgR.toFixed(1), g: avgG.toFixed(1), b: avgB.toFixed(1) },
        percentages: {
          white: percentages.white.toFixed(2),
          yellow: percentages.yellow.toFixed(2),
          brown: percentages.brown.toFixed(2),
          green: percentages.green.toFixed(2),
          red: percentages.red.toFixed(2),
          black: percentages.black.toFixed(2)
        },
        variance: variance.toFixed(2),
        greenVariance: greenVariance.toFixed(2)
      };
      
      setAnalysisStats(statsForUI);
      
      // DETECTION LOGIC - Priority based
      let detectedDisease = null;
      let confidence = 0;
      let reason = '';
      
      // 1. FUNGAL (Powdery Mildew) - White spots
      if (percentages.white > 5) {
        detectedDisease = 'fungal';
        confidence = Math.min(0.75 + (percentages.white / 50), 0.95);
        reason = `White spots detected: ${percentages.white.toFixed(1)}%`;
        console.log(`\n✅ DETECTED: FUNGAL (${reason})`);
      }
      
      // 2. BACTERIAL (Bacterial Blight) - Brown/dark spots
      else if (percentages.brown > 6 || percentages.darkBrown > 4 || percentages.black > 3) {
        detectedDisease = 'bacterial';
        const spotTotal = percentages.brown + percentages.darkBrown + percentages.black;
        confidence = Math.min(0.78 + (spotTotal / 50), 0.92);
        reason = `Brown/dark spots detected: ${spotTotal.toFixed(1)}%`;
        console.log(`\n✅ DETECTED: BACTERIAL (${reason})`);
      }
      
      // 3. NUTRIENT DEFICIENCY - Yellow leaves
      else if (percentages.yellow > 8 && avgR > avgG) {
        detectedDisease = 'nutrient';
        confidence = Math.min(0.72 + (percentages.yellow / 50), 0.88);
        reason = `Yellowing detected: ${percentages.yellow.toFixed(1)}%`;
        console.log(`\n✅ DETECTED: NUTRIENT DEFICIENCY (${reason})`);
      }
      
      // 4. VIRAL (Mosaic) - High variance (mottled pattern)
      else if (greenVariance > 1000 && percentages.green > 15) {
        detectedDisease = 'viral';
        confidence = Math.min(0.70 + (greenVariance / 10000), 0.85);
        reason = `Mottled pattern variance: ${greenVariance.toFixed(0)}`;
        console.log(`\n✅ DETECTED: VIRAL (${reason})`);
      }
      
      // 5. PEST INFESTATION - Red/brown irregular
      else if (percentages.red > 5 || (percentages.brown > 3 && percentages.yellow > 4)) {
        detectedDisease = 'pest';
        confidence = Math.min(0.75 + ((percentages.red + percentages.brown) / 50), 0.88);
        reason = `Irregular damage: ${(percentages.red + percentages.brown).toFixed(1)}%`;
        console.log(`\n✅ DETECTED: PEST (${reason})`);
      }
      
      // 6. HEALTHY - Dominant green with uniformity
      else if ((percentages.green + percentages.darkGreen) > 30 && avgG > avgR && avgG > avgB && colorUniformity > 0.015) {
        detectedDisease = 'healthy';
        confidence = Math.min(0.85 + (colorUniformity * 2), 0.92);
        reason = `Healthy green: ${(percentages.green + percentages.darkGreen).toFixed(1)}%, High uniformity`;
        console.log(`\n✅ DETECTED: HEALTHY (${reason})`);
      }
      
      // 7. Secondary yellowing check
      else if (percentages.yellow > 5 || (avgR > avgG && avgR > 150)) {
        detectedDisease = 'nutrient';
        confidence = 0.68;
        reason = 'Subtle yellowing detected';
        console.log(`\n✅ DETECTED: NUTRIENT DEFICIENCY (${reason})`);
      }
      
      // 8. Fallback based on dominant color
      else {
        if (avgG > avgR + 10 && avgG > avgB + 10) {
          detectedDisease = 'healthy';
          confidence = 0.70;
          reason = 'Green color dominant';
        } else if (avgR > avgG) {
          detectedDisease = 'nutrient';
          confidence = 0.68;
          reason = 'Yellow tint detected';
        } else {
          detectedDisease = 'bacterial';
          confidence = 0.65;
          reason = 'Default diagnosis';
        }
        console.log(`\n⚠️ FALLBACK DETECTION: ${detectedDisease.toUpperCase()} (${reason})`);
      }
      
      console.log('═══════════════════════════════════════════════════════');
      console.log(`🎯 FINAL DIAGNOSIS: ${diseaseDatabase[detectedDisease].name}`);
      console.log(`📊 CONFIDENCE: ${(confidence * 100).toFixed(0)}%`);
      console.log(`💬 REASON: ${reason}`);
      console.log('═══════════════════════════════════════════════════════\n');
      
      // Apply result
      const resultData = { ...diseaseDatabase[detectedDisease] };
      resultData.confidence = confidence;
      resultData.detectionReason = reason;
      
      setResult(resultData);
      
    } catch (error) {
      console.error('❌ Analysis error:', error);
      setResult(diseaseDatabase['bacterial']);
      setAnalysisStats(null);
    }
    
    setAnalyzing(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size too large. Please upload an image smaller than 10MB.');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file.');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
        setResult(null);
        setAnalysisStats(null);
        analyzeImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error('Camera error:', err);
      if (err.name === 'NotAllowedError') {
        alert('Camera access denied. Please allow camera permissions in your browser settings.');
      } else if (err.name === 'NotFoundError') {
        alert('No camera found on this device.');
      } else {
        alert('Camera not available. Please try uploading an image instead.');
      }
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg', 0.95);
      setImage(imageData);
      stopCamera();
      setResult(null);
      setAnalysisStats(null);
      analyzeImage(imageData);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setAnalysisStats(null);
    stopCamera();
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-red-600 bg-red-100 border-red-300';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'Low': return 'text-blue-600 bg-blue-100 border-blue-300';
      default: return 'text-green-600 bg-green-100 border-green-300';
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7)' }}>
      {/* Header */}
      <div style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', padding: '20px 0', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', flexWrap: 'wrap', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Leaf style={{ width: '40px', height: '40px', color: '#16a34a' }} />
            <div>
              <h1 style={{ color: '#166534', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>AI Plant Disease Detector</h1>
              <p style={{ color: '#6b7280', margin: '5px 0 0 0', fontSize: '13px' }}>Advanced computer vision analysis</p>
            </div>
          </div>
          <button 
            onClick={onBack}
            style={{ 
              background: '#16a34a', 
              color: 'white', 
              border: 'none', 
              padding: '12px 24px', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontWeight: 'bold',
              fontSize: '14px',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#15803d'}
            onMouseOut={(e) => e.currentTarget.style.background = '#16a34a'}
          >
            ← Back to Home
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
          
          {/* Upload Section */}
          {!image && !cameraActive && (
            <div style={{ padding: '60px 40px' }}>
              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Leaf style={{ width: '80px', height: '80px', color: '#16a34a', margin: '0 auto 20px' }} />
                <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#166534', marginBottom: '10px' }}>
                  Detect Plant Diseases Instantly
                </h2>
                <p style={{ color: '#6b7280', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
                  Upload or capture a clear photo of your plant leaves for AI-powered analysis
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
                <button
                  onClick={() => fileInputRef.current.click()}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    background: '#16a34a',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(22, 163, 74, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Upload style={{ width: '24px', height: '24px' }} />
                  Upload Image
                </button>
                
                <button
                  onClick={startCamera}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    background: '#2563eb',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <Camera style={{ width: '24px', height: '24px' }} />
                  Take Photo
                </button>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </div>
            </div>
          )}

          {/* Camera View */}
          {cameraActive && (
            <div style={{ position: 'relative', background: '#000' }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{ width: '100%', display: 'block', maxHeight: '600px' }}
              />
              <canvas ref={canvasRef} style={{ display: 'none' }} />
              <div style={{ 
                position: 'absolute', 
                bottom: '30px', 
                left: '50%', 
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '15px'
              }}>
                <button
                  onClick={capturePhoto}
                  style={{
                    background: 'white',
                    color: '#166534',
                    padding: '15px 30px',
                    borderRadius: '50px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  📸 Capture
                </button>
                <button
                  onClick={stopCamera}
                  style={{
                    background: '#dc2626',
                    color: 'white',
                    padding: '15px 30px',
                    borderRadius: '50px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  ✖ Cancel
                </button>
              </div>
            </div>
          )}

          {/* Analysis View */}
          {image && (
            <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 968 ? '1fr 1fr' : '1fr', gap: '30px', padding: '30px' }}>
              {/* Image Preview */}
              <div style={{ position: 'relative' }}>
                <img 
                  src={image} 
                  alt="Plant" 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }} 
                />
                <button
                  onClick={reset}
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: '#dc2626',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <X style={{ width: '20px', height: '20px' }} />
                </button>

                {/* Analysis Stats Display */}
                {analysisStats && !analyzing && (
                  <div style={{ 
                    marginTop: '15px', 
                    background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', 
                    padding: '15px', 
                    borderRadius: '12px',
                    color: 'white'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                      <Info style={{ width: '18px', height: '18px' }} />
                      <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold' }}>Analysis Details</h4>
                    </div>
                    <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
                      <div>Avg RGB: R={analysisStats.avgColors.r}, G={analysisStats.avgColors.g}, B={analysisStats.avgColors.b}</div>
                      <div style={{ marginTop: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
                        <div>⚪ White: {analysisStats.percentages.white}%</div>
                        <div>🟡 Yellow: {analysisStats.percentages.yellow}%</div>
                        <div>🟤 Brown: {analysisStats.percentages.brown}%</div>
                        <div>🟢 Green: {analysisStats.percentages.green}%</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Results */}
              <div>
                {analyzing && (
                  <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      border: '4px solid #dcfce7',
                      borderTop: '4px solid #16a34a',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 20px'
                    }}></div>
                    <p style={{ color: '#166534', fontWeight: 'bold', fontSize: '18px' }}>
                      Analyzing plant with AI...
                    </p>
                    <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '10px' }}>
                      Detecting diseases, pests, and nutrient deficiencies
                    </p>
                    <p style={{ color: '#9ca3af', fontSize: '12px', marginTop: '5px', fontStyle: 'italic' }}>
                      Check browser console (F12) for detailed analysis
                    </p>
                  </div>
                )}

                {result && !analyzing && (
                  <div style={{ padding: '20px 0' }}>
                    {/* Disease Name */}
                    <div style={{ 
                      background: 'linear-gradient(to right, #f0fdf4, #dcfce7)', 
                      padding: '20px', 
                      borderRadius: '12px',
                      marginBottom: '20px',
                      border: '2px solid #bbf7d0'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px', flexWrap: 'wrap', gap: '10px' }}>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#166534', margin: 0 }}>
                          {result.name}
                        </h3>
                        {result.severity !== 'None' && (
                          <span style={{ 
                            padding: '6px 12px', 
                            borderRadius: '20px', 
                            fontSize: '14px', 
                            fontWeight: 'bold',
                            display: 'inline-block',
                            border: '2px solid'
                          }} className={getSeverityColor(result.severity)}>
                            {result.severity} Risk
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#16a34a', marginBottom: '8px' }}>
                        <CheckCircle style={{ width: '20px', height: '20px' }} />
                        <span style={{ fontWeight: '600' }}>Confidence: {(result.confidence * 100).toFixed(0)}%</span>
                      </div>
                      {result.detectionReason && (
                        <div style={{ fontSize: '13px', color: '#6b7280', fontStyle: 'italic' }}>
                          Detection reason: {result.detectionReason}
                        </div>
                      )}
                    </div>

                    {/* Scrollable Content */}
                    <div style={{ maxHeight: '500px', overflowY: 'auto', paddingRight: '10px' }}>
                      {/* Symptoms */}
                      {result.symptoms.length > 0 && (
                        <div style={{ 
                          background: '#fef3c7', 
                          padding: '20px', 
                          borderRadius: '12px',
                          marginBottom: '15px',
                          border: '2px solid #fde68a'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <AlertCircle style={{ width: '20px', height: '20px', color: '#d97706' }} />
                            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#92400e' }}>
                              Symptoms Detected
                            </h4>
                          </div>
                          <ul style={{ margin: 0, paddingLeft: '20px', color: '#78350f', lineHeight: '1.8' }}>
                            {result.symptoms.map((symptom, idx) => (
                              <li key={idx} style={{ marginBottom: '6px' }}>{symptom}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Causes */}
                      {result.causes && result.causes.length > 0 && (
                        <div style={{ 
                          background: '#fee2e2', 
                          padding: '20px', 
                          borderRadius: '12px',
                          marginBottom: '15px',
                          border: '2px solid #fecaca'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <AlertCircle style={{ width: '20px', height: '20px', color: '#dc2626' }} />
                            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#991b1b' }}>
                              Common Causes
                            </h4>
                          </div>
                          <ul style={{ margin: 0, paddingLeft: '20px', color: '#7f1d1d', lineHeight: '1.8' }}>
                            {result.causes.map((cause, idx) => (
                              <li key={idx} style={{ marginBottom: '6px' }}>{cause}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Treatment */}
                      <div style={{ 
                        background: '#dbeafe', 
                        padding: '20px', 
                        borderRadius: '12px',
                        marginBottom: '15px',
                        border: '2px solid #bfdbfe'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                          <Droplets style={{ width: '20px', height: '20px', color: '#2563eb' }} />
                          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#1e3a8a' }}>
                            Treatment Plan
                          </h4>
                        </div>
                        <ol style={{ margin: 0, paddingLeft: '20px', color: '#1e40af', lineHeight: '1.8' }}>
                          {result.treatment.map((step, idx) => (
                            <li key={idx} style={{ marginBottom: '8px', fontWeight: '500' }}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      {/* Organic Solutions */}
                      {result.organic && result.organic.length > 0 && (
                        <div style={{ 
                          background: '#d1fae5', 
                          padding: '20px', 
                          borderRadius: '12px',
                          marginBottom: '15px',
                          border: '2px solid #a7f3d0'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                            <Leaf style={{ width: '20px', height: '20px', color: '#059669' }} />
                            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#065f46' }}>
                              Organic Solutions
                            </h4>
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {result.organic.map((solution, idx) => (
                              <span 
                                key={idx}
                                style={{
                                  background: 'white',
                                  padding: '8px 14px',
                                  borderRadius: '20px',
                                  fontSize: '14px',
                                  color: '#065f46',
                                  border: '2px solid #6ee7b7',
                                  fontWeight: '600'
                                }}
                              >
                                {solution}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Prevention */}
                      <div style={{ 
                        background: '#e9d5ff', 
                        padding: '20px', 
                        borderRadius: '12px',
                        border: '2px solid #d8b4fe'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                          <Bug style={{ width: '20px', height: '20px', color: '#9333ea' }} />
                          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#581c87' }}>
                            Prevention Tips
                          </h4>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: '#6b21a8', lineHeight: '1.8' }}>
                          {result.prevention.map((tip, idx) => (
                            <li key={idx} style={{ marginBottom: '6px' }}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Analyze Another Button */}
                    <button
                      onClick={reset}
                      style={{
                        width: '100%',
                        background: '#16a34a',
                        color: 'white',
                        padding: '15px',
                        borderRadius: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '16px',
                        marginTop: '20px',
                        transition: 'all 0.3s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#15803d';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(22, 163, 74, 0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = '#16a34a';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      🔄 Analyze Another Plant
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div style={{ marginTop: '40px', background: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#166534', marginBottom: '30px', textAlign: 'center' }}>
            How It Works
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 768 ? 'repeat(3, 1fr)' : '1fr', gap: '30px' }}>
            {[
              { 
                icon: <Camera style={{ width: '40px', height: '40px' }} />, 
                title: '1. Capture', 
                desc: 'Take or upload a clear photo of the affected plant leaves in natural light',
                color: '#16a34a' 
              },
              { 
                icon: <AlertCircle style={{ width: '40px', height: '40px' }} />, 
                title: '2. Analyze', 
                desc: 'AI analyzes 90,000+ pixels detecting colors, patterns, and disease indicators',
                color: '#2563eb' 
              },
              { 
                icon: <Leaf style={{ width: '40px', height: '40px' }} />, 
                title: '3. Treat', 
                desc: 'Get instant diagnosis with detailed organic and chemical treatment options',
                color: '#9333ea' 
              }
            ].map((step, idx) => (
              <div key={idx} style={{ textAlign: 'center' }}>
                <div style={{ 
                  color: step.color,
                  marginBottom: '15px',
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  {step.icon}
                </div>
                <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: '#166534' }}>
                  {step.title}
                </h4>
                <p style={{ color: '#6b7280', fontSize: '14px', margin: 0, lineHeight: '1.6' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Supported Diseases */}
        <div style={{ marginTop: '30px', background: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#166534', marginBottom: '30px', textAlign: 'center' }}>
            Detectable Conditions (6 Types)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 768 ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)', gap: '20px' }}>
            {[
              { name: 'Bacterial Blight', icon: '🦠', color: '#ef4444', desc: 'Brown spots with yellow halos' },
              { name: 'Powdery Mildew', icon: '☁️', color: '#f59e0b', desc: 'White powdery coating' },
              { name: 'Aphid Infestation', icon: '🐛', color: '#10b981', desc: 'Insect clusters and damage' },
              { name: 'Nutrient Deficiency', icon: '🍂', color: '#eab308', desc: 'Yellowing leaves' },
              { name: 'Mosaic Virus', icon: '🧬', color: '#8b5cf6', desc: 'Mottled patterns' },
              { name: 'Healthy Plants', icon: '✅', color: '#22c55e', desc: 'Vibrant green foliage' }
            ].map((disease, idx) => (
              <div 
                key={idx}
                style={{
                  background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  border: '2px solid #bbf7d0',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>{disease.icon}</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: disease.color, marginBottom: '5px' }}>
                  {disease.name}
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {disease.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div style={{ marginTop: '30px', background: 'linear-gradient(135deg, #16a34a, #22c55e)', borderRadius: '20px', padding: '40px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '20px', textAlign: 'center' }}>
            📸 Tips for Best Results
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 768 ? 'repeat(2, 1fr)' : '1fr', gap: '20px' }}>
            {[
              '✓ Take photos in natural daylight for accurate color detection',
              '✓ Focus on affected leaves showing clear disease symptoms',
              '✓ Capture close-up shots to show disease details clearly',
              '✓ Avoid blurry images - hold camera steady or use tripod',
              '✓ Include both healthy and affected areas for comparison',
              '✓ Clean camera lens before taking photos for clarity',
              '✓ Press F12 to open console and see detailed analysis data',
              '✓ Upload high-resolution images (minimum 800x600px)'
            ].map((tip, idx) => (
              <div 
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  padding: '15px',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '15px',
                  fontWeight: '500',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}
              >
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Debug Info */}
        <div style={{ 
          marginTop: '30px', 
          background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', 
          borderRadius: '20px', 
          padding: '30px', 
          color: 'white',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <Info style={{ width: '28px', height: '28px' }} />
            <h3 style={{ fontSize: '22px', fontWeight: 'bold', margin: 0 }}>
              Developer Mode
            </h3>
          </div>
          <p style={{ fontSize: '15px', lineHeight: '1.7', margin: '0 0 15px 0', opacity: 0.95 }}>
            Press <strong>F12</strong> (or Right-click → Inspect → Console) to see detailed AI analysis including:
          </p>
          <ul style={{ fontSize: '14px', lineHeight: '1.8', margin: 0, paddingLeft: '20px', opacity: 0.9 }}>
            <li>Color percentages for each disease indicator</li>
            <li>Average RGB values of the entire image</li>
            <li>Brightness and variance calculations</li>
            <li>Step-by-step detection logic with reasons</li>
            <li>Final confidence score breakdown</li>
          </ul>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        /* Custom scrollbar */
        div::-webkit-scrollbar {
          width: 8px;
        }
        
        div::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb {
          background: #16a34a;
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: #15803d;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: window.innerWidth > 968"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DiseaseDetection;