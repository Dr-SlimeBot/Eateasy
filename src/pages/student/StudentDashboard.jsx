import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  QrCode, 
  Bell, 
  User, 
  LogOut, 
  Menu, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Home, 
  History, 
  Settings,
  TrendingUp,
  Utensils,
  Download
} from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Mock student data
  const student = {
    name: 'Tanaka Moyo',
    regNumber: 'R123456A',
    email: 'tmoyo@uz.ac.zw',
    mealPlan: 'Full Board',
    profileImage: null
  };

  // Mock upcoming bookings
  const upcomingBookings = [
    { id: 1, meal: 'Lunch', date: '2025-11-22', time: '12:30 PM', slot: '12:00 - 14:00', status: 'confirmed', qrCode: 'Q-042', queueNumber: 'Q-042' },
    { id: 2, meal: 'Dinner', date: '2025-11-22', time: '06:00 PM', slot: '18:00 - 20:00', status: 'confirmed', qrCode: 'Q-089', queueNumber: 'Q-089' }
  ];

  // Mock booking history
  const bookingHistory = [
    { id: 1, meal: 'Breakfast', date: '2025-11-21', time: '07:30 AM', status: 'completed', queueNumber: 'Q-023' },
    { id: 2, meal: 'Lunch', date: '2025-11-21', time: '12:00 PM', status: 'completed', queueNumber: 'Q-056' },
    { id: 3, meal: 'Dinner', date: '2025-11-20', time: '06:30 PM', status: 'completed', queueNumber: 'Q-034' },
    { id: 4, meal: 'Breakfast', date: '2025-11-20', time: '08:00 AM', status: 'completed', queueNumber: 'Q-018' },
    { id: 5, meal: 'Lunch', date: '2025-11-19', time: '01:00 PM', status: 'completed', queueNumber: 'Q-067' }
  ];

  // Available time slots
  const availableSlots = {
    breakfast: ['07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM'],
    lunch: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM'],
    dinner: ['06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM']
  };

  const handleBookMeal = () => {
    if (selectedMeal && selectedTime) {
      // In real app, make API call to book the slot
      console.log(`Booking ${selectedMeal} at ${selectedTime}`);
      alert(`Booking confirmed for ${selectedMeal} at ${selectedTime}`);
      setShowBookingModal(false);
      setSelectedMeal(null);
      setSelectedTime('');
      // Refresh bookings list
    }
  };

  const handleLogout = () => {
    // In real app, clear session/token
    navigate('/student-login');
  };

  const viewQRCode = (booking) => {
    setSelectedBooking(booking);
    setShowQRModal(true);
  };

  const downloadQR = () => {
    // In real app, generate and download QR code
    console.log('Downloading QR code for:', selectedBooking);
  };

  const navigation = [
    { name: 'Dashboard', icon: Home, key: 'dashboard' },
    { name: 'My Bookings', icon: Calendar, key: 'bookings' },
    { name: 'History', icon: History, key: 'history' },
    { name: 'Settings', icon: Settings, key: 'settings' }
  ];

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
              <p className="text-xs" style={{color: '#93c5fd'}}>Student Portal</p>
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
                <User className="w-6 h-6" style={{color: 'white'}} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{color: 'white'}}>{student.name}</p>
                <p className="text-xs truncate" style={{color: '#93c5fd'}}>{student.regNumber}</p>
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
                className="lg:hidden"
                style={{color: '#1e3a8a'}}
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold" style={{color: '#1e3a8a'}}>
                  {navigation.find(n => n.key === activeTab)?.name}
                </h2>
                <p className="text-sm" style={{color: '#6b7280'}}>Welcome back, {student.name.split(' ')[0]}!</p>
              </div>
            </div>
            <button className="relative" style={{color: '#1e3a8a'}}>
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center" style={{backgroundColor: '#ea580c', color: 'white'}}>2</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Active Bookings</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>2</p>
                    </div>
                    <Calendar className="w-12 h-12" style={{color: '#dbeafe'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Total Bookings</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>45</p>
                    </div>
                    <TrendingUp className="w-12 h-12" style={{color: '#dcfce7'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Meal Plan</p>
                      <p className="text-xl font-bold mt-2" style={{color: '#1e3a8a'}}>{student.mealPlan}</p>
                    </div>
                    <Utensils className="w-12 h-12" style={{color: '#fef3c7'}} />
                  </div>
                </div>

                <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{color: '#6b7280'}}>Time Saved</p>
                      <p className="text-3xl font-bold mt-2" style={{color: '#1e3a8a'}}>45m</p>
                    </div>
                    <Clock className="w-12 h-12" style={{color: '#ffedd5'}} />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-4" style={{color: '#1e3a8a'}}>Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="p-4 rounded-lg border-2 border-dashed transition-all hover:scale-105"
                    style={{borderColor: '#ea580c', color: '#ea580c'}}
                  >
                    <Calendar className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">Book New Meal</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className="p-4 rounded-lg border-2 border-dashed transition-all hover:scale-105"
                    style={{borderColor: '#1e3a8a', color: '#1e3a8a'}}
                  >
                    <QrCode className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">View QR Codes</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className="p-4 rounded-lg border-2 border-dashed transition-all hover:scale-105"
                    style={{borderColor: '#059669', color: '#059669'}}
                  >
                    <History className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">View History</p>
                  </button>
                </div>
              </div>

              {/* Upcoming Bookings */}
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold" style={{color: '#1e3a8a'}}>Upcoming Bookings</h3>
                  <button onClick={() => setActiveTab('bookings')} className="text-sm font-medium" style={{color: '#ea580c'}}>View All</button>
                </div>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#f9fafb', border: '1px solid #e5e7eb'}}>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{backgroundColor: '#dbeafe'}}>
                            <Utensils className="w-6 h-6" style={{color: '#1e3a8a'}} />
                          </div>
                          <div>
                            <p className="font-semibold" style={{color: '#1e3a8a'}}>{booking.meal}</p>
                            <p className="text-sm" style={{color: '#6b7280'}}>{booking.date} at {booking.time}</p>
                            <p className="text-xs font-mono" style={{color: '#ea580c'}}>{booking.queueNumber}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => viewQRCode(booking)}
                          className="px-4 py-2 rounded-lg text-sm font-medium" 
                          style={{backgroundColor: '#ea580c', color: 'white'}}>
                          View QR
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8" style={{color: '#6b7280'}}>
                    <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No upcoming bookings</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold" style={{color: '#1e3a8a'}}>My Active Bookings</h3>
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="px-6 py-3 rounded-lg font-medium"
                  style={{backgroundColor: '#ea580c', color: 'white'}}
                >
                  + New Booking
                </button>
              </div>

              {upcomingBookings.length > 0 ? (
                <div className="grid gap-4">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                      <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{backgroundColor: '#dbeafe'}}>
                            <Utensils className="w-8 h-8" style={{color: '#1e3a8a'}} />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold mb-1" style={{color: '#1e3a8a'}}>{booking.meal}</h4>
                            <p className="text-sm mb-1" style={{color: '#6b7280'}}>{booking.date} at {booking.time}</p>
                            <p className="text-sm mb-2" style={{color: '#6b7280'}}>Time Slot: {booking.slot}</p>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#dcfce7', color: '#166534'}}>
                                <CheckCircle className="w-3 h-3" />
                                Confirmed
                              </span>
                              <span className="text-xs font-mono font-semibold" style={{color: '#ea580c'}}>{booking.queueNumber}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex sm:flex-col gap-2">
                          <button 
                            onClick={() => viewQRCode(booking)}
                            className="flex-1 sm:flex-initial px-4 py-2 rounded-lg font-medium" 
                            style={{backgroundColor: '#1e3a8a', color: 'white'}}>
                            View QR Code
                          </button>
                          <button className="flex-1 sm:flex-initial px-4 py-2 rounded-lg font-medium border" style={{color: '#dc2626', borderColor: '#fca5a5'}}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 rounded-xl text-center" style={{backgroundColor: 'white'}}>
                  <Calendar className="w-16 h-16 mx-auto mb-4 opacity-20" style={{color: '#1e3a8a'}} />
                  <h3 className="text-lg font-semibold mb-2" style={{color: '#1e3a8a'}}>No Active Bookings</h3>
                  <p className="mb-4" style={{color: '#6b7280'}}>You don't have any upcoming meal bookings</p>
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="px-6 py-3 rounded-lg font-medium"
                    style={{backgroundColor: '#ea580c', color: 'white'}}
                  >
                    Book Your First Meal
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold" style={{color: '#1e3a8a'}}>Booking History</h3>
              {bookingHistory.length > 0 ? (
                <div className="grid gap-4">
                  {bookingHistory.map((booking) => (
                    <div key={booking.id} className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{backgroundColor: '#f3f4f6'}}>
                            <CheckCircle className="w-6 h-6" style={{color: '#059669'}} />
                          </div>
                          <div>
                            <p className="font-semibold" style={{color: '#1e3a8a'}}>{booking.meal}</p>
                            <p className="text-sm" style={{color: '#6b7280'}}>{booking.date} at {booking.time}</p>
                            <p className="text-xs font-mono" style={{color: '#6b7280'}}>{booking.queueNumber}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#dcfce7', color: '#166534'}}>
                          Completed
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 rounded-xl text-center" style={{backgroundColor: 'white'}}>
                  <History className="w-16 h-16 mx-auto mb-4 opacity-20" style={{color: '#1e3a8a'}} />
                  <h3 className="text-lg font-semibold mb-2" style={{color: '#1e3a8a'}}>No History Yet</h3>
                  <p style={{color: '#6b7280'}}>Your past bookings will appear here</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-6" style={{color: '#1e3a8a'}}>Profile Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Full Name</label>
                    <input type="text" value={student.name} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Registration Number</label>
                    <input type="text" value={student.regNumber} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Email</label>
                    <input type="email" value={student.email} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Meal Plan</label>
                    <input type="text" value={student.mealPlan} className="w-full px-4 py-2 rounded-lg border" style={{borderColor: '#d1d5db'}} readOnly />
                  </div>
                </div>
                <button 
                  className="mt-6 px-6 py-3 rounded-lg font-semibold"
                  style={{backgroundColor: '#1e3a8a', color: 'white'}}>
                  Change Password
                </button>
              </div>

              <div className="p-6 rounded-xl" style={{backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'}}>
                <h3 className="text-lg font-semibold mb-6" style={{color: '#1e3a8a'}}>Notification Preferences</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <span style={{color: '#374151'}}>Email Notifications</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" style={{accentColor: '#ea580c'}} />
                  </label>
                  <label className="flex items-center justify-between">
                    <span style={{color: '#374151'}}>SMS Notifications</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" style={{accentColor: '#ea580c'}} />
                  </label>
                  <label className="flex items-center justify-between">
                    <span style={{color: '#374151'}}>WhatsApp Notifications</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" style={{accentColor: '#ea580c'}} />
                  </label>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{backgroundColor: 'white'}}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{color: '#1e3a8a'}}>Book a Meal</h3>
              <button onClick={() => {
                setShowBookingModal(false);
                setSelectedMeal(null);
                setSelectedTime('');
              }} style={{color: '#6b7280'}}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Select Meal</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Breakfast', 'Lunch', 'Dinner'].map((meal) => (
                    <button
                      key={meal}
                      onClick={() => {
                        setSelectedMeal(meal.toLowerCase());
                        setSelectedTime('');
                      }}
                      className="px-4 py-3 rounded-lg font-medium transition-all"
                      style={{
                        backgroundColor: selectedMeal === meal.toLowerCase() ? '#ea580c' : '#f3f4f6',
                        color: selectedMeal === meal.toLowerCase() ? 'white' : '#374151'
                      }}
                    >
                      {meal}
                    </button>
                  ))}
                </div>
              </div>

              {selectedMeal && (
                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: '#374151'}}>Select Time Slot</label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableSlots[selectedMeal]?.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className="px-4 py-3 rounded-lg font-medium transition-all"
                        style={{
                          backgroundColor: selectedTime === time ? '#1e3a8a' : '#f3f4f6',
                          color: selectedTime === time ? 'white' : '#374151'
                        }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleBookMeal}
                disabled={!selectedMeal || !selectedTime}
                className="w-full py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{backgroundColor: '#ea580c', color: 'white'}}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}} onClick={() => setShowQRModal(false)}>
           <div className="w-full max-w-md rounded-2xl p-6" style={{backgroundColor: 'white'}} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{color: '#1e3a8a'}}>Your QR Code</h3>
              <button onClick={() => setShowQRModal(false)} style={{color: '#6b7280'}}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center space-y-6">
              {/* Mock QR Code - replace with actual QR code generation */}
              <div className="w-64 h-64 mx-auto rounded-xl flex items-center justify-center" style={{backgroundColor: '#f3f4f6'}}>
                <QrCode className="w-32 h-32" style={{color: '#1e3a8a'}} />
              </div>

              <div>
                <p className="text-lg font-semibold mb-2" style={{color: '#1e3a8a'}}>{selectedBooking.meal}</p>
                <p className="text-sm mb-1" style={{color: '#6b7280'}}>{selectedBooking.date} at {selectedBooking.time}</p>
                <p className="text-sm mb-2" style={{color: '#6b7280'}}>Time Slot: {selectedBooking.slot}</p>
                <p className="text-xl font-mono font-bold" style={{color: '#ea580c'}}>{selectedBooking.queueNumber}</p>
              </div>
  <div className="p-4 rounded-lg text-left" style={{backgroundColor: '#dbeafe', color: '#1e3a8a'}}>
                <p className="text-sm">
                  <strong>Instructions:</strong> Show this QR code to staff at the dining hall entrance. Keep your phone screen brightness high for easy scanning.
                </p>
              </div>

              <button 
                onClick={downloadQR}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold"
                style={{backgroundColor: '#ea580c', color: 'white'}}>
                <Download className="w-5 h-5" />
                Download QR Code
              </button>
            </div>
          </div>
</div>
      )}
</div>
  )}