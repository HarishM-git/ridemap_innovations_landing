import { Navigation, Activity, Users, Clock } from 'lucide-react';
import dashb from '../assets/dashb.png';

export default function Dashboard() {
  return (
  <section className="py-20 bg-white dark:bg-dark">
      <div className="container mx-auto px-4">
          <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4">
            Live Dashboard Preview
          </h2>
          <p className="text-xl text-secondary-light dark:text-gray-300 max-w-3xl mx-auto">
            Monitor your entire fleet from a single, intuitive dashboard
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden dark:bg-secondary">
            <div className="bg-gradient-to-r from-primary to-primary-dark p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <span className="text-dark font-semibold ml-4">Innovations Dashboard</span>
              </div>
              <div className="flex items-center gap-2 text-dark text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Live
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 p-6">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-6 aspect-video relative overflow-hidden dark:bg-secondary">
                  <img src={dashb} alt="Dashboard preview" className="absolute inset-0 w-full h-full object-fit" />
                  {/* overlays (cards, badges) can be placed here with z-10 to sit above the image */}
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="bg-green-500 p-2 rounded-lg">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-green-700">ACTIVE</span>
                  </div>
                  <div className="text-2xl font-bold text-black">189</div>
                  <div className="text-sm text-gray-600">Moving</div>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4 border border-yellow-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="bg-yellow-500 p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-yellow-700">IDLE</span>
                  </div>
                  <div className="text-2xl font-bold text-black">42</div>
                  <div className="text-sm text-gray-600">Stopped</div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border border-red-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="bg-red-500 p-2 rounded-lg">
                      <Navigation className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-red-700">OFFLINE</span>
                  </div>
                  <div className="text-2xl font-bold text-black">16</div>
                  <div className="text-sm text-gray-600">No Signal</div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t dark:bg-secondary">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Total Routes</div>
                    <div className="text-lg font-bold text-black">48</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Activity className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">On Time</div>
                    <div className="text-lg font-bold text-black">92%</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Avg Speed</div>
                    <div className="text-lg font-bold text-black">45 km/h</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-cyan-100 p-2 rounded-lg">
                    <Navigation className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-600">Distance</div>
                    <div className="text-lg font-bold text-black">12.4k km</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button className="bg-primary text-dark px-8 py-4 rounded-lg hover:bg-primary-dark transition-all shadow-lg font-semibold">
              Try Live Demo
            </button>
            </div>
        </div>
      </div>
    </section>
  );
}
