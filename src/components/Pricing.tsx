import React from 'react';
import { Check, Clock, Users, Zap } from 'lucide-react';

const Pricing: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    '7 Complete AI Agent Blueprints',
    'Live Interactive Sessions',
    'Hands-on Practice Labs',
    'Resource Templates & Tools',
    'Certificate of Completion',
    'Community Support Group',
  ];

  return (
    <section id="pricing" className="min-h-screen px-4 py-12 bg-gradient-to-b from-purple-900/10 to-black flex items-center">
      <div className="max-w-7xl mx-auto text-center w-full">
        <div className="mb-8 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Special Launch{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Limited time offer - Transform your productivity with AI agents at an unbeatable price
          </p>
        </div>

        <div className="max-w-lg mx-auto scroll-animate">
          <div className="group bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-2 border-purple-500/50 rounded-3xl p-6 backdrop-blur-sm hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 relative overflow-visible">
            {/* Popular Badge */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                🔥 LIMITED TIME OFFER
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-bold mb-3">Complete AI Mastery Program</h3>
              
              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <span className="text-2xl text-gray-400 line-through">₹10,000</span>
                  <span className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    ₹2,000
                  </span>
                </div>
                <p className="text-gray-400">+ applicable taxes</p>
                <p className="text-purple-400 font-medium mt-2">Save 80% - Early Bird Special!</p>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6 text-left">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-1 flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-purple-500/20">
                <div className="text-center">
                  <Clock className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-xl font-bold">8 Hours</div>
                  <div className="text-xs text-gray-400">Total Duration</div>
                </div>
                <div className="text-center">
                  <Users className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                  <div className="text-xl font-bold">Limited</div>
                  <div className="text-xs text-gray-400">Seats Available</div>
                </div>
                <div className="text-center">
                  <Zap className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-xl font-bold">7 Agents</div>
                  <div className="text-xs text-gray-400">Complete Build</div>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="https://rzp.io/rzp/02YWmrZ"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex justify-center items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 group-hover:animate-pulse"
              >
                Register Now - Secure Your Spot!
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;