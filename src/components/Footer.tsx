import React from 'react';
import { Bot, Mail, Phone, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-purple-500/20 bg-gradient-to-b from-transparent to-purple-900/10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-7 h-7 text-purple-400" />
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">AI Masters</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Build smart AI agents and automate your workflow with hands-on training.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Explore</h4>
            <nav className="flex flex-col gap-2 text-gray-400 text-sm">
              <a href="#about" className="hover:text-purple-300">About</a>
              <a href="#learning" className="hover:text-purple-300">Learning</a>
              <a href="#trainer" className="hover:text-purple-300">Trainer</a>
              <a href="#pricing" className="hover:text-purple-300">Pricing</a>
              <a href="#schedule" className="hover:text-purple-300">Schedule</a>
              <a href="#contact" className="hover:text-purple-300">Contact</a>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-2 00 mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <a href="mailto:support@lwindia.com" className="inline-flex items-center gap-2 hover:text-purple-300">
                <Mail className="w-4 h-4" /> support@lwindia.com
              </a>
              <a href="https://wa.me/919772201449" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-purple-300">
                <Phone className="w-4 h-4" /> +91 9772201449
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Follow</h4>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://www.linkedin.com/company/linuxworld-informatics-pvt-ltd/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-purple-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@linuxworldindia" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-purple-300">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/linuxworld.india/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-purple-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-purple-500/10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} AI Masters. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer; 