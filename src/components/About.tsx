import React from 'react';
import { Brain, Zap, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 scroll-animate">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                About the{' '}
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Program
                </span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Discover the power of AI automation in this intensive 8-hour training program. Learn to build intelligent agents that will revolutionize your workflow, boost productivity, and give you the competitive edge in today's AI-driven world.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
                <Brain className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Smart Learning</h3>
                <p className="text-gray-400 text-sm">Hands-on approach with real-world applications</p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
                <Zap className="w-8 h-8 text-pink-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Fast Results</h3>
                <p className="text-gray-400 text-sm">See immediate impact on your productivity</p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300">
                <Target className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Practical Focus</h3>
                <p className="text-gray-400 text-sm">Build agents you can use immediately</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative scroll-animate">
            <div className="relative mx-auto w-full max-w-lg rounded-3xl overflow-hidden border border-purple-500/20 bg-gradient-to-br from-purple-600/10 to-pink-600/10">
              <img
                src="/images/ai-workflow-automation.png"
                alt="AI Workflow Automation"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;