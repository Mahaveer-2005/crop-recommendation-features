import React, { useState, useEffect } from 'react';

const FarmingCalendar = ({ onBack }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedCrop, setSelectedCrop] = useState('rice');
  const [completedTasks, setCompletedTasks] = useState({});
  const [view, setView] = useState('calendar'); // 'calendar' or 'today'

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Crop calendar database
  const cropCalendars = {
    rice: {
      name: 'Rice (Paddy)',
      emoji: '🌾',
      season: 'Kharif',
      tasks: [
        { day: 1, month: 5, activity: 'Land Preparation', type: 'preparation', desc: 'Deep plowing and leveling' },
        { day: 15, month: 5, activity: 'Nursery Sowing', type: 'sowing', desc: 'Sow seeds in nursery beds' },
        { day: 5, month: 6, activity: 'Main Field Prep', type: 'preparation', desc: 'Puddle the main field' },
        { day: 10, month: 6, activity: 'Transplanting', type: 'sowing', desc: 'Transplant 21-day seedlings' },
        { day: 15, month: 6, activity: 'First Irrigation', type: 'irrigation', desc: 'Maintain 2-3 inch water' },
        { day: 1, month: 7, activity: 'First Fertilizer', type: 'fertilizer', desc: 'Apply DAP 50kg + MOP 17kg' },
        { day: 10, month: 7, activity: 'Top Dressing 1', type: 'fertilizer', desc: 'Apply Urea 43kg (21 days after transplant)' },
        { day: 25, month: 7, activity: 'Weeding', type: 'maintenance', desc: 'Manual or chemical weeding' },
        { day: 5, month: 8, activity: 'Top Dressing 2', type: 'fertilizer', desc: 'Apply Urea 43kg (45 days)' },
        { day: 25, month: 8, activity: 'Top Dressing 3', type: 'fertilizer', desc: 'Apply Urea 22kg (65 days)' },
        { day: 15, month: 9, activity: 'Monitor Pests', type: 'maintenance', desc: 'Check for stem borer, BPH' },
        { day: 1, month: 10, activity: 'Drain Water', type: 'irrigation', desc: 'Stop irrigation 10 days before harvest' },
        { day: 15, month: 10, activity: 'Harvest', type: 'harvest', desc: 'Harvest when 80% grains golden' }
      ]
    },
    wheat: {
      name: 'Wheat',
      emoji: '🌾',
      season: 'Rabi',
      tasks: [
        { day: 1, month: 10, activity: 'Land Preparation', type: 'preparation', desc: 'Deep plowing and leveling' },
        { day: 15, month: 10, activity: 'Seed Treatment', type: 'preparation', desc: 'Treat seeds with fungicide' },
        { day: 20, month: 10, activity: 'Sowing', type: 'sowing', desc: 'Line sowing at 20cm spacing' },
        { day: 25, month: 10, activity: 'Basal Fertilizer', type: 'fertilizer', desc: 'Apply DAP 65kg + MOP 17kg' },
        { day: 10, month: 11, activity: 'CRI Irrigation', type: 'irrigation', desc: 'First irrigation at 21 days' },
        { day: 15, month: 11, activity: 'Top Dressing 1', type: 'fertilizer', desc: 'Apply Urea 43kg' },
        { day: 1, month: 12, activity: 'Tillering Irrigation', type: 'irrigation', desc: 'Second irrigation at 40 days' },
        { day: 5, month: 12, activity: 'Top Dressing 2', type: 'fertilizer', desc: 'Apply Urea 43kg' },
        { day: 20, month: 0, activity: 'Jointing Irrigation', type: 'irrigation', desc: 'Third irrigation at 60 days' },
        { day: 10, month: 1, activity: 'Flowering Irrigation', type: 'irrigation', desc: 'Fourth irrigation at 80 days' },
        { day: 25, month: 1, activity: 'Grain Filling Irrigation', type: 'irrigation', desc: 'Fifth irrigation' },
        { day: 15, month: 2, activity: 'Monitor Diseases', type: 'maintenance', desc: 'Check for rust, aphids' },
        { day: 1, month: 3, activity: 'Harvest', type: 'harvest', desc: 'Harvest at 20-25% grain moisture' }
      ]
    },
    tomato: {
      name: 'Tomato',
      emoji: '🍅',
      season: 'Rabi/Summer',
      tasks: [
        { day: 1, month: 9, activity: 'Nursery Preparation', type: 'preparation', desc: 'Prepare raised beds' },
        { day: 5, month: 9, activity: 'Seed Sowing', type: 'sowing', desc: 'Sow seeds in nursery' },
        { day: 10, month: 9, activity: 'Main Field Prep', type: 'preparation', desc: 'Apply FYM 10 tons/acre' },
        { day: 5, month: 10, activity: 'Transplanting', type: 'sowing', desc: 'Transplant 30-day seedlings at 60x45cm' },
        { day: 10, month: 10, activity: 'Staking', type: 'maintenance', desc: 'Provide bamboo support' },
        { day: 15, month: 10, activity: 'First Irrigation', type: 'irrigation', desc: 'Light irrigation after transplant' },
        { day: 25, month: 10, activity: 'First Fertilizer', type: 'fertilizer', desc: 'Apply Urea 20kg (20 days)' },
        { day: 10, month: 11, activity: 'Pruning', type: 'maintenance', desc: 'Remove side shoots' },
        { day: 15, month: 11, activity: 'Second Fertilizer', type: 'fertilizer', desc: 'Apply Urea 20kg + MOP 10kg' },
        { day: 5, month: 0, activity: 'Third Fertilizer', type: 'fertilizer', desc: 'Apply Urea 15kg' },
        { day: 15, month: 0, activity: 'Pest Control', type: 'maintenance', desc: 'Monitor whitefly, aphids' },
        { day: 1, month: 1, activity: 'First Harvest', type: 'harvest', desc: 'Pick ripe fruits' },
        { day: 15, month: 1, activity: 'Continuous Harvest', type: 'harvest', desc: 'Pick every 3-4 days' }
      ]
    },
    maize: {
      name: 'Maize',
      emoji: '🌽',
      season: 'Kharif',
      tasks: [
        { day: 1, month: 5, activity: 'Land Preparation', type: 'preparation', desc: 'Make ridges 60cm apart' },
        { day: 10, month: 5, activity: 'Sowing', type: 'sowing', desc: 'Dibble seeds 5-7cm deep' },
        { day: 15, month: 5, activity: 'Basal Fertilizer', type: 'fertilizer', desc: 'Apply DAP 50kg + MOP 12kg' },
        { day: 25, month: 5, activity: 'Thinning', type: 'maintenance', desc: 'Keep 1-2 plants per hill' },
        { day: 10, month: 6, activity: 'Knee-High Irrigation', type: 'irrigation', desc: 'First critical irrigation' },
        { day: 15, month: 6, activity: 'Top Dressing 1', type: 'fertilizer', desc: 'Apply Urea 65kg (30 days)' },
        { day: 5, month: 7, activity: 'Earthing Up', type: 'maintenance', desc: 'Earth up around plants' },
        { day: 10, month: 7, activity: 'Top Dressing 2', type: 'fertilizer', desc: 'Apply Urea 43kg (50 days)' },
        { day: 20, month: 7, activity: 'Flowering Irrigation', type: 'irrigation', desc: 'Second critical irrigation' },
        { day: 10, month: 8, activity: 'Grain Filling Irrigation', type: 'irrigation', desc: 'Third critical irrigation' },
        { day: 25, month: 8, activity: 'Pest Monitoring', type: 'maintenance', desc: 'Check for fall armyworm' },
        { day: 15, month: 9, activity: 'Harvest', type: 'harvest', desc: 'Harvest when grains hard' }
      ]
    }
  };

  // Activity type colors
  const activityColors = {
    preparation: { bg: '#e3f2fd', text: '#1565c0', icon: '🔨' },
    sowing: { bg: '#e8f5e9', text: '#2e7d32', icon: '🌱' },
    irrigation: { bg: '#e1f5fe', text: '#0277bd', icon: '💧' },
    fertilizer: { bg: '#fff3e0', text: '#e65100', icon: '💊' },
    maintenance: { bg: '#f3e5f5', text: '#7b1fa2', icon: '🔧' },
    harvest: { bg: '#fff9c4', text: '#f57f17', icon: '🌾' }
  };

  // Get days in month
  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month
  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  // Get tasks for specific date
  const getTasksForDate = (day, month) => {
    return cropCalendars[selectedCrop].tasks.filter(
      task => task.day === day && task.month === month
    );
  };

  // Check if date is today
  const isToday = (day, month, year) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  // Get today's tasks
  const getTodaysTasks = () => {
    const today = new Date();
    const allTasks = [];
    
    Object.values(cropCalendars).forEach(crop => {
      const tasks = crop.tasks.filter(
        task => task.day === today.getDate() && task.month === today.getMonth()
      );
      tasks.forEach(task => {
        allTasks.push({ ...task, crop: crop.name, emoji: crop.emoji });
      });
    });
    
    return allTasks;
  };

  // Get this week's tasks
  const getWeekTasks = () => {
    const today = new Date();
    const weekTasks = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      Object.values(cropCalendars).forEach(crop => {
        const tasks = crop.tasks.filter(
          task => task.day === date.getDate() && task.month === date.getMonth()
        );
        tasks.forEach(task => {
          weekTasks.push({ 
            ...task, 
            crop: crop.name, 
            emoji: crop.emoji,
            date: date.toLocaleDateString()
          });
        });
      });
    }
    
    return weekTasks;
  };

  // Toggle task completion
  const toggleTask = (taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  // Today's Tasks View
  if (view === 'today') {
    const todaysTasks = getTodaysTasks();
    const weekTasks = getWeekTasks();

    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
        <div style={{ background: 'rgba(255,255,255,0.95)', padding: '20px 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
            <h1 style={{ color: '#2d5016', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>📋 Today's Farming Tasks</h1>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setView('calendar')} style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                📅 Calendar View
              </button>
              <button onClick={onBack} style={{ background: '#757575', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                ← Back
              </button>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
          {/* Today's Tasks */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '40px', marginBottom: '30px', boxShadow: '0 10px 35px rgba(0,0,0,0.15)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
              ☀️ Today - {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </h2>
            
            {todaysTasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#757575' }}>
                <div style={{ fontSize: '64px', marginBottom: '20px' }}>✨</div>
                <h3 style={{ margin: '0 0 10px 0' }}>No tasks scheduled for today!</h3>
                <p style={{ margin: 0 }}>Enjoy your day or check the calendar for upcoming activities.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '15px' }}>
                {todaysTasks.map((task, idx) => {
                  const taskId = `today-${idx}`;
                  const isCompleted = completedTasks[taskId];
                  const colors = activityColors[task.type];

                  return (
                    <div 
                      key={idx}
                      style={{ 
                        padding: '20px', 
                        background: isCompleted ? '#e8f5e9' : colors.bg, 
                        borderRadius: '12px', 
                        border: `2px solid ${isCompleted ? '#4caf50' : colors.text}20`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        transition: 'all 0.3s',
                        opacity: isCompleted ? 0.7 : 1
                      }}
                    >
                      <input 
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTask(taskId)}
                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                      />
                      <div style={{ fontSize: '32px' }}>{task.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                          <span style={{ fontSize: '20px' }}>{colors.icon}</span>
                          <h4 style={{ margin: 0, color: colors.text, fontSize: '18px', fontWeight: 'bold', textDecoration: isCompleted ? 'line-through' : 'none' }}>
                            {task.activity}
                          </h4>
                          <span style={{ padding: '4px 12px', background: colors.text, color: 'white', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                            {task.crop}
                          </span>
                        </div>
                        <p style={{ margin: 0, color: '#616161', fontSize: '14px' }}>{task.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* This Week's Tasks */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 35px rgba(0,0,0,0.15)' }}>
            <h2 style={{ color: '#2d5016', marginBottom: '25px', fontSize: '24px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
              📅 This Week's Schedule
            </h2>
            
            {weekTasks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#757575' }}>
                <p>No tasks scheduled this week.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {weekTasks.map((task, idx) => {
                  const colors = activityColors[task.type];

                  return (
                    <div 
                      key={idx}
                      style={{ 
                        padding: '15px 20px', 
                        background: colors.bg, 
                        borderRadius: '10px', 
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px',
                        borderLeft: `4px solid ${colors.text}`
                      }}
                    >
                      <div style={{ minWidth: '100px', color: '#757575', fontSize: '14px', fontWeight: 'bold' }}>
                        {task.date}
                      </div>
                      <div style={{ fontSize: '24px' }}>{task.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                          <span style={{ fontSize: '16px' }}>{colors.icon}</span>
                          <span style={{ color: colors.text, fontSize: '16px', fontWeight: 'bold' }}>
                            {task.activity}
                          </span>
                          <span style={{ padding: '2px 8px', background: colors.text, color: 'white', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold' }}>
                            {task.crop}
                          </span>
                        </div>
                        <p style={{ margin: 0, color: '#616161', fontSize: '13px' }}>{task.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Calendar View
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const calendarDays = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%)' }}>
      {/* Header */}
      <div style={{ background: 'rgba(255,255,255,0.95)', padding: '20px 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
          <h1 style={{ color: '#2d5016', margin: 0, fontSize: '28px', fontWeight: 'bold' }}>📅 Farming Calendar</h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setView('today')} style={{ background: '#10B981', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
              📋 Today's Tasks
            </button>
            <button onClick={onBack} style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
              ← Back
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        {/* Controls */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '30px', marginBottom: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            {/* Month Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <button 
                onClick={() => {
                  if (currentMonth === 0) {
                    setCurrentMonth(11);
                    setCurrentYear(currentYear - 1);
                  } else {
                    setCurrentMonth(currentMonth - 1);
                  }
                }}
                style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ← Previous
              </button>
              <h2 style={{ margin: 0, color: '#2d5016', fontSize: '24px', fontWeight: 'bold', minWidth: '200px', textAlign: 'center' }}>
                {monthNames[currentMonth]} {currentYear}
                </h2>
              <button 
                onClick={() => {
                  if (currentMonth === 11) {
                    setCurrentMonth(0);
                    setCurrentYear(currentYear + 1);
                  } else {
                    setCurrentMonth(currentMonth + 1);
                  }
                }}
                style={{ background: '#4a7c2c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Next →
              </button>
            </div>

            {/* Crop Selection */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#2d5016', fontWeight: 'bold' }}>Select Crop:</span>
              <select 
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                style={{ padding: '10px 15px', border: '2px solid #4a7c2c', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', color: '#2d5016', cursor: 'pointer' }}
              >
                {Object.entries(cropCalendars).map(([key, crop]) => (
                  <option key={key} value={key}>{crop.emoji} {crop.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', padding: '15px', background: '#f5f5f5', borderRadius: '10px' }}>
            {Object.entries(activityColors).map(([type, colors]) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '20px', height: '20px', background: colors.bg, border: `2px solid ${colors.text}`, borderRadius: '4px' }}></div>
                <span style={{ fontSize: '16px' }}>{colors.icon}</span>
                <span style={{ color: colors.text, fontSize: '14px', fontWeight: 'bold', textTransform: 'capitalize' }}>{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Grid */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}>
          {/* Day Names */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', marginBottom: '10px' }}>
            {dayNames.map(day => (
              <div key={day} style={{ textAlign: 'center', fontWeight: 'bold', color: '#2d5016', padding: '10px', fontSize: '14px' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} style={{ minHeight: '100px' }}></div>;
              }

              const tasks = getTasksForDate(day, currentMonth);
              const today = isToday(day, currentMonth, currentYear);

              return (
                <div
                  key={day}
                  style={{
                    minHeight: '100px',
                    padding: '10px',
                    background: today ? '#fff3e0' : '#fafafa',
                    border: today ? '3px solid #f57f17' : '1px solid #e0e0e0',
                    borderRadius: '10px',
                    position: 'relative',
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{ 
                    fontWeight: 'bold', 
                    fontSize: '16px', 
                    marginBottom: '8px',
                    color: today ? '#f57f17' : '#2d5016'
                  }}>
                    {day}
                    {today && <span style={{ marginLeft: '5px', fontSize: '12px' }}>📍</span>}
                  </div>
                  
                  {tasks.map((task, idx) => {
                    const colors = activityColors[task.type];
                    return (
                      <div
                        key={idx}
                        title={`${task.activity}: ${task.desc}`}
                        style={{
                          padding: '6px 8px',
                          background: colors.bg,
                          borderRadius: '6px',
                          marginBottom: '5px',
                          fontSize: '11px',
                          fontWeight: 'bold',
                          color: colors.text,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <span style={{ fontSize: '14px' }}>{colors.icon}</span>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {task.activity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmingCalendar;