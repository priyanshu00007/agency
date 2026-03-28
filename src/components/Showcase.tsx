import React, { useState } from 'react';
import { Play, Eye, Heart, Star, TrendingUp } from 'lucide-react';

const Showcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Visualizations', icon: '🎨' },
    { id: 'trending', name: 'Trending', icon: '🔥' },
    { id: 'classic', name: 'Classic', icon: '📊' },
    { id: 'experimental', name: 'Experimental', icon: '🧪' },
    { id: 'community', name: 'Community Picks', icon: '👥' }
  ];

  const showcaseItems = [
    {
      id: 1,
      title: 'Neon Dreams',
      category: 'trending',
      author: 'AlexWave',
      plays: '2.3M',
      likes: '145K',
      rating: 4.9,
      thumbnail: 'gradient-to-br from-pink-500 to-purple-600',
      duration: '3:24',
      featured: true
    },
    {
      id: 2,
      title: 'Cosmic Journey',
      category: 'experimental',
      author: 'SpaceViz',
      plays: '1.8M',
      likes: '98K',
      rating: 4.8,
      thumbnail: 'gradient-to-br from-blue-500 to-indigo-600',
      duration: '4:15'
    },
    {
      id: 3,
      title: 'Retro Wave',
      category: 'classic',
      author: '80sMaster',
      plays: '3.1M',
      likes: '201K',
      rating: 4.9,
      thumbnail: 'gradient-to-br from-orange-500 to-pink-600',
      duration: '2:48',
      featured: true
    },
    {
      id: 4,
      title: 'Quantum Fields',
      category: 'experimental',
      author: 'SciFiViz',
      plays: '890K',
      likes: '67K',
      rating: 4.7,
      thumbnail: 'gradient-to-br from-green-500 to-teal-600',
      duration: '5:02'
    },
    {
      id: 5,
      title: 'Minimal Pulse',
      category: 'classic',
      author: 'CleanViz',
      plays: '1.2M',
      likes: '89K',
      rating: 4.6,
      thumbnail: 'gradient-to-br from-gray-600 to-gray-800',
      duration: '3:36'
    },
    {
      id: 6,
      title: 'Acid Trip',
      category: 'community',
      author: 'PsyUser',
      plays: '567K',
      likes: '45K',
      rating: 4.8,
      thumbnail: 'gradient-to-br from-yellow-500 to-red-600',
      duration: '4:20'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? showcaseItems 
    : showcaseItems.filter(item => item.category === activeCategory);

  return (
    <section id="showcase" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-600/10 blur-3xl rounded-full" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-600/10 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-semibold text-indigo-300">Visual Showcase</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Explore Amazing
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Visualizations
            </span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Discover stunning audio-visual experiences created by our community. From classic equalizers to experimental particle systems.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
              }`}
            >
              <span>{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-[1.02]"
            >
              {/* Featured Badge */}
              {item.featured && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-bold text-white">
                  ⭐ Featured
                </div>
              )}

              {/* Thumbnail */}
              <div className={`aspect-video bg-gradient-to-br ${item.thumbnail} relative overflow-hidden`}>
                {/* Overlay Pattern */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_24%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.1)_75%,rgba(255,255,255,0.1)_76%,transparent_77%,transparent)] bg-[size:20px_20px]" />
                  </div>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 border border-white/30">
                    <Play className="w-8 h-8 text-white fill-current ml-1" />
                  </button>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs text-white">
                  {item.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4">by {item.author}</p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-gray-400">
                      <TrendingUp className="w-4 h-4" />
                      <span>{item.plays}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                      <Heart className="w-4 h-4" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-white font-medium">{item.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full font-semibold text-white hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25">
            Load More Visualizations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
