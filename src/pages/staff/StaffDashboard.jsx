import React, { useState } from 'react';
import { 
  Camera, 
  Clock, 
  Users, 
  TrendingUp, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  CheckCircle, 
  Home, 
  History,
  Settings,
  Scan,
  BarChart2,
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';

export default function StaffDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showScanModal, setShowScanModal] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMealFilter, setSelectedMealFilter] = useState('all');

  // Mock staff data
  const staff = {
    name: 'Sarah Johnson',
    staffId: 'STAFF001',
    email: 'sjohnson@uz.ac.zw',
    role: 'Dining Hall Staff',
    shift: 'Morning Shift'
  };

  // Mock real-time stats
  const stats = {
    todayServed: 156,
    currentQueue: 23,
    avgWaitTime: '8 mins',
    upcomingBookings: 45
  };

  // Mock queue data
  const currentQueue = [
    { id: 1, qrCode: 'Q-042', student: 'Tanaka Moyo', regNo: 'R123456A', meal: 'Lunch', time: '12:30 PM', status: 'waiting' },
    { id: 2, qrCode: 'Q-043', student: 'Chipo Ndlovu', regNo: 'R123457B', meal: 'Lunch', time: '12:35 PM', status: 'waiting' },
    { id: 3, qrCode: 'Q-044', student: 'Farai Mushonga', regNo: 'R123458C', meal: 'Lunch', time: '12:40 PM', status: 'waiting' },
    { id: 4, qrCode: 'Q-045', student: 'Rufaro Chikwava', regNo: 'R123459D', meal: 'Lunch', time: '12:45 PM', status: 'waiting' }
  ];

  // Mock today's bookings
  const todaysBookings = [
    { id: 1, meal: 'Breakfast', totalBookings: 45, served: 45, pending: 0, timeSlot: '07:00 - 09:00' },
    { id: 2, meal: 'Lunch', totalBookings: 120, served: 75, pending: 45, timeSlot: '12:00 - 14:00' },
    { id: 3, meal: 'Dinner', totalBookings: 89, served: 0, pending: 89, timeSlot: '18:00 - 20:00' }
  ];

  // Mock recent scans
  const recentScans = [
    { id: 1, qrCode: 'Q-041', student: 'John Doe', meal: 'Lunch', time: '12:28 PM', status: 'completed' },
    { id: 2, qrCode: 'Q-040', student: 'Jane Smith', meal: 'Lunch', time: '12:25 PM', status: 'completed' },
    { id: 3, qrCode: 'Q-039', student: 'Mike Brown', meal: 'Lunch', time: '12:20 PM', status: 'completed' },
    { id: 4, qrCode: 'Q-038', student: 'Emma Wilson', meal: 'Lunch', time: '12:15 PM', status: 'completed' },
    { id: 5, qrCode: 'Q-037', student: 'David Lee', meal: 'Lunch', time: '12:10 PM', status: 'completed' }
  ];

  const handleScanQR = () => {
    // Simulate QR code scanning
    setTimeout(() => {
      setScanResult({
        qrCode: 'Q-042',
        student: 'Tanaka Moyo',
        regNo: 'R123456A',
        meal: 'Lunch',
        time: '12:30 PM',
        status: 'valid'
      });
    }, 1500);
  };

  const confirmScan = () => {
    // In real app, mark booking as served
    console.log('Confirming scan:', scanResult);
    setShowScanModal(false);
    setScanResult(null);
  };

  const handleLogout = () => {
    window.location.href = '/staff-login';
  };

  const navigation = [
    { name: 'Dashboard', icon: Home, key: 'dashboard' },
    { name: 'Scan QR', icon: Scan, key: 'scan' },
    { name: 'Queue', icon: Users, key: 'queue' },
    { name: 'Analytics', icon: BarChart2, key: 'analytics' },
    { name: 'Settings', icon: Settings, key: 'settings' }
  ];

  const filteredQueue = currentQueue.filter(item => {
    const matchesSearch = item.student.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.qrCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMeal = selectedMealFilter === 'all' || item.meal.toLowerCase() === selectedMealFilter;
    return matchesSearch && matchesMeal;
  });

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f3f4f6'}}>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden" 
          style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 z-50 h-full w-64 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{backgroundColor: '#1e3a8a'}}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6" style={{borderBottom: '1px solid rgba(255, 255, 255, 0.1)'}}>
            <div>
              <h1 className="text-2xl font-bold" style={{color: 'white'}}>
                <span>Eat</span><span style={{color: '#ea580c'}}>Easy</span>
              </h1>
              <p className="text-xs" style={{color: '#93c5fd'}}>Staff Portal</p>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden" style={{color: 'white'}}>
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setActiveTab(item.key);
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
                style={{
                  backgroundColor: activeTab === item.key ? '#ea580c' : 'transparent',
                  color: 'white'
                }}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-4" style={{borderTop: '1px solid rgba(255, 255, 255, 0.1)'}}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{backgroundColor: '#ea580c'}}>
                <span className="text-white font-bold">{staff.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{color: 'white'}}>{staff.name}</p>
                <p className="text-xs truncate" style={{color: '#93c5fd'}}>{staff.staffId}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5'}}
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30" style={{backgroundColor: 'white', borderBottom: '1px solid #e5e7eb'}}>
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg"
                style={{color: '#1e3a8a', backgroundColor: '#f3f4f6'}}
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold" style={{color: '#1e3a8a'}}>
                  {navigation.find(n => n.key === activeTab)?.name}
                </h2>
                <p className="text-sm" style={{color: '#6b7280'}}>Welcome back, {staff.name.split(' ')[0]}!</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:block px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#dcfce7', color: '#166534'}}>
                {staff.shift}
              </div>
              <button className="relative" style={{color: '#1e3a8a'}}>
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center" style={{backgroundColor: '#ea580c', color: 'white'}}>3</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Today Served</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>{stats.todayServed}</p>
                    </div>
                    <CheckCircle className="w-12 h-12" style={{color: '#dcfce7'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Current Queue</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>{stats.currentQueue}</p>
                    </div>
                    <Users className="w-12 h-12" style={{color: '#dbeafe'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Avg Wait Time</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>{stats.avgWaitTime}</p>
                    </div>
                    <Clock className="w-12 h-12" style={{color: '#fef3c7'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Upcoming</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>{stats.upcomingBookings}</p>
                    </div>
                    <TrendingUp className="w-12 h-12" style={{color: '#ffedd5'}} />
                  </div>
                </div>
              </div>

              {/* Quick Action */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-4" style={{color: '#1e3a8a'}}>Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setActiveTab('scan')}
                    className="p-6 rounded-lg border-2 border-dashed transition-all hover:scale-105"
                    style={{borderColor: '#ea580c'}}
                  >
                    <Camera className="w-10 h-10 mx-auto mb-3" style={{color: '#ea580c'}} />
                    <p className="font-semibold" style={{color: '#ea580c'}}>Scan QR Code</p>
                    <p className="text-sm mt-1" style={{color: '#6b7280'}}>Check-in students</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('queue')}
                    className="p-6 rounded-lg border-2 border-dashed transition-all hover:scale-105"
                    style={{borderColor: '#1e3a8a'}}
                  >
                    <Users className="w-10 h-10 mx-auto mb-3" style={{color: '#1e3a8a'}} />
                    <p className="font-semibold" style={{color: '#1e3a8a'}}>View Queue</p>
                    <p className="text-sm mt-1" style={{color: '#6b7280'}}>Monitor waiting students</p>
                  </button>
                </div>
              </div>

              {/* Today's Meal Overview */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-4" style={{color: '#1e3a8a'}}>Today's Meal Overview</h3>
                <div className="space-y-4">
                  {todaysBookings.map((booking) => (
                    <div key={booking.id} className="p-4 rounded-lg" style={{backgroundColor: '#f9fafb', border: '1px solid #e5e7eb'}}>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold" style={{color: '#1e3a8a'}}>{booking.meal}</h4>
                          <p className="text-sm" style={{color: '#6b7280'}}>{booking.timeSlot}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold" style={{color: '#1e3a8a'}}>{booking.totalBookings}</p>
                          <p className="text-xs" style={{color: '#6b7280'}}>Total Bookings</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" style={{color: '#059669'}} />
                          <span style={{color: '#059669'}}>{booking.served} Served</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" style={{color: '#f59e0b'}} />
                          <span style={{color: '#f59e0b'}}>{booking.pending} Pending</span>
                        </div>
                      </div>
                      <div className="mt-3 w-full h-2 rounded-full overflow-hidden" style={{backgroundColor: '#e5e7eb'}}>
                        <div 
                          className="h-full transition-all"
                          style={{
                            width: `${(booking.served / booking.totalBookings) * 100}%`,
                            backgroundColor: '#059669'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Scans */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold" style={{color: '#1e3a8a'}}>Recent Check-ins</h3>
                  <button className="text-sm font-medium" style={{color: '#ea580c'}}>View All</button>
                </div>
                <div className="space-y-3">
                  {recentScans.slice(0, 5).map((scan) => (
                    <div key={scan.id} className="flex items-center justify-between p-3 rounded-lg" style={{backgroundColor: '#f9fafb'}}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{backgroundColor: '#dcfce7'}}>
                          <CheckCircle className="w-5 h-5" style={{color: '#059669'}} />
                        </div>
                        <div>
                          <p className="font-medium text-sm" style={{color: '#1e3a8a'}}>{scan.student}</p>
                          <p className="text-xs" style={{color: '#6b7280'}}>{scan.qrCode} • {scan.meal}</p>
                        </div>
                      </div>
                      <span className="text-xs" style={{color: '#6b7280'}}>{scan.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scan' && (
            <div className="space-y-6">
              {/* Scan Interface */}
              <div className="p-8 rounded-xl text-center" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <Camera className="w-24 h-24 mx-auto mb-6" style={{color: '#ea580c'}} />
                <h3 className="text-2xl font-bold mb-2" style={{color: '#1e3a8a'}}>Scan Student QR Code</h3>
                <p className="mb-8" style={{color: '#6b7280'}}>Position the QR code within the frame to check-in the student</p>
                <button
                  onClick={() => {
                    setShowScanModal(true);
                    handleScanQR();
                  }}
                  className="px-8 py-4 rounded-lg font-semibold text-lg"
                  style={{backgroundColor: '#ea580c', color: 'white'}}
                >
                  Start Scanning
                </button>
              </div>

              {/* Recent Scans */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-4" style={{color: '#1e3a8a'}}>Recent Scans</h3>
                <div className="space-y-3">
                  {recentScans.map((scan) => (
                    <div key={scan.id} className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#f9fafb', border: '1px solid #e5e7eb'}}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{backgroundColor: '#dcfce7'}}>
                          <CheckCircle className="w-6 h-6" style={{color: '#059669'}} />
                        </div>
                        <div>
                          <p className="font-semibold" style={{color: '#1e3a8a'}}>{scan.student}</p>
                          <p className="text-sm" style={{color: '#6b7280'}}>{scan.qrCode} • {scan.meal}</p>
                        </div>
                      </div>
                      <span className="text-sm" style={{color: '#6b7280'}}>{scan.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'queue' && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="p-4 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{color: '#9ca3af'}} />
                    <input
                      type="text"
                      placeholder="Search by name or QR code..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border outline-none"
                      style={{borderColor: '#d1d5db'}}
                    />
                  </div>
                  <select
                    value={selectedMealFilter}
                    onChange={(e) => setSelectedMealFilter(e.target.value)}
                    className="px-4 py-3 rounded-lg border outline-none"
                    style={{borderColor: '#d1d5db'}}
                  >
                    <option value="all">All Meals</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                  </select>
                </div>
              </div>

              {/* Current Queue */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-4" style={{color: '#1e3a8a'}}>
                  Current Queue ({filteredQueue.length})
                </h3>
                <div className="space-y-3">
                  {filteredQueue.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#f9fafb', border: '1px solid #e5e7eb'}}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold" style={{backgroundColor: '#dbeafe', color: '#1e3a8a'}}>
                          {item.id}
                        </div>
                        <div>
                          <p className="font-semibold" style={{color: '#1e3a8a'}}>{item.student}</p>
                          <p className="text-sm" style={{color: '#6b7280'}}>{item.regNo} • {item.qrCode}</p>
                          <p className="text-xs" style={{color: '#6b7280'}}>{item.meal} at {item.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#fef3c7', color: '#92400e'}}>
                          Waiting
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="p-12 rounded-xl text-center" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <BarChart2 className="w-16 h-16 mx-auto mb-4 opacity-20" style={{color: '#1e3a8a'}} />
                <h3 className="text-xl font-semibold mb-2" style={{color: '#1e3a8a'}}>Analytics Dashboard</h3>
                <p style={{color: '#6b7280'}}>Detailed analytics and reports will be displayed here</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-6" style={{color: '#1e3a8a'}}>Staff Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Full Name</label>
                    <input type="text" value={staff.name} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Staff ID</label>
                    <input type="text" value={staff.staffId} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Email</label>
                    <input type="email" value={staff.email} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Role</label>
                    <input type="text" value={staff.role} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                </div>
                <button 
                  className="mt-6 px-6 py-3 rounded-lg font-semibold"
                  style={{backgroundColor: '#1e3a8a', color: 'white'}}>
                  Change Password
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Scan Result Modal */}
      {showScanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{backgroundColor: 'white'}}>
            {!scanResult ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2" style={{borderColor: '#ea580c'}}></div>
                <p className="mt-4 font-medium" style={{color: '#1e3a8a'}}>Scanning QR Code...</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold" style={{color: '#1e3a8a'}}>Scan Result</h3>
                  <button onClick={() => {
                    setShowScanModal(false);
                    setScanResult(null);
                  }} style={{color: '#6b7280'}}>
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="text-center space-y-6">
                  <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center" style={{backgroundColor: '#dcfce7'}}>
                    <CheckCircle className="w-12 h-12" style={{color: '#059669'}} />
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{backgroundColor: '#dcfce7', color: '#166534'}}>
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-semibold">Valid Booking</span>
                    </div>
                    <h4 className="text-2xl font-bold mb-2" style={{color: '#1e3a8a'}}>{scanResult.student}</h4>
                    <p className="text-sm mb-4" style={{color: '#6b7280'}}>{scanResult.regNo}</p>
                  </div>

                  <div className="p-4 rounded-lg text-left" style={{backgroundColor: '#f9fafb', border: '1px solid #e5e7eb'}}>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs mb-1" style={{color: '#6b7280'}}>Queue Number</p>
                        <p className="font-semibold" style={{color: '#1e3a8a'}}>{scanResult.qrCode}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{color: '#6b7280'}}>Meal</p>
                        <p className="font-semibold" style={{color: '#1e3a8a'}}>{scanResult.meal}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{color: '#6b7280'}}>Time Slot</p>
                        <p className="font-semibold" style={{color: '#1e3a8a'}}>{scanResult.time}</p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{color: '#6b7280'}}>Status</p>
                        <p className="font-semibold" style={{color: '#059669'}}>On Time</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        setShowScanModal(false);
                        setScanResult(null);
                      }}
                      className="flex-1 py-3 rounded-lg font-semibold"
                      style={{backgroundColor: '#f3f4f6', color: '#1e3a8a'}}
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={confirmScan}
                      className="flex-1 py-3 rounded-lg font-semibold"
                      style={{backgroundColor: '#059669', color: 'white'}}
                    >
                      Confirm Check-in
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}