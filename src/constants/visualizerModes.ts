export const VISUALIZER_MODES = [
  // CATEGORY 1: CLASSIC VERTICAL BARS AND WAVEFORMS (1-10)
  { id: 'bars', name: 'Classic Bars', category: 1, description: 'Classic vertical bars equalizer' },
  { id: 'waveform', name: 'Smooth Waveform', category: 1, description: 'Smooth continuous waveform line' },
  { id: 'dual-waveform', name: 'Dual Waveform', category: 1, description: 'Left/right channel separation' },
  { id: 'gradient-waveform', name: 'Gradient Waveform', category: 1, description: 'Colorful gradient waveform' },
  { id: 'rounded-bars', name: 'Rounded Bars', category: 1, description: 'Modern UI with rounded bars' },
  { id: 'center-bars', name: 'Center-Out Bars', category: 1, description: 'Mirror effect from center' },
  { id: 'minimal-waveform', name: 'Minimal Line', category: 1, description: 'Thin minimal waveform' },
  { id: 'noise-jitter', name: 'Noise Jitter', category: 1, description: 'Sound-reactive line jitter' },
  { id: 'pulse-dot', name: 'Pulse Dot', category: 1, description: 'Beat-reactive size pulse' },
  { id: 'horizontal-waveform', name: 'Horizontal Wave', category: 1, description: 'Horizontal progress waveform' },

  // CATEGORY 2: CIRCULAR + RADIAL (11-20)
  { id: 'circular-ring', name: 'Circular Ring', category: 2, description: 'Circular equalizer ring' },
  { id: 'double-ring', name: 'Double Ring', category: 2, description: 'Dual ring spectrum' },
  { id: 'spiral-waveform', name: 'Spiral Wave', category: 2, description: 'Spiral waveform' },
  { id: 'radar-bars', name: 'Radar Style', category: 2, description: 'Rotating radar bars' },
  { id: 'circular-pulse', name: 'Circular Pulse', category: 2, description: 'Radial pulse waves' },
  { id: 'particle-ring', name: 'Particle Ring', category: 2, description: 'Ring with particle edges' },
  { id: 'clock-ticks', name: 'Clock Ticks', category: 2, description: 'Clock-style visualization' },
  { id: 'ripple-circles', name: 'Ripple Circles', category: 2, description: 'Expanding ripple circles' },
  { id: 'frequency-wheel', name: 'Frequency Wheel', category: 2, description: 'Rotating frequency wheel' },
  { id: 'orbiting-dots', name: 'Orbiting Dots', category: 2, description: 'Beat-reactive orbiting dots' },

  // CATEGORY 3: PARTICLES + ENERGY (21-30)
  { id: 'particle-explosion', name: 'Particle Explosion', category: 3, description: 'Bass-reactive explosions' },
  { id: 'floating-particles', name: 'Floating Particles', category: 3, description: 'Treble-reactive particles' },
  { id: 'firework-bursts', name: 'Firework Bursts', category: 3, description: 'Beat-triggered fireworks' },
  { id: 'particle-rain', name: 'Particle Rain', category: 3, description: 'Rhythmic falling particles' },
  { id: 'magnetic-clustering', name: 'Magnetic Cluster', category: 3, description: 'Sound-reactive clustering' },
  { id: 'galaxy-swirl', name: 'Galaxy Swirl', category: 3, description: 'Galaxy-style particle swirl' },
  { id: 'smoke-particles', name: 'Smoke Particles', category: 3, description: 'Smoke-like particles' },
  { id: 'spark-trails', name: 'Spark Trails', category: 3, description: 'High frequency sparks' },
  { id: 'energy-field', name: 'Energy Field', category: 3, description: 'Wave particle field' },
  { id: 'interactive-particles', name: 'Interactive Particles', category: 3, description: 'Mouse + sound particles' },

  // CATEGORY 4: LIQUID / ORGANIC (31-40)
  { id: 'liquid-blob', name: 'Liquid Blob', category: 4, description: 'Beat-distorted liquid shape' },
  { id: 'morphing-shapes', name: 'Morphing Shapes', category: 4, description: 'Organic shape morphing' },
  { id: 'water-ripples', name: 'Water Ripples', category: 4, description: 'Water ripple effect' },
  { id: 'lava-lamp', name: 'Lava Lamp', category: 4, description: 'Lava lamp blobs' },
  { id: 'fluid-surface', name: 'Fluid Surface', category: 4, description: 'Fluid wave surface' },
  { id: 'ink-diffusion', name: 'Ink Diffusion', category: 4, description: 'Ink diffusion style' },
  { id: 'jelly-shapes', name: 'Jelly Shapes', category: 4, description: 'Bouncing jelly shapes' },
  { id: 'gradient-mesh', name: 'Gradient Mesh', category: 4, description: 'Sound-reactive gradients' },
  { id: 'breathing-blob', name: 'Breathing Blob', category: 4, description: 'Breathing blob UI' },
  { id: 'organic-terrain', name: 'Organic Terrain', category: 4, description: 'Noise-based terrain' },

  // CATEGORY 5: 3D / CINEMATIC (41-50)
  { id: '3d-tunnel', name: '3D Tunnel', category: 5, description: 'Beat-responsive tunnel' },
  { id: 'warp-speed', name: 'Warp Speed', category: 5, description: 'Flying through particles' },
  { id: '3d-bars-landscape', name: '3D Bars', category: 5, description: '3D bars landscape' },
  { id: 'audio-terrain', name: 'Audio Terrain', category: 5, description: 'Audio-reactive terrain' },
  { id: 'galaxy-swirl-3d', name: 'Galaxy 3D', category: 5, description: '3D galaxy swirl' },
  { id: 'neon-city', name: 'Neon City', category: 5, description: 'Music-reactive city' },
  { id: 'cube-grid', name: 'Cube Grid', category: 5, description: 'Bouncing cube grid' },
  { id: 'wave-grid', name: 'Wave Grid', category: 5, description: 'Sci-fi wave floor' },
  { id: 'camera-zoom', name: 'Camera Zoom', category: 5, description: 'Audio-reactive zoom' },
  { id: 'vr-environment', name: 'VR Environment', category: 5, description: 'Immersive environment' }
];

export const CATEGORIES = [
  { id: 1, name: 'Classic & Waveforms', icon: '📊' },
  { id: 2, name: 'Circular & Radial', icon: '⭕' },
  { id: 3, name: 'Particles & Energy', icon: '✨' },
  { id: 4, name: 'Liquid & Organic', icon: '🌊' },
  { id: 5, name: '3D & Cinematic', icon: '🌌' }
];
