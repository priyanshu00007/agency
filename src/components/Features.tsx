import React from 'react';
import { Zap, Shield, Globe, Palette, Cpu, Users, Sparkles, Infinity } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Lightning-fast audio analysis with sub-millisecond latency for perfect synchronization.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Palette,
      title: '60+ Visualizer Modes',
      description: 'From classic equalizers to experimental particle systems, find your perfect visual style.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Cpu,
      title: 'AI-Powered Enhancement',
      description: 'Smart algorithms that learn from your music to create unique, responsive visualizations.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your audio never leaves your device. All processing happens locally for complete privacy.',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Join 100,000+ creators worldwide sharing templates and inspiring new visual experiences.',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Users,
      title: 'Collaborative Creation',
      description: 'Work together in real-time with team members to create stunning visual performances.',
      gradient: 'from-red-500 to-pink-500'
    }
  ];

  const stats = [
    { value: '99.9%', label: 'Uptime', icon: Infinity },
    { value: '<1ms', label: 'Latency', icon: Zap },
    { value: '4K', label: 'Max Resolution', icon: Sparkles },
    { value: '50+', label: 'Audio Formats', icon: Globe }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-[#050505] to-[#0a0a0a] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-600/5 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-600/5 blur-3xl rounded-full animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-300">Powerful Features</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Everything You Need
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              to Create Magic
            </span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Professional-grade tools and cutting-edge technology designed for creators who demand the best.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                <stat.icon className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-[1.02] hover:bg-white/10"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className={`w-16 h-16 mb-6 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Performance Section */}
        <div className="mt-20 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 rounded-3xl p-12 backdrop-blur-xl border border-white/10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Performance That Impresses</h3>
            <p className="text-gray-400 text-lg">Built for professionals, optimized for everyone</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 mb-2">
                60 FPS
              </div>
              <p className="text-gray-400">Smooth real-time rendering</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
                WebGPU
              </div>
              <p className="text-gray-400">Next-gen graphics acceleration</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                4K HDR
              </div>
              <p className="text-gray-400">Ultra-high definition output</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
