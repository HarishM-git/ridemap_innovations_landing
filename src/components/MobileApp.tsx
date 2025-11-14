import { Smartphone, Bell, MapPin, Clock, User, Star } from 'lucide-react';

export default function MobileApp() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
            Track Anytime, Anywhere
          </h2>
          <p className="text-xl text-secondary-light dark:text-gray-300 max-w-3xl mx-auto">
            Stay connected with our powerful mobile app available on Android
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-3 rounded-xl flex-shrink-0">
                <MapPin className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Live Bus Tracking</h3>
                <p className="text-secondary-light dark:text-gray-300">View real-time location of your vehicle on an interactive map with smooth updates</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-3 rounded-xl flex-shrink-0">
                <Clock className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Arrival Time Notifications</h3>
                <p className="text-secondary-light dark:text-gray-300">Get accurate ETA updates and never miss your ride with timely push notifications</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-3 rounded-xl flex-shrink-0">
                <Star className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Save Favorite Routes</h3>
                <p className="text-secondary-light dark:text-gray-300">Bookmark frequently used routes for quick access and monitoring</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-3 rounded-xl flex-shrink-0">
                <User className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Driver & Vehicle Details</h3>
                <p className="text-secondary-light dark:text-gray-300">Access complete information about your driver and vehicle specifications</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-3 rounded-xl flex-shrink-0">
                <Bell className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark dark:text-white mb-2">Smart Alerts</h3>
                <p className="text-secondary-light dark:text-gray-300">Receive instant notifications for delays, route changes, and important updates</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-all flex items-center gap-3 shadow-lg">
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Download on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
              <button className="bg-gray-200 text-gray-500 px-6 py-3 rounded-lg cursor-not-allowed flex items-center gap-3">
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Coming soon on</div>
                  <div className="font-semibold">iOS</div>
                </div>
              </button>
            </div>
          </div>

                <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-full blur-3xl opacity-20"></div>
            <div className="relative flex justify-center gap-6">
              <div className="bg-gray-900 rounded-[3rem] p-4 shadow-2xl transform rotate-6 hover:rotate-0 transition-transform">
                <div className="bg-white rounded-[2.5rem] w-64 h-[32rem] overflow-hidden">
                  <div className="bg-gradient-to-br from-primary to-primary-dark p-6 pb-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="text-dark font-bold">Inovations</span>
                      </div>
                      <Bell className="w-5 h-5 text-dark" />
                    </div>
                    <div className="text-dark text-sm mb-1">Good Morning</div>
                    <div className="text-dark text-2xl font-bold">Track Your Ride</div>
                  </div>

                  <div className="p-4 -mt-4">
                    <div className="bg-white dark:bg-secondary rounded-2xl shadow-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">Route 12 - Morning</span>
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-semibold">Active</span>
                      </div>
                      <div className="bg-gradient-to-br from-blue-100 to-cyan-50 rounded-xl p-3 mb-3">
                        <div className="flex items-center justify-center h-32">
                          <div className="relative">
                            <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping absolute"></div>
                            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <span className="text-gray-600 dark:text-gray-300">ETA: 12 mins</span>
                        </div>
                        <div className="text-blue-600 font-semibold">3.2 km away</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-gray-50 dark:bg-secondary rounded-xl p-3 flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">Rajesh Kumar</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Driver • 4.8 ★</div>
                        </div>
                      </div>

                      <div className="bg-gray-50 dark:bg-secondary rounded-xl p-3 flex items-center gap-3">
                        <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-cyan-600" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">TN 38 AB 1234</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Tata Starbus • 45 seats</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 rounded-[3rem] p-4 shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform hidden md:block">
                <div className="bg-white rounded-[2.5rem] w-64 h-[32rem] overflow-hidden">
                  <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-6 pb-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-white text-xl font-bold">Notifications</div>
                      <div className="bg-white bg-opacity-20 rounded-full px-3 py-1 text-white text-xs font-semibold">3 New</div>
                    </div>
                  </div>

                  <div className="p-4 -mt-4 space-y-3">
                    <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg">
                          <Bell className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">Bus Arriving Soon</div>
                          <div className="text-xs text-gray-600 mt-1">Your bus will arrive in 5 minutes</div>
                          <div className="text-xs text-blue-600 mt-2">2 mins ago</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-green-600 p-2 rounded-lg">
                          <MapPin className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">Route Started</div>
                          <div className="text-xs text-gray-600 mt-1">Bus has started from depot</div>
                          <div className="text-xs text-green-600 mt-2">15 mins ago</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border-l-4 border-yellow-600 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-yellow-600 p-2 rounded-lg">
                          <Clock className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">Slight Delay</div>
                          <div className="text-xs text-gray-600 mt-1">5 min delay due to traffic</div>
                          <div className="text-xs text-yellow-600 mt-2">1 hour ago</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
