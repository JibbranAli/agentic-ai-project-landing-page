import React from 'react';
import { Phone, Mail, Send, Lock, Shield, CreditCard, Zap } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-black to-purple-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Register{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Now
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Complete your registration instantly via Razorpay. If you need assistance, reach out using the contact options.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Quick Registration */}
          <div className="scroll-animate h-full">
            <div className="h-full bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Send className="w-6 h-6 text-purple-400" />
                Register Now
              </h3>

              {/* Feature chips */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm text-gray-200">
                  <Lock className="w-4 h-4 text-purple-300" /> Secure Razorpay
                </span>
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm text-gray-200">
                  <Zap className="w-4 h-4 text-pink-300" /> Fast checkout
                </span>
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm text-gray-200">
                  <CreditCard className="w-4 h-4 text-purple-300" /> UPI / Cards / Wallets
                </span>
              </div>

              <p className="text-gray-300 mb-6">
                Complete your registration instantly via Razorpay. If you need assistance, reach out using the contact options.
              </p>
              <a
                href="https://rzp.io/l/aimasters-register"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex justify-center items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
              >
                Pay & Register Now
              </a>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <Shield className="w-4 h-4" /> Encrypted & secure via Razorpay
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="scroll-animate h-full">
            <div className="h-full bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-6">Need Help?</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-300">Call for details</p>
                    <a href="https://wa.me/919772201449" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-purple-400 hover:text-purple-300 transition-colors duration-300">
                      +91 9772201449
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-purple-900/20 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-gray-300">Email us</p>
                    <a href="mailto:support@lwindia.com" className="text-lg font-medium text-pink-400 hover:text-pink-300 transition-colors duration-300">
                      support@lwindia.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;