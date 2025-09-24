import React from 'react';
import { Calendar, Clock, MapPin, Wifi } from 'lucide-react';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Training{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Schedule
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Intensive 8-hour program designed to maximize your learning in minimum time
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Schedule Details */}
          <div className="space-y-8 scroll-animate">
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                  <Calendar className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Dates</h3>
                  <p className="text-gray-400">Mark your calendar</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                  <span className="font-medium">Day 1</span>
                  <span className="text-purple-400 font-bold">October 04, 2025</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                  <span className="font-medium">Day 2</span>
                  <span className="text-purple-400 font-bold">October 05, 2025</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                  <Clock className="w-8 h-8 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Duration</h3>
                  <p className="text-gray-400">Intensive learning</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  4 Hours/Day
                </div>
                <p className="text-gray-300">Total: 8 Hours of Expert Training</p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-8 scroll-animate">
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                  <Wifi className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Format</h3>
                  <p className="text-gray-400">Learn from anywhere</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Live Online Training</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>Interactive Sessions</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span>Hands-on Practice</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                  <MapPin className="w-8 h-8 text-pink-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Requirements</h3>
                  <p className="text-gray-400">What you need</p>
                </div>
              </div>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>Stable internet connection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  <span>Computer/laptop for practice</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>Eagerness to learn AI!</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action */}
        <div className="text-center mt-12 scroll-animate">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full px-6 py-3 backdrop-blur-sm">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-purple-200 font-medium">Limited seats available - Register today!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;