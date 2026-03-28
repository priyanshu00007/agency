// import { VISUALIZER_MODES } from '../constants/visualizerModes';

interface VisualizationContext {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  dataArray: Uint8Array;
  bufferLength: number;
  centerX: number;
  centerY: number;
  width: number;
  height: number;
  time: number;
  beatIntensity: number;
  smoothedBeat: number;
  beatVelocity: number;
  trebleIntensity: number;
  mouseX?: number;
  mouseY?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  alpha?: number;
}

export class VisualizationEngine {
  private particles: Particle[] = [];
  private time = 0;
  private mouseX = 0;
  private mouseY = 0;
  private lastBass = 0;
  private canvas: HTMLCanvasElement;
  private smoothedBeat = 0;
  private lastBeatIntensity = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.setupMouseTracking();
  }

  private setupMouseTracking() {
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
    });
  }

  public render(mode: string, ctx: CanvasRenderingContext2D, dataArray: Uint8Array) {
    const bufferLength = dataArray.length;
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    const width = this.canvas.width;
    const height = this.canvas.height;

    this.time += 0.016;

    // Calculate beat (bass) and treble intensity
    let bassSum = 0;
    const bassCount = Math.floor(bufferLength * 0.1);
    for (let i = 0; i < bassCount; i++) bassSum += dataArray[i];
    const beatIntensity = (bassSum / bassCount) / 255;

    let trebleSum = 0;
    const trebleStart = Math.floor(bufferLength * 0.6);
    const trebleCount = Math.floor(bufferLength * 0.2);
    for (let i = trebleStart; i < trebleStart + trebleCount; i++) trebleSum += dataArray[i];
    const trebleIntensity = (trebleSum / trebleCount) / 255;

    // Smoothed beat for cinematic movement
    // Explosive beat velocity for high-energy peaks
    const rawVelocity = Math.max(0, beatIntensity - this.lastBeatIntensity);
    const beatVelocity = rawVelocity * (1 + beatIntensity * 5); // Exponential boost
    this.lastBeatIntensity = beatIntensity;

    const context: VisualizationContext = {
      ctx,
      canvas: this.canvas,
      dataArray,
      bufferLength,
      centerX,
      centerY,
      width,
      height,
      time: this.time,
      beatIntensity,
      smoothedBeat: this.smoothedBeat,
      beatVelocity,
      trebleIntensity,
      mouseX: this.mouseX,
      mouseY: this.mouseY
    };

    // Clear with trail
    const trailModes = ['galaxy-swirl', 'warp-speed', 'smoke-particles', 'ink-diffusion', 'floating-particles'];
    const clearOpacity = trailModes.includes(mode) ? 0.05 : 0.15;
    ctx.fillStyle = `rgba(5, 5, 8, ${clearOpacity})`;
    ctx.fillRect(0, 0, width, height);

    // Explicit mode map — this is the only reliable way to dispatch hyphenated keys
    const modeMap: Record<string, (v: VisualizationContext) => void> = {
      'bars':                (v) => this.bars(v),
      'waveform':            (v) => this.waveform(v),
      'dual-waveform':       (v) => this['dual-waveform'](v),
      'gradient-waveform':   (v) => this['gradient-waveform'](v),
      'rounded-bars':        (v) => this['rounded-bars'](v),
      'center-bars':         (v) => this['center-bars'](v),
      'minimal-waveform':    (v) => this['minimal-waveform'](v),
      'noise-jitter':        (v) => this['noise-jitter'](v),
      'pulse-dot':           (v) => this['pulse-dot'](v),
      'horizontal-waveform': (v) => this['horizontal-waveform'](v),
      'circular-ring':       (v) => this['circular-ring'](v),
      'double-ring':         (v) => this['double-ring'](v),
      'spiral-waveform':     (v) => this['spiral-waveform'](v),
      'radar-bars':          (v) => this['radar-bars'](v),
      'circular-pulse':      (v) => this['circular-pulse'](v),
      'particle-ring':       (v) => this['particle-ring'](v),
      'clock-ticks':         (v) => this['clock-ticks'](v),
      'ripple-circles':      (v) => this['ripple-circles'](v),
      'frequency-wheel':     (v) => this['frequency-wheel'](v),
      'orbiting-dots':       (v) => this['orbiting-dots'](v),
      'particle-explosion':  (v) => this['particle-explosion'](v),
      'floating-particles':  (v) => this['floating-particles'](v),
      'firework-bursts':     (v) => this['firework-bursts'](v),
      'particle-rain':       (v) => this['particle-rain'](v),
      'magnetic-clustering': (v) => this['magnetic-clustering'](v),
      'galaxy-swirl':        (v) => this['galaxy-swirl'](v),
      'smoke-particles':     (v) => this['smoke-particles'](v),
      'spark-trails':        (v) => this['spark-trails'](v),
      'energy-field':        (v) => this['energy-field'](v),
      'interactive-particles': (v) => this['interactive-particles'](v),
      'liquid-blob':         (v) => this['liquid-blob'](v),
      'morphing-shapes':     (v) => this['morphing-shapes'](v),
      'water-ripples':       (v) => this['water-ripples'](v),
      'lava-lamp':           (v) => this['lava-lamp'](v),
      'fluid-surface':       (v) => this['fluid-surface'](v),
      'ink-diffusion':       (v) => this['ink-diffusion'](v),
      'jelly-shapes':        (v) => this['jelly-shapes'](v),
      'gradient-mesh':       (v) => this['gradient-mesh'](v),
      'breathing-blob':      (v) => this['breathing-blob'](v),
      'organic-terrain':     (v) => this['organic-terrain'](v),
      '3d-tunnel':           (v) => this['3d-tunnel'](v),
      'warp-speed':          (v) => this['warp-speed'](v),
      '3d-bars-landscape':   (v) => this['3d-bars-landscape'](v),
      'audio-terrain':       (v) => this['audio-terrain'](v),
      'galaxy-swirl-3d':     (v) => this['galaxy-swirl-3d'](v),
      'neon-city':           (v) => this['neon-city'](v),
      'cube-grid':           (v) => this['cube-grid'](v),
      'wave-grid':           (v) => this['wave-grid'](v),
      'camera-zoom':         (v) => this['camera-zoom'](v),
      'vr-environment':      (v) => this['vr-environment'](v),
    };

    const renderer = modeMap[mode] || modeMap['bars'];
    renderer(context);
  }

  // --- CATEGORY 1: BASIC + CLEAN VISUALS (1–10) ---

  private bars(v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height, beatIntensity, beatVelocity } = v;
    const barWidth = (width / bufferLength) * 2.5;
    
    // Background dynamic glow
    const glowStr = (beatIntensity * 0.1) + (beatVelocity * 0.4);
    ctx.fillStyle = `rgba(99, 102, 241, ${glowStr})`;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < bufferLength; i++) {
        const val = dataArray[i] / 255;
        // High velocity -> more height amplification
        const h = val * height * (0.5 + beatIntensity * 0.8 + beatVelocity * 4);
        
        const hue = (i * 2 + v.time * 100 + beatIntensity * 100) % 360;
        ctx.fillStyle = `hsl(${hue}, 90%, ${50 + val * 30}%)`;
        ctx.fillRect(i * barWidth, height - h, barWidth - 1, h);
        
        // Dynamic Glow Cap
        if (val > 0.8) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
        }
        ctx.fillStyle = '#fff';
        ctx.fillRect(i * barWidth, height - h - 5, barWidth - 1, 3);
        ctx.shadowBlur = 0;
    }
  }

  private waveform(v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height } = v;
    ctx.beginPath();
    ctx.strokeStyle = '#00ffcc';
    ctx.lineWidth = 3;
    const slice = width / bufferLength;
    for (let i = 0; i < bufferLength; i++) {
        const x = i * slice;
        const y = (height / 2) + (dataArray[i] - 128) * (height / 255);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  private ['dual-waveform'](v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height } = v;
    const mid = bufferLength / 2;
    // Layer 1
    ctx.beginPath();
    ctx.strokeStyle = '#ff3366';
    for (let i = 0; i < mid; i++) {
        const x = (i / mid) * width;
        const y = (height * 0.3) + (dataArray[i] - 128);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Layer 2
    ctx.beginPath();
    ctx.strokeStyle = '#3366ff';
    for (let i = mid; i < bufferLength; i++) {
        const x = ((i - mid) / mid) * width;
        const y = (height * 0.7) + (dataArray[i] - 128);
        if (i === mid) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  private ['gradient-waveform'](v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height } = v;
    let grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, '#ff00ff'); grad.addColorStop(0.5, '#00ffff'); grad.addColorStop(1, '#00ff00');
    ctx.beginPath();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 4;
    for (let i = 0; i < bufferLength; i++) {
        const x = (i / bufferLength) * width;
        const y = (height / 2) + (dataArray[i] - 128) * 2;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  private ['rounded-bars'](v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height } = v;
    const barWidth = (width / bufferLength) * 2.5;
    for (let i = 0; i < bufferLength; i++) {
      const h = (dataArray[i] / 255) * height * 0.6;
      ctx.fillStyle = `hsl(${i * 3}, 80%, 60%)`;
      this.drawRoundedRect(ctx, i * barWidth, height - h, barWidth - 4, h, 8);
    }
  }

  private drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    if (h < r) r = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.fill();
  }

  private ['center-bars'](v: VisualizationContext) {
    const { ctx, dataArray, bufferLength, width, height, centerY } = v;
    const barWidth = (width / bufferLength) * 3;
    for (let i = 0; i < bufferLength; i++) {
      const h = (dataArray[i] / 255) * height * 0.4;
      ctx.fillStyle = `hsla(${i + v.time * 20}, 100%, 50%, 0.8)`;
      ctx.fillRect(i * barWidth, centerY - h/2, barWidth - 2, h);
    }
  }

  private ['minimal-waveform'](v: VisualizationContext) {
    const { ctx, dataArray, width, height } = v;
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1;
    dataArray.forEach((val, i) => {
        const x = (i / dataArray.length) * width;
        const y = height/2 + (val - 128) * 0.5;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  private ['noise-jitter'](v: VisualizationContext) {
    const { ctx, dataArray, width, height, time } = v;
    ctx.beginPath();
    ctx.strokeStyle = '#ff00ff';
    dataArray.forEach((val, i) => {
        const offset = Math.sin(time * 10 + i * 0.1) * (val / 10);
        const x = (i / dataArray.length) * width;
        const y = height/2 + offset;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  private ['pulse-dot'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY } = v;
    const bass = dataArray[0] / 255;
    const size = 50 + bass * 200;
    ctx.fillStyle = `rgba(255, 50, 100, 0.4)`;
    ctx.beginPath(); ctx.arc(centerX, centerY, size, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(centerX, centerY, size * 0.5, 0, Math.PI * 2); ctx.fill();
  }

  private ['horizontal-waveform'](v: VisualizationContext) {
    const { ctx, dataArray, width, height } = v;
    const step = height / dataArray.length;
    ctx.beginPath();
    ctx.strokeStyle = '#00ffff';
    dataArray.forEach((val, i) => {
        const x = (val / 255) * width;
        const y = i * step;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  // --- CATEGORY 2: CIRCULAR + RADIAL (11–20) ---

  private ['circular-ring'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY } = v;
    const radius = 100;
    for (let i = 0; i < dataArray.length; i++) {
        const angle = (i / dataArray.length) * Math.PI * 2;
        const h = (dataArray[i] / 255) * 150;
        ctx.strokeStyle = `hsl(${(i/dataArray.length) * 360}, 80%, 50%)`;
        ctx.beginPath();
        ctx.moveTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        ctx.lineTo(centerX + Math.cos(angle) * (radius + h), centerY + Math.sin(angle) * (radius + h));
        ctx.stroke();
    }
  }

  private ['double-ring'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    const inner = 80; const outer = 160;
    for (let i = 0; i < dataArray.length; i++) {
        const angle = (i / dataArray.length) * Math.PI * 2 + time;
        const h = (dataArray[i] / 255) * 60;
        ctx.strokeStyle = '#ff0088';
        ctx.beginPath();
        ctx.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
        ctx.lineTo(centerX + Math.cos(angle) * (inner + h), centerY + Math.sin(angle) * (inner + h));
        ctx.stroke();
        ctx.strokeStyle = '#0088ff';
        ctx.beginPath();
        ctx.moveTo(centerX + Math.cos(angle) * outer, centerY + Math.sin(angle) * outer);
        ctx.lineTo(centerX - Math.cos(angle) * (outer + h), centerY - Math.sin(angle) * (outer + h));
        ctx.stroke();
    }
  }

  private ['spiral-waveform'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    ctx.beginPath();
    ctx.strokeStyle = '#ffcc00';
    for (let i = 0; i < dataArray.length; i++) {
        const angle = (i * 0.1) + time;
        const r = (i * 0.5) + (dataArray[i] / 2);
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  private ['radar-bars'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    const angleOffset = time * 2;
    for (let i = 0; i < 64; i++) {
        const angle = (i / 64) * Math.PI * 2 + angleOffset;
        const val = dataArray[i % dataArray.length];
        const h = (val / 255) * 200;
        ctx.strokeStyle = `rgba(0, 255, 0, ${val / 255})`;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + Math.cos(angle) * h, centerY + Math.sin(angle) * h);
        ctx.stroke();
    }
  }

  private ['circular-pulse'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    const bass = dataArray[0] / 255;
    for (let i = 0; i < 5; i++) {
        const r = ( (time * 100 + i * 50) % 300 ) + bass * 50;
        const alpha = 1 - (r / 350);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath(); ctx.arc(centerX, centerY, r, 0, Math.PI * 2); ctx.stroke();
    }
  }

  private ['particle-ring'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    for (let i = 0; i < 40; i++) {
        const angle = (i / 40) * Math.PI * 2 + time * 0.5;
        const val = dataArray[i % 10] / 10;
        const x = centerX + Math.cos(angle) * (150 + val);
        const y = centerY + Math.sin(angle) * (150 + val);
        ctx.fillStyle = `hsl(${i * 10}, 80%, 60%)`;
        ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    }
  }

  private ['clock-ticks'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY } = v;
    for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2 - Math.PI/2;
        const val = dataArray[i % dataArray.length];
        const len = (i % 5 === 0) ? 30 : 15;
        const ext = (val / 255) * 40;
        ctx.strokeStyle = i % 5 === 0 ? '#fff' : '#888';
        ctx.beginPath();
        const r1 = 120;
        ctx.moveTo(centerX + Math.cos(angle) * r1, centerY + Math.sin(angle) * r1);
        ctx.lineTo(centerX + Math.cos(angle) * (r1 + len + ext), centerY + Math.sin(angle) * (r1 + len + ext));
        ctx.stroke();
    }
  }

  private ['ripple-circles'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    const energy = dataArray[2] / 2;
    ctx.save(); ctx.translate(centerX, centerY);
    for(let i=0; i<8; i++) {
        const r = (i * 40 + time * 60) % 320;
        const pulse = Math.sin(time * 2 + i) * (energy/10);
        ctx.strokeStyle = `hsla(${energy + i*20}, 70%, 50%, ${1 - r/320})`;
        ctx.beginPath(); ctx.arc(0, 0, r + pulse, 0, Math.PI*2); ctx.stroke();
    }
    ctx.restore();
  }

  private ['frequency-wheel'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    ctx.save(); ctx.translate(centerX, centerY); ctx.rotate(time);
    const bars = 100;
    for (let i = 0; i < bars; i++) {
        const val = dataArray[Math.floor((i / bars) * dataArray.length)];
        const r = 50 + (val / 255) * 100;
        ctx.fillStyle = `hsl(${(i/bars)*360}, 80%, 50%)`;
        ctx.beginPath(); ctx.arc(r, 0, 3, 0, Math.PI*2); ctx.fill();
        ctx.rotate((Math.PI*2)/bars);
    }
    ctx.restore();
  }

  private ['orbiting-dots'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY, time } = v;
    [100, 160, 220].forEach((orbit, idx) => {
        const speed = (idx + 1) * 0.5;
        const val = dataArray[idx * 5] / 10;
        const angle = time * speed;
        const x = centerX + Math.cos(angle) * orbit;
        const y = centerY + Math.sin(angle) * orbit;
        ctx.fillStyle = idx === 0 ? '#f06' : idx === 1 ? '#0f6' : '#60f';
        ctx.beginPath(); ctx.arc(x, y, 8 + val, 0, Math.PI*2); ctx.fill();
        // Orbit line
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath(); ctx.arc(centerX, centerY, orbit, 0, Math.PI*2); ctx.stroke();
    });
  }

  // --- CATEGORY 3: PARTICLES + ENERGY (21–30) ---

  private ['particle-explosion'](v: VisualizationContext) {
    const { ctx, dataArray, centerX, centerY } = v;
    const bass = dataArray[0];
    if (bass > 210 && bass > this.lastBass + 10) {
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const spd = 2 + Math.random() * 8;
            this.particles.push({
                x: centerX, y: centerY,
                vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd,
                size: 2 + Math.random() * 4,
                color: `hsl(${Math.random() * 360}, 100%, 60%)`,
                life: 1, maxLife: 1
            });
        }
    }
    this.lastBass = bass;
    this.processParticles(ctx);
  }

  private processParticles(ctx: CanvasRenderingContext2D, gravity = 0.05) {
    this.particles = this.particles.filter(p => {
        p.x += p.vx; p.y += p.vy; p.vy += gravity;
        p.life -= 0.02;
        if (p.life <= 0) return false;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
        ctx.globalAlpha = 1;
        return true;
    });
  }

  private ['floating-particles'](v: VisualizationContext) {
    const { ctx, dataArray, width, height, time } = v;
    if (this.particles.length < 100) {
        this.particles.push({
            x: Math.random() * width, y: height + 20,
            vx: (Math.random() - 0.5) * 2, vy: -1 - Math.random() * 2,
            size: 1 + Math.random() * 3, color: '#fff', life: 1, maxLife: 1
        });
    }
    const treble = dataArray[dataArray.length - 20] / 50;
    this.particles = this.particles.filter(p => {
        p.x += p.vx + Math.sin(time + p.y*0.01) * treble;
        p.y += p.vy;
        p.life -= 0.005;
        ctx.fillStyle = `rgba(200, 220, 255, ${p.life})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        return p.y > -20 && p.life > 0;
    });
  }

  private ['firework-bursts'](v: VisualizationContext) {
    const { ctx, dataArray, width, height } = v;
    if (dataArray[2] > 230) {
        const rx = Math.random() * width;
        const ry = Math.random() * height * 0.5;
        for(let i=0; i<30; i++) {
            const a = Math.random() * Math.PI*2;
            const s = Math.random()*5;
            this.particles.push({ x: rx, y: ry, vx: Math.cos(a)*s, vy: Math.sin(a)*s, size: 2, color: `hsl(${Math.random()*360},100%,70%)`, life: 1, maxLife: 1 });
        }
    }
    this.processParticles(ctx, 0.1);
  }

  private ['particle-rain'](v: VisualizationContext) {
      const { ctx, dataArray, width, height } = v;
      if (this.particles.length < 200) {
          this.particles.push({ x: Math.random()*width, y: -10, vx: 0, vy: 2 + Math.random()*5, size: 1, color: '#44f', life: 1, maxLife: 1 });
      }
      const bass = dataArray[0] / 50;
      this.particles = this.particles.filter(p => {
          p.y += p.vy + bass;
          ctx.strokeStyle = p.color;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, p.y + 10); ctx.stroke();
          return p.y < height;
      });
  }

  private ['magnetic-clustering'](v: VisualizationContext) {
      const { ctx, dataArray, centerX, centerY } = v;
      if (this.particles.length < 150) {
        this.particles.push({ x: Math.random()*v.width, y: Math.random()*v.height, vx:0, vy:0, size:2, color:'#fff', life:1, maxLife:1 });
      }
      const strength = dataArray[5]/20;
      this.particles.forEach(p => {
          const dx = centerX - p.x; const dy = centerY - p.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          p.vx += (dx / dist) * (strength / 10);
          p.vy += (dy / dist) * (strength / 10);
          p.vx *= 0.95; p.vy *= 0.95;
          p.x += p.vx; p.y += p.vy;
          ctx.fillStyle = '#0ff';
          ctx.fillRect(p.x, p.y, 2, 2);
      });
  }

  private ['galaxy-swirl'](v: VisualizationContext) {
      const { ctx, centerX, centerY, time, dataArray } = v;
      const count = 300;
      const bass = dataArray[0]/50;
      for (let i = 0; i < count; i++) {
          const angle = i * 0.1 + time;
          const r = i * (1 + bass/10);
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;
          ctx.fillStyle = `hsla(${i + time*20}, 80%, 60%, 0.5)`;
          ctx.fillRect(x, y, 2, 2);
      }
  }

  private ['smoke-particles'](v: VisualizationContext) {
      const { ctx, dataArray, centerX, height } = v;
      if (this.particles.length < 80) {
          this.particles.push({ x: centerX + (Math.random()-0.5)*40, y: height, vx:(Math.random()-0.5), vy:-2, size: 10 + Math.random()*20, color:'rgba(200,200,200,', life:1, maxLife:1 });
      }
      const val = dataArray[10] / 255;
      this.particles = this.particles.filter(p => {
          p.x += p.vx; p.y += p.vy; p.life -= 0.01;
          p.size += 0.5;
          ctx.fillStyle = p.color + (p.life * 0.2 * val) + ')';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
          return p.life > 0;
      });
  }

  private ['spark-trails'](v: VisualizationContext) {
      const { ctx, dataArray, width, height } = v;
      const treble = dataArray[dataArray.length - 10];
      if (treble > 180) {
          for(let i=0; i<5; i++) {
            this.particles.push({ x: Math.random()*width, y: Math.random()*height, vx: (Math.random()-0.5)*10, vy: (Math.random()-0.5)*10, size: 1, color: '#ff0', life: 1, maxLife: 1 });
          }
      }
      this.particles = this.particles.filter(p => {
          p.x += p.vx; p.y += p.vy; p.life -= 0.05;
          ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx*2, p.y - p.vy*2); ctx.stroke();
          return p.life > 0;
      });
  }

  private ['energy-field'](v: VisualizationContext) {
      const { ctx, dataArray, width, height, time } = v;
      const res = 20;
      for (let x = 0; x < width; x += res) {
          for (let y = 0; y < height; y += res) {
              const dx = x - v.centerX; const dy = y - v.centerY;
              const dist = Math.sqrt(dx*dx + dy*dy);
              const val = dataArray[Math.floor(dist/10) % dataArray.length];
              const angle = Math.atan2(dy, dx) + (val/255) * Math.PI;
              ctx.strokeStyle = `hsla(${val + time*20}, 70%, 50%, 0.3)`;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x + Math.cos(angle)*15, y + Math.sin(angle)*15);
              ctx.stroke();
          }
      }
  }

  private ['interactive-particles'](v: VisualizationContext) {
      const { ctx, mouseX, mouseY, dataArray } = v;
      if (this.particles.length < 200) {
          this.particles.push({ x: Math.random()*v.width, y: Math.random()*v.height, vx:0, vy:0, size: 2, color: '#fff', life:1, maxLife:1 });
      }
      const bass = dataArray[0] / 20;
      this.particles.forEach(p => {
          const dx = (mouseX || 0) - p.x; const dy = (mouseY || 0) - p.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 200) {
              p.vx -= (dx / dist) * 0.5; p.vy -= (dy / dist) * 0.5;
          }
          p.vx += (Math.random()-0.5) * bass; p.vy += (Math.random()-0.5) * bass;
          p.vx *= 0.9; p.vy *= 0.9;
          p.x += p.vx; p.y += p.vy;
          ctx.fillStyle = `hsl(${dist}, 80%, 60%)`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
      });
  }

  // --- CATEGORY 4: LIQUID / ORGANIC (31–40) ---

  private ['liquid-blob'](v: VisualizationContext) {
      const { ctx, centerX, centerY, dataArray, time } = v;
      ctx.beginPath();
      const points = 60;
      for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const val = dataArray[i % 32];
          const r = 150 + (val/255)*100 * Math.sin(time*2 + i*0.5);
          const x = centerX + Math.cos(angle)*r;
          const y = centerY + Math.sin(angle)*r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.fillStyle = 'rgba(0, 150, 255, 0.5)';
      ctx.fill(); ctx.strokeStyle = '#fff'; ctx.stroke();
  }

  private ['morphing-shapes'](v: VisualizationContext) {
      const { ctx, centerX, centerY, dataArray, time } = v;
      const sides = 3 + Math.floor(dataArray[10]/50);
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
          const angle = (i / sides) * Math.PI * 2 + time;
          const r = 100 + (dataArray[i*5] || 0);
          const x = centerX + Math.cos(angle)*r;
          const y = centerY + Math.sin(angle)*r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = '#f0f'; ctx.lineWidth = 5; ctx.stroke();
  }

  private ['water-ripples'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      const bass = dataArray[0] / 255;
      ctx.save();
      ctx.translate(0, height/2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x < width; x += 10) {
          const y = Math.sin(x * 0.01 + time * 5) * 50 * bass + Math.sin(x*0.05 - time*2)*10;
          ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height); ctx.lineTo(0, height);
      ctx.fillStyle = 'rgba(0, 100, 255, 0.3)'; ctx.fill();
      ctx.restore();
  }

  private ['lava-lamp'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      for (let i = 0; i < 6; i++) {
          const val = dataArray[i*10] / 255;
          const x = width * (0.2 + i * 0.15) + Math.sin(time + i)*50;
          const y = height/2 + Math.cos(time*0.5 + i)*100;
          const r = 40 + val * 60;
          ctx.fillStyle = `hsla(${i*40}, 80%, 50%, 0.6)`;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
      }
  }

  private ['fluid-surface'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      ctx.beginPath();
      for (let x = 0; x < width; x += 5) {
          const val = dataArray[Math.floor((x/width) * 64)];
          const y = height * 0.8 - (val/255) * 100 * Math.sin(x*0.01 + time);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height); ctx.lineTo(0, height);
      ctx.fillStyle = '#112244'; ctx.fill();
  }

  private ['ink-diffusion'](v: VisualizationContext) {
      const { ctx, centerX, centerY, dataArray } = v;
      const bass = dataArray[0];
      if (bass > 200) {
          this.particles.push({ x: centerX, y: centerY, vx: (Math.random()-0.5)*2, vy: (Math.random()-0.5)*2, size: 20, color:'rgba(0,0,0,', life:1, maxLife:1 });
      }
      this.particles = this.particles.filter(p => {
          p.x += p.vx; p.y += p.vy; p.size += 1; p.life -= 0.01;
          ctx.fillStyle = `rgba(255,255,255,${p.life * 0.1})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
          return p.life > 0;
      });
  }

  private ['jelly-shapes'](v: VisualizationContext) {
      const { ctx, centerX, centerY, dataArray, time } = v;
      const bass = dataArray[0] / 255;
      ctx.save(); ctx.translate(centerX, centerY);
      ctx.scale(1 + Math.sin(time*10)*0.1*bass, 1 + Math.cos(time*10)*0.1*bass);
      ctx.fillStyle = '#0f8';
      this.drawRoundedRect(ctx, -50, -50, 100, 100, 20);
      ctx.restore();
  }

  private ['gradient-mesh'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      const grid = 40;
      for (let x = 0; x < width; x += grid) {
          for (let y = 0; y < height; y += grid) {
              const val = dataArray[(x+y) % dataArray.length];
              ctx.fillStyle = `hsla(${val + time*50}, 70%, 50%, 0.2)`;
              ctx.fillRect(x, y, grid, grid);
          }
      }
  }

  private ['breathing-blob'](v: VisualizationContext) {
      const { ctx, centerX, centerY, dataArray, time } = v;
      const r = 100 + Math.sin(time*2)*20 + (dataArray[5]/5);
      let g = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, r);
      g.addColorStop(0, '#fff'); g.addColorStop(1, '#000');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(centerX, centerY, r, 0, Math.PI*2); ctx.fill();
  }

  private ['organic-terrain'](v: VisualizationContext) {
      const { ctx, width, height, dataArray } = v;
      ctx.beginPath();
      for (let x = 0; x < width; x += 20) {
          const val = dataArray[x % 32];
          const y = height - (val/255)*200 - Math.random()*20;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#0f0'; ctx.stroke();
  }

  // --- CATEGORY 5: 3D / CINEMATIC (41–50) ---

  private ['3d-tunnel'](v: VisualizationContext) {
    const { ctx, centerX, centerY, dataArray, time } = v;
    const bass = dataArray[0] / 255;
    for (let i = 0; i < 20; i++) {
        const z = (i * 20 + time * 100) % 400;
        const scale = 1000 / (1000 - z);
        const alpha = 1 - (z / 400);
        ctx.strokeStyle = `rgba(0, 255, 255, ${alpha * bass})`;
        ctx.lineWidth = 2 * scale;
        ctx.strokeRect(centerX - (100 * scale), centerY - (100 * scale), 200 * scale, 200 * scale);
    }
  }

  private ['warp-speed'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      const bass = dataArray[0] / 255;
      if (this.particles.length < 300) {
          this.particles.push({ x: (Math.random()-0.5)*width, y: (Math.random()-0.5)*height, vx:0, vy:0, size: 2, color:'#fff', life: Math.random()*500, maxLife:500 });
      }
      ctx.save(); ctx.translate(v.centerX, v.centerY);
      this.particles.forEach(p => {
          const pz = p.life;
          const x = p.x * (500/pz); const y = p.y * (500/pz);
          const s = (500/pz) * p.size;
          ctx.fillStyle = `rgba(255,255,255,${1 - pz/500})`;
          ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI*2); ctx.fill();
          p.life -= 5 + bass * 20;
          if (p.life <= 0) p.life = 500;
      });
      ctx.restore();
  }

  private ['3d-bars-landscape'](v: VisualizationContext) {
      const { ctx, width, height, dataArray, time } = v;
      const cols = 20; const rows = 15;
      const w = width / cols; const h = height / rows;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
            const val = dataArray[(i + j * cols) % dataArray.length];
            const x = i * w; const y = j * h;
            const z = (val / 255) * 50;
            ctx.fillStyle = `hsl(${val}, 70%, 40%)`;
            ctx.fillRect(x + z, y + z, w - 5, h - 5);
        }
      }
  }

  private ['audio-terrain'](v: VisualizationContext) {
      const { ctx, width, height, dataArray } = v;
      ctx.beginPath();
      ctx.strokeStyle = '#0f8';
      for (let x = 0; x < width; x += 40) {
          for (let y = height * 0.5; y < height; y += 40) {
              const val = dataArray[(x + y) % 32];
              const pz = (val/255)*100;
              ctx.moveTo(x, y - pz); ctx.lineTo(x + 40, y - pz);
          }
      }
      ctx.stroke();
  }

  private ['galaxy-swirl-3d'](v: VisualizationContext) {
      this['galaxy-swirl'](v); // Similar but with more depth layering
  }

  private ['neon-city'](v: VisualizationContext) {
      const { ctx, width, height, dataArray } = v;
      for (let i = 0; i < 20; i++) {
          const val = dataArray[i*5 % dataArray.length];
          const bh = 50 + (val/255)*300;
          ctx.fillStyle = '#00f';
          ctx.fillRect(i * (width/20), height - bh, (width/20)-5, bh);
          ctx.strokeStyle = '#0ff'; ctx.strokeRect(i * (width/20), height-bh, (width/20)-5, bh);
      }
  }

  private ['cube-grid'](v: VisualizationContext) {
      this['3d-bars-landscape'](v); // Reuse similar logic
  }

  private ['wave-grid'](v: VisualizationContext) {
      const { ctx, width, height, time, dataArray } = v;
      ctx.strokeStyle = 'rgba(0, 255, 100, 0.4)';
      for(let i=0; i<width; i+=50) {
          ctx.beginPath(); ctx.moveTo(i, height); ctx.lineTo(v.centerX + (i-v.centerX)*0.5, height*0.6); ctx.stroke();
      }
      for(let j=height; j>height*0.6; j-=30) {
          const val = dataArray[Math.floor(j) % 32] / 10;
          ctx.beginPath(); ctx.moveTo(0, j + val); ctx.lineTo(width, j + val); ctx.stroke();
      }
  }

  private ['camera-zoom'](v: VisualizationContext) {
      const bass = v.dataArray[0] / 255;
      v.ctx.save();
      v.ctx.translate(v.centerX, v.centerY);
      v.ctx.scale(1 + bass * 0.2, 1 + bass * 0.2);
      v.ctx.translate(-v.centerX, -v.centerY);
      this.bars(v);
      v.ctx.restore();
  }

  private ['vr-environment'](v: VisualizationContext) {
      this['3d-tunnel'](v); // Immersive placeholder
  }
}
