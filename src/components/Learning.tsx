import React from 'react';
import { Bot, MessageSquare, Calendar, FileText, Search, BarChart, Shield } from 'lucide-react';

const Learning: React.FC = () => {
  const agents = [
    {
      icon: MessageSquare,
      title: 'Customer Service Agent',
      description: 'Automated customer support with intelligent responses',
    },
    {
      icon: Calendar,
      title: 'Meeting Scheduler Agent',
      description: 'Smart calendar management and appointment booking',
    },
    {
      icon: FileText,
      title: 'Content Creation Agent',
      description: 'Generate high-quality content across multiple formats',
    },
    {
      icon: Search,
      title: 'Research & Analysis Agent',
      description: 'Intelligent data gathering and market research',
    },
    {
      icon: BarChart,
      title: 'Performance Analytics Agent',
      description: 'Automated reporting and data visualization',
    },
    {
      icon: Shield,
      title: 'Security Monitoring Agent',
      description: 'Proactive threat detection and response',
    },
    {
      icon: Bot,
      title: 'Personal Assistant Agent',
      description: 'Your all-in-one productivity companion',
    },
  ];

  const Card = (agent: typeof agents[number], index: number) => (
    <div
      key={index}
      className="group bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/40 hover:transform hover:scale-105 transition-all duration-300 scroll-animate"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <agent.icon className="w-8 h-8 text-purple-400" />
      </div>
      <h3 className="text-xl font-bold mb-4 group-hover:text-purple-300 transition-colors duration-300">
        {agent.title}
      </h3>
      <p className="text-gray-400 leading-relaxed">
        {agent.description}
      </p>
      <div className="mt-6 w-full h-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full overflow-hidden">
        <div className="w-0 h-full bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-1000 ease-out" />
      </div>
    </div>
  );

  return (
    <section id="learning" className="py-20 px-4 bg-gradient-to-b from-black to-purple-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What You'll{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Master
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Build 7 powerful AI agents that will transform how you work, automate repetitive tasks, and unlock new levels of productivity.
          </p>
        </div>

        {/* Mobile/Tablet layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden">
          {agents.map((agent, index) => Card(agent, index))}
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-8">
            {agents.slice(0, 4).map((agent, index) => Card(agent, index))}
          </div>
          <div className="mt-8 flex justify-center gap-8">
            {agents.slice(4).map((agent, i) => Card(agent, i + 4))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Learning;