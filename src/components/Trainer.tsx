import React from 'react';
import { Award, Users, BookOpen, Star, Shield } from 'lucide-react';

const Trainer: React.FC = () => {
  return (
    <section id="trainer" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Expert{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Mentor
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="group bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-3xl p-8 md:p-12 backdrop-blur-sm hover:border-purple-400/40 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 scroll-animate">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Trainer Image */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-2xl border border-purple-500/30 overflow-hidden group-hover:border-purple-400/50 transition-all duration-300">
                  <img
                    src={"/images/Vimal%20Sir%27s%20.jpg"}
                    alt="Vimal Daga"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Trainer Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold mb-2">Vimal Daga</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-300 to-pink-300" />
                      <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">World Record Holder</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-300 to-pink-300" />
                      <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">2x TEDx Speaker</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-300 to-pink-300" />
                      <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">Senior Principal IT Consultant</span>
                    </li>
                  </ul>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  Passionate mentor and technology leader helping learners master AI agents and automation with practical, real-world workflows.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/20">
                    <div className="flex items-center gap-3 mb-1">
                      <Users className="w-5 h-5 text-purple-400" />
                      <span className="text-sm text-gray-400">Students Mentored</span>
                    </div>
                    <div className="text-2xl font-bold">10 Lakh+</div>
                  </div>
                  <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/20">
                    <div className="flex items-center gap-3 mb-1">
                      <BookOpen className="w-5 h-5 text-pink-400" />
                      <span className="text-sm text-gray-400">Industry Experience</span>
                    </div>
                    <div className="text-2xl font-bold">23+ Years</div>
                  </div>
                  <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/20">
                    <div className="flex items-center gap-3 mb-1">
                      <Shield className="w-5 h-5 text-purple-400" />
                      <span className="text-sm text-gray-400">Tools & Technology</span>
                    </div>
                    <div className="text-2xl font-bold">153+</div>
                  </div>
                  <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/20">
                    <div className="flex items-center gap-3 mb-1">
                      <Star className="w-5 h-5 text-pink-400" />
                      <span className="text-sm text-gray-400">Student Rating</span>
                    </div>
                    <div className="text-2xl font-bold">4.9/5</div>
                  </div>
                </div>

                <blockquote className="border-l-4 border-purple-500 pl-4 py-2">
                  <p className="text-gray-300 italic">
                    "AI is not about replacing humans, it's about empowering them to achieve extraordinary results."
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trainer;