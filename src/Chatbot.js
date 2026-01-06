import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! 👋 I\'m your AI Farming Assistant. Ask me anything about crops, diseases, fertilizers, or farming techniques!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Knowledge Base - Farming Q&A Database
  const knowledgeBase = {
    // Crops
    'rice': {
      keywords: ['rice', 'paddy', 'dhan'],
      responses: [
        'Rice cultivation requires flooded fields with 2-3 inches of standing water. Best season is Kharif (June-October). Expected yield is 40-50 quintals per acre.',
        'For rice farming: Use 21-day old seedlings, maintain 20×15cm spacing, apply fertilizers in 3 splits (Basal, 21 days, 45 days), and harvest when 80% grains turn golden.'
      ]
    },
    'wheat': {
      keywords: ['wheat', 'gehu', 'gehun'],
      responses: [
        'Wheat is a Rabi crop (November-April). Sow in well-prepared fine seedbed with line sowing at 20cm spacing. Needs 5-6 irrigations at critical stages.',
        'Wheat fertilizer schedule: Basal - DAP 65kg + MOP 17kg, Top-1 (21 days) - Urea 43kg, Top-2 (45 days) - Urea 43kg per acre.'
      ]
    },
    'maize': {
      keywords: ['maize', 'corn', 'makka', 'bhutta'],
      responses: [
        'Maize grows in both Kharif and Rabi seasons. Make ridges 60cm apart, plant seeds 5-7cm deep. Irrigate at knee-high stage, flowering, and grain filling.',
        'Maize yield: 30-35 quintals per acre. Market price: ₹2,100/quintal. Cultivation cost: ₹28,000, Net profit: ₹45,500 per acre.'
      ]
    },

    // Diseases
    'bacterial': {
      keywords: ['bacterial', 'blight', 'brown spot', 'lesion'],
      responses: [
        'Bacterial blight shows water-soaked lesions with yellow halos. Treatment: Remove infected parts, apply copper-based bactericide, improve air circulation, avoid overhead watering.',
        'Prevent bacterial diseases: Use disease-free seeds, sanitize tools with bleach, practice 3-year crop rotation, water at soil level only.'
      ]
    },
    'fungal': {
      keywords: ['fungal', 'fungus', 'mildew', 'mold', 'white powder'],
      responses: [
        'Powdery mildew appears as white powdery coating on leaves. Treatment: Apply sulfur spray, remove infected leaves, increase plant spacing, apply fungicide every 7-14 days.',
        'Organic fungal control: Milk spray (1:9 ratio), baking soda solution (1 tsp per quart water), neem oil, potassium bicarbonate spray.'
      ]
    },
    'pest': {
      keywords: ['pest', 'insect', 'aphid', 'bug', 'worm', 'caterpillar'],
      responses: [
        'Common pests include aphids, whiteflies, and caterpillars. Control: Use insecticidal soap, neem oil spray, introduce ladybugs, use yellow sticky traps.',
        'Organic pest control: Neem oil (weekly), garlic-pepper spray, diatomaceous earth, companion planting with marigolds, attract beneficial insects.'
      ]
    },
    'nutrient': {
      keywords: ['yellow', 'yellowing', 'deficiency', 'nitrogen', 'fertilizer'],
      responses: [
        'Yellowing of older leaves indicates nitrogen deficiency. Treatment: Apply urea or ammonium sulfate, add compost, use fish emulsion, adjust watering to prevent leaching.',
        'Organic nitrogen sources: Compost tea, blood meal (high nitrogen), fish emulsion, alfalfa meal, well-aged chicken manure, coffee grounds (composted).'
      ]
    },

    // Fertilizers
    'fertilizer': {
      keywords: ['fertilizer', 'npk', 'urea', 'dap', 'mop', 'manure'],
      responses: [
        'NPK stands for Nitrogen (N), Phosphorus (P), and Potassium (K). Essential for plant growth: N for leaves, P for roots/flowers, K for fruits/disease resistance.',
        'Common fertilizers: Urea (46% N), DAP (18% N, 46% P), MOP (60% K). Apply based on soil test results. Organic options: compost, cow dung, vermicompost.'
      ]
    },

    // Irrigation
    'irrigation': {
      keywords: ['irrigation', 'water', 'watering', 'drip'],
      responses: [
        'Irrigation methods: Flood (for rice), Drip (saves 40-50% water, best for vegetables/fruits), Sprinkler (for large fields). Water early morning or evening.',
        'Drip irrigation benefits: 30-50% water savings, reduces weed growth, prevents fungal diseases, delivers nutrients directly to roots, increases yield by 20-30%.'
      ]
    },

    // Soil
    'soil': {
      keywords: ['soil', 'ph', 'testing', 'sandy', 'clay', 'loam'],
      responses: [
        'Ideal soil pH: 6.0-7.5 for most crops. Get soil tested annually. Sandy soil drains fast (add organic matter), clay soil retains water (add sand/compost), loam is ideal.',
        'Improve soil health: Add compost annually, practice crop rotation, use green manure (legumes), mulch to retain moisture, avoid over-tilling.'
      ]
    },

    // Organic farming
    'organic': {
      keywords: ['organic', 'natural', 'chemical-free', 'bio'],
      responses: [
        'Organic farming uses natural inputs: Compost, cow dung, neem oil, bio-pesticides. Benefits: Safe produce, improves soil health, higher market price, sustainable.',
        'Organic pest control: Neem oil, garlic spray, cow urine, panchagavya, jeevamrut. Organic fertilizers: Vermicompost, FYM, green manure, biofertilizers.'
      ]
    },

    // Market prices
    'price': {
      keywords: ['price', 'rate', 'market', 'msp', 'selling'],
      responses: [
        'Check daily market prices at: Agmarknet.gov.in, eNAM portal, local APMC mandi. MSP (Minimum Support Price) announced by government for major crops.',
        'Best selling channels: Government procurement (MSP), APMC mandis, direct to processors/exporters, FPO (Farmer Producer Organizations), online platforms.'
      ]
    },

    // Season
    'season': {
      keywords: ['season', 'kharif', 'rabi', 'zaid', 'when to sow'],
      responses: [
        'Kharif (June-Oct): Rice, Maize, Cotton, Soybean, Groundnut. Rabi (Nov-Apr): Wheat, Chickpea, Mustard, Barley. Zaid (Mar-Jun): Watermelon, Cucumber, Muskmelon.',
        'Choose crops based on: Rainfall pattern, temperature, soil type, market demand, irrigation availability, local expertise.'
      ]
    },

    // Government schemes
    'scheme': {
      keywords: ['scheme', 'subsidy', 'loan', 'kisan', 'government', 'yojana'],
      responses: [
        'PM-KISAN: ₹6,000/year direct benefit. Kisan Credit Card: Low-interest farm loans. PM Fasal Bima: Crop insurance. Soil Health Card: Free soil testing.',
        'Get schemes info: Visit district agriculture office, call Kisan Call Centre (1800-180-1551), check pmkisan.gov.in, pradhanmantri kisan yojana websites.'
      ]
    },

    // Yield improvement
    'yield': {
      keywords: ['yield', 'increase', 'production', 'output', 'improve'],
      responses: [
        'Increase yield: Use quality seeds, apply fertilizers per soil test, ensure timely irrigation, control pests/diseases early, proper spacing, harvest at right time.',
        'High-yield practices: Drip irrigation, balanced fertilization, mulching, good drainage, crop rotation, resistant varieties, regular monitoring.'
      ]
    }
  };

  // Scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // AI Response Generator
  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check each knowledge category
    for (const [category, data] of Object.entries(knowledgeBase)) {
      const isMatch = data.keywords.some(keyword => 
        lowerMessage.includes(keyword)
      );
      
      if (isMatch) {
        // Return random response from matched category
        const responses = data.responses;
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // Greeting responses
    if (lowerMessage.match(/\b(hi|hello|hey|namaste|good morning|good evening)\b/)) {
      return 'Hello! 👋 How can I help you with farming today? Ask me about crops, diseases, fertilizers, or anything agriculture-related!';
    }
    
    // Thanks responses
    if (lowerMessage.match(/\b(thank|thanks|grateful)\b/)) {
      return 'You\'re welcome! 😊 Happy to help. Feel free to ask more questions anytime!';
    }
    
    // Help responses
    if (lowerMessage.match(/\b(help|what can you do|capabilities)\b/)) {
      return 'I can help you with:\n\n✓ Crop cultivation techniques\n✓ Disease identification and treatment\n✓ Fertilizer recommendations\n✓ Irrigation methods\n✓ Soil management\n✓ Market prices and selling\n✓ Government schemes\n✓ Organic farming\n\nJust ask your question!';
    }
    
    // Default response for unmatched queries
    return 'I\'m still learning about that topic! 🌱 Could you ask about:\n\n• Specific crops (rice, wheat, maize)\n• Plant diseases (bacterial, fungal, pests)\n• Fertilizers and nutrients\n• Irrigation and watering\n• Soil management\n• Market prices\n• Farming seasons\n\nOr try rephrasing your question!';
  };

  // Handle Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      type: 'user',
      text: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: generateResponse(input),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // 1-2 seconds delay
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #16a34a, #22c55e)',
            color: 'white',
            border: 'none',
            boxShadow: '0 4px 20px rgba(22, 163, 74, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            transition: 'all 0.3s',
            animation: 'pulse 2s infinite'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 30px rgba(22, 163, 74, 0.6)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(22, 163, 74, 0.4)';
          }}
        >
          <MessageCircle style={{ width: '28px', height: '28px' }} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: window.innerWidth < 768 ? '90vw' : '400px',
            height: window.innerWidth < 768 ? '80vh' : '600px',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 9999,
            overflow: 'hidden'
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #16a34a, #22c55e)',
              color: 'white',
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Bot style={{ width: '24px', height: '24px' }} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>
                  AI Farm Assistant
                </h3>
                <p style={{ margin: 0, fontSize: '12px', opacity: 0.9 }}>
                  Online • Always ready to help
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
            >
              <X style={{ width: '20px', height: '20px', color: 'white' }} />
            </button>
          </div>

          {/* Messages Area */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px',
              background: '#f9fafb',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  flexDirection: message.type === 'user' ? 'row-reverse' : 'row'
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: message.type === 'bot' 
                      ? 'linear-gradient(135deg, #16a34a, #22c55e)' 
                      : 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {message.type === 'bot' ? (
                    <Bot style={{ width: '18px', height: '18px', color: 'white' }} />
                  ) : (
                    <User style={{ width: '18px', height: '18px', color: 'white' }} />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: message.type === 'bot' 
                      ? '18px 18px 18px 4px' 
                      : '18px 18px 4px 18px',
                    background: message.type === 'bot' ? 'white' : '#16a34a',
                    color: message.type === 'bot' ? '#1f2937' : 'white',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word'
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #16a34a, #22c55e)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Bot style={{ width: '18px', height: '18px', color: 'white' }} />
                </div>
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '18px 18px 18px 4px',
                    background: 'white',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    gap: '5px'
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1', animation: 'bounce 1.4s infinite ease-in-out' }}></div>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1', animation: 'bounce 1.4s infinite ease-in-out 0.2s' }}></div>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1', animation: 'bounce 1.4s infinite ease-in-out 0.4s' }}></div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            style={{
              padding: '15px',
              background: 'white',
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              gap: '10px',
              alignItems: 'center'
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about crops, diseases, fertilizers..."
              style={{
                flex: 1,
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '25px',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#16a34a'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: input.trim() ? 'linear-gradient(135deg, #16a34a, #22c55e)' : '#e5e7eb',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: input.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                if (input.trim()) {
                  e.currentTarget.style.transform = 'scale(1.1)';
                }
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <Send style={{ width: '20px', height: '20px', color: input.trim() ? 'white' : '#9ca3af' }} />
            </button>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(22, 163, 74, 0.4);
          }
          50% {
            box-shadow: 0 4px 30px rgba(22, 163, 74, 0.7);
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default Chatbot;