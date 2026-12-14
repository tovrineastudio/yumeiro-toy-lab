/* ==========================================================================
   YUMEIRO TOY LAB Ver.3.4 — Procedural Multi-Layer Ambient Soundscape Engine
   3 Seamless 30-45s Ambient Soundscapes:
   - amb-lab           (36s loop): Cozy atelier warmth, soft clock pendulum, lantern air
   - amb-nature-breeze (40s loop): Gentle fantasy breeze, foliage whisper, distant light shimmer
   - amb-water-cavern  (38s loop): Water surface shimmer, soft cavern droplets, crystal hum
   Features regional mix weighting, smooth crossfade, independent volume control,
   and clean lifecycle teardown on mute / stop / background suspend.
   ========================================================================== */

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export const V34_AMBIENT_METADATA = Object.freeze({
  'amb-lab': {
    id: 'amb-lab',
    title: '工房の穏やかな生活音',
    loopSec: 36,
    usage: '星屑工房',
  },
  'amb-nature-breeze': {
    id: 'amb-nature-breeze',
    title: '幻想的な自然のそよ風',
    loopSec: 40,
    usage: 'こんぺいとうの森・マシュマロ雲海・月うさぎの花園',
  },
  'amb-water-cavern': {
    id: 'amb-water-cavern',
    title: '水辺と結晶の静かな響き',
    loopSec: 38,
    usage: 'ジュエルクリスタル洞窟・人魚のソーダ湖・忘れられた夢の遊園地',
  },
});

/**
 * Generate a seamlessly looping stereo textured noise buffer (30-45s) using
 * organic slow multi-sine modulation + crossfade seam blending so there is
 * NEVER a click, pop, or static white-noise fatigue.
 */
function buildSeamlessAmbientBuffer(ctx, kind, durationSec) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * durationSec);
  const crossfadeSamples = Math.floor(rate * 2.4);
  const totalGen = length + crossfadeSamples;
  const buf = ctx.createBuffer(2, length, rate);

  // Two-channel smoothed organic texture generation
  for (let ch = 0; ch < 2; ch++) {
    const tmp = new Float32Array(totalGen);
    let lp1 = 0;
    let lp2 = 0;
    let bpState = 0;
    const chPhase = ch === 0 ? 0 : 1.73;

    // Seeded deterministic PRNG per channel/kind for reproducible warm texture
    let seed = (kind.charCodeAt(4) * 7919 + ch * 104729 + 1337) >>> 0;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed / 0xffffffff) * 2 - 1;
    };

    for (let i = 0; i < totalGen; i++) {
      const t = i / rate;
      const w = rand();

      if (kind === 'amb-lab') {
        // Warm wooden room air (brown-pink tilt) + ultra-subtle hearth/lantern breathing
        lp1 += (w - lp1) * 0.018;
        lp2 += (lp1 - lp2) * 0.06;
        const hearthSwell = 0.72 + 0.28 * Math.sin(t * 0.42 + chPhase) * Math.cos(t * 0.19);
        // Tiny occasional soft ember warmth
        const emberGate = Math.abs(w) > 0.9985 ? (w * 0.18) : 0;
        bpState += (emberGate - bpState) * 0.14;
        tmp[i] = lp2 * 2.1 * hearthSwell + bpState * 0.65;
      } else if (kind === 'amb-nature-breeze') {
        // Soft breathing breeze + delicate leaf rustle envelope
        lp1 += (w - lp1) * 0.045;
        lp2 += (w - lp2) * 0.16;
        const breezeWave = 0.55 + 0.45 * Math.sin(t * 0.28 + chPhase) * Math.sin(t * 0.13 + 0.6);
        const foliageWave = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.52 + chPhase * 1.4), 2);
        const midBand = lp2 - lp1;
        tmp[i] = lp1 * 1.35 * breezeWave + midBand * 0.62 * foliageWave;
      } else {
        // amb-water-cavern: Smooth water-surface ripple + airy cavern hush
        lp1 += (w - lp1) * 0.025;
        lp2 += (w - lp2) * 0.12;
        const ripple = 0.62 + 0.38 * Math.sin(t * 0.36 + chPhase) * Math.cos(t * 0.23 + 0.4);
        const waterBand = lp2 - lp1;
        tmp[i] = lp1 * 1.45 + waterBand * 0.55 * ripple;
      }
    }

    // Equal-power overlap crossfade at loop seam so wrap-around is 100% seamless
    const out = buf.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      if (i < crossfadeSamples) {
        const u = i / crossfadeSamples;
        const fadeIn = Math.sin(u * Math.PI * 0.5);
        const fadeOut = Math.cos(u * Math.PI * 0.5);
        out[i] = tmp[i] * fadeIn + tmp[length + i] * fadeOut;
      } else {
        out[i] = tmp[i];
      }
    }
  }
  return buf;
}

/**
 * Compute regional sub-mix ratios so each area has a distinct ambient character
 * while keeping the 3 core ambient soundscape IDs clean and cohesive.
 */
function getRegionalMix(id, areaId, phase) {
  if (id === 'amb-lab') {
    const night = phase === 2;
    return {
      bedGain: night ? 0.34 : 0.42,
      bedCutoff: night ? 480 : 620,
      tickGain: night ? 0.036 : 0.048,
      hearthGain: night ? 0.038 : 0.03,
      shimmerGain: night ? 0.024 : 0.016,
    };
  }
  if (id === 'amb-nature-breeze') {
    if (areaId === 1) {
      // Marshmallow Cloud Sea: airier breeze, softer foliage, light sky shimmer
      return { bedGain: 0.44, windFreq: 520, leafFreq: 1650, leafGain: 0.18, shimmerGain: 0.034 };
    }
    if (areaId === 4) {
      // Moon Rabbit Garden: hushed nocturnal breeze + silver lunar shimmer
      return { bedGain: 0.36, windFreq: 400, leafFreq: 1350, leafGain: 0.22, shimmerGain: 0.038 };
    }
    // Area 0 Konpeito Forest (default): warm foliage whisper + meadow breeze
    return { bedGain: 0.42, windFreq: 440, leafFreq: 1850, leafGain: 0.32, shimmerGain: 0.028 };
  }
  // amb-water-cavern
  if (areaId === 2) {
    // Jewel Crystal Cavern: stronger crystal resonance & cavern droplets
    return { bedGain: 0.36, waterFreq: 460, dropRate: 0.72, crystalRate: 0.65, bubbleRate: 0.12 };
  }
  if (areaId === 3) {
    // Mermaid Soda Lake: gentle rippling water + effervescent soda bubbles
    return { bedGain: 0.46, waterFreq: 760, dropRate: 0.42, crystalRate: 0.2, bubbleRate: 0.78 };
  }
  // Area 5 Forgotten Dream Amusement Park (default fallback): hushed twilight echo + distant shimmer
  return { bedGain: 0.34, waterFreq: 520, dropRate: 0.35, crystalRate: 0.58, bubbleRate: 0.18 };
}

export class AmbientController {
  constructor() {
    this.ctx = null;
    this.ambientBus = null;
    this.reverbSend = null;
    this.buffers = new Map(); // id -> AudioBuffer
    this.active = null; // { id, areaId, phase, gain, bedSrc, filters, lfos, timer, tickPhase, stopped }
    this.desired = null; // { id, areaId, phase }
    this.pausedByHidden = false;
  }

  attach(ctx, ambientBus, reverbSend) {
    this.ctx = ctx;
    this.ambientBus = ambientBus;
    this.reverbSend = reverbSend;
  }

  _getBuffer(id) {
    if (!this.ctx) return null;
    if (!this.buffers.has(id)) {
      const meta = V34_AMBIENT_METADATA[id];
      if (!meta) return null;
      this.buffers.set(id, buildSeamlessAmbientBuffer(this.ctx, id, meta.loopSec));
    }
    return this.buffers.get(id);
  }

  setTarget(spec, enabled) {
    this.desired = spec && spec.id && V34_AMBIENT_METADATA[spec.id]
      ? { id: spec.id, areaId: spec.areaId ?? null, phase: spec.phase ?? 0 }
      : null;

    if (!this.ctx || !this.ambientBus) return;
    if (!enabled || !this.desired) {
      this.stop(0.45);
      return;
    }

    // If same ambient ID is already active, just smoothly adjust regional mix!
    if (this.active && !this.active.stopped && this.active.id === this.desired.id) {
      this.active.areaId = this.desired.areaId;
      this.active.phase = this.desired.phase;
      this._applyRegionalMix(this.active);
      return;
    }

    // Crossfade to new ambient soundscape
    this._startLayer(this.desired);
  }

  setHidden(hidden) {
    this.pausedByHidden = Boolean(hidden);
    if (!this.active || this.active.stopped) return;
    if (hidden) {
      if (this.active.timer) {
        clearTimeout(this.active.timer);
        this.active.timer = null;
      }
    } else if (!this.active.timer) {
      this._scheduleMicroEvent(this.active);
    }
  }

  stop(fadeOut = 0.45) {
    if (!this.active) return;
    const old = this.active;
    this.active = null;
    this._teardownLayer(old, fadeOut);
  }

  _teardownLayer(layer, fadeOut = 0.55) {
    if (!layer || layer.stopped) return;
    layer.stopped = true;
    if (layer.timer) {
      clearTimeout(layer.timer);
      layer.timer = null;
    }
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      layer.gain.gain.cancelScheduledValues(now);
      layer.gain.gain.setValueAtTime(Math.max(0.0001, layer.gain.gain.value), now);
      layer.gain.gain.exponentialRampToValueAtTime(0.0001, now + fadeOut);
    } catch {}
    const cleanupMs = Math.ceil((fadeOut + 0.14) * 1000);
    setTimeout(() => {
      try { layer.bedSrc?.stop(); } catch {}
      try { layer.bedSrc?.disconnect(); } catch {}
      for (const osc of layer.lfos || []) {
        try { osc.stop(); } catch {}
        try { osc.disconnect(); } catch {}
      }
      try { layer.gain?.disconnect(); } catch {}
    }, cleanupMs);
  }

  _applyRegionalMix(layer) {
    if (!this.ctx || !layer || layer.stopped) return;
    const now = this.ctx.currentTime;
    const mix = getRegionalMix(layer.id, layer.areaId, layer.phase);
    layer.mix = mix;
    if (layer.bedGainNode) {
      layer.bedGainNode.gain.setTargetAtTime(mix.bedGain, now, 0.35);
    }
    if (layer.primaryFilter) {
      const freq = mix.bedCutoff || mix.windFreq || mix.waterFreq || 500;
      layer.primaryFilter.frequency.setTargetAtTime(freq, now, 0.35);
    }
    if (layer.leafFilter && mix.leafFreq) {
      layer.leafFilter.frequency.setTargetAtTime(mix.leafFreq, now, 0.35);
    }
    if (layer.leafGainNode && mix.leafGain !== undefined) {
      layer.leafGainNode.gain.setTargetAtTime(mix.leafGain, now, 0.35);
    }
  }

  _startLayer(spec) {
    if (this.active) {
      this._teardownLayer(this.active, 0.65);
      this.active = null;
    }
    const buf = this._getBuffer(spec.id);
    if (!buf || !this.ctx || !this.ambientBus) return;

    const now = this.ctx.currentTime;
    const mix = getRegionalMix(spec.id, spec.areaId, spec.phase);

    const layerGain = this.ctx.createGain();
    layerGain.gain.setValueAtTime(0.0001, now);
    layerGain.gain.linearRampToValueAtTime(1.0, now + 0.85);
    layerGain.connect(this.ambientBus);

    // Subtle hall glue send for atmospheric cohesion
    if (this.reverbSend) {
      const ambWet = this.ctx.createGain();
      ambWet.gain.value = spec.id === 'amb-water-cavern' ? 0.38 : 0.22;
      layerGain.connect(ambWet);
      ambWet.connect(this.reverbSend);
    }

    const bedSrc = this.ctx.createBufferSource();
    bedSrc.buffer = buf;
    bedSrc.loop = true;

    const bedGainNode = this.ctx.createGain();
    bedGainNode.gain.value = mix.bedGain;

    const primaryFilter = this.ctx.createBiquadFilter();
    const lfos = [];
    let leafFilter = null;
    let leafGainNode = null;

    if (spec.id === 'amb-lab') {
      primaryFilter.type = 'lowpass';
      primaryFilter.frequency.value = mix.bedCutoff;
      primaryFilter.Q.value = 0.65;
      bedSrc.connect(primaryFilter);
      primaryFilter.connect(bedGainNode);
      bedGainNode.connect(layerGain);
    } else if (spec.id === 'amb-nature-breeze') {
      // Split into warm breeze low-mid band + delicate leaf whisper bandpass
      primaryFilter.type = 'bandpass';
      primaryFilter.frequency.value = mix.windFreq;
      primaryFilter.Q.value = 0.75;

      leafFilter = this.ctx.createBiquadFilter();
      leafFilter.type = 'bandpass';
      leafFilter.frequency.value = mix.leafFreq;
      leafFilter.Q.value = 1.5;

      leafGainNode = this.ctx.createGain();
      leafGainNode.gain.value = mix.leafGain;

      // Slow organic breeze filter sweep LFO
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.075;
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(primaryFilter.frequency);
      lfo.start(now);
      lfos.push(lfo);

      bedSrc.connect(primaryFilter);
      primaryFilter.connect(bedGainNode);
      bedSrc.connect(leafFilter);
      leafFilter.connect(leafGainNode);
      leafGainNode.connect(bedGainNode);
      bedGainNode.connect(layerGain);
    } else {
      // amb-water-cavern: Gentle resonant cavern & water ripple bandpass
      primaryFilter.type = 'lowpass';
      primaryFilter.frequency.value = mix.waterFreq;
      primaryFilter.Q.value = 0.9;

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.09;
      lfoGain.gain.value = 85;
      lfo.connect(lfoGain);
      lfoGain.connect(primaryFilter.frequency);
      lfo.start(now);
      lfos.push(lfo);

      bedSrc.connect(primaryFilter);
      primaryFilter.connect(bedGainNode);
      bedGainNode.connect(layerGain);
    }

    bedSrc.start(now);

    const layer = {
      id: spec.id,
      areaId: spec.areaId,
      phase: spec.phase,
      mix,
      gain: layerGain,
      bedSrc,
      bedGainNode,
      primaryFilter,
      leafFilter,
      leafGainNode,
      lfos,
      timer: null,
      tickPhase: 0,
      stopped: false,
    };
    this.active = layer;

    if (!this.pausedByHidden) {
      this._scheduleMicroEvent(layer);
    }
  }

  _scheduleMicroEvent(layer) {
    if (!layer || layer.stopped || this.pausedByHidden) return;
    let delayMs = 2400;
    if (layer.id === 'amb-lab') {
      // Soft antique pendulum clock cadence (~1.08s) with organic hearth micro-details
      delayMs = 1080;
    } else if (layer.id === 'amb-nature-breeze') {
      delayMs = 2600 + Math.floor(Math.random() * 2800);
    } else {
      delayMs = 1700 + Math.floor(Math.random() * 2400);
    }

    layer.timer = setTimeout(() => {
      layer.timer = null;
      if (layer.stopped || this.pausedByHidden || !this.ctx || this.ctx.state !== 'running') {
        if (!layer.stopped && !this.pausedByHidden) {
          this._scheduleMicroEvent(layer);
        }
        return;
      }
      this._triggerMicroDetail(layer);
      this._scheduleMicroEvent(layer);
    }, delayMs);
  }

  _routeMicro(node, layer, pan = 0, wet = 0.35) {
    let out = node;
    if (typeof this.ctx.createStereoPanner === 'function' && pan !== 0) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = clamp(pan, -0.8, 0.8);
      node.connect(p);
      out = p;
    }
    out.connect(layer.gain);
    if (wet > 0 && this.reverbSend) {
      const send = this.ctx.createGain();
      send.gain.value = wet;
      out.connect(send);
      send.connect(this.reverbSend);
    }
  }

  _triggerMicroDetail(layer) {
    const now = this.ctx.currentTime + 0.02;
    const mix = layer.mix || getRegionalMix(layer.id, layer.areaId, layer.phase);

    if (layer.id === 'amb-lab') {
      // 1) Soft antique wooden-brass pendulum tick / tock (very gentle, lowpassed)
      const isTock = layer.tickPhase % 2 === 1;
      layer.tickPhase++;
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      const baseF = isTock ? 880 : 1040;
      osc.frequency.setValueAtTime(baseF, now);
      osc.frequency.exponentialRampToValueAtTime(baseF * 0.45, now + 0.028);
      lp.type = 'lowpass';
      lp.frequency.value = 1350;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(mix.tickGain, now + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
      osc.connect(lp); lp.connect(env);
      this._routeMicro(env, layer, isTock ? 0.24 : 0.18, 0.12);
      osc.start(now); osc.stop(now + 0.055);

      // 2) Occasional gentle lantern glass / warm hearth shimmer (every ~5-7 ticks)
      if (layer.tickPhase % 6 === 0 && Math.random() < 0.75) {
        const glow = this.ctx.createOscillator();
        const gEnv = this.ctx.createGain();
        glow.type = 'sine';
        const f = [392, 440, 523.25][Math.floor(Math.random() * 3)];
        glow.frequency.setValueAtTime(f, now + 0.12);
        gEnv.gain.setValueAtTime(0.0001, now + 0.12);
        gEnv.gain.linearRampToValueAtTime(mix.shimmerGain, now + 0.45);
        gEnv.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
        glow.connect(gEnv);
        this._routeMicro(gEnv, layer, -0.35 + Math.random() * 0.7, 0.45);
        glow.start(now + 0.12); glow.stop(now + 1.75);
      }
      return;
    }

    if (layer.id === 'amb-nature-breeze') {
      // Distant fairy light shimmer or soft pentatonic wind-chime whisper
      const pool = layer.areaId === 4
        ? [880, 987.77, 1174.66, 1318.51] // silver lunar scale
        : [783.99, 880, 1046.5, 1174.66, 1318.51];
      const f = pool[Math.floor(Math.random() * pool.length)];
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.003, now + 1.5);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(mix.shimmerGain, now + 0.14);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.connect(env);
      this._routeMicro(env, layer, -0.6 + Math.random() * 1.2, 0.55);
      osc.start(now); osc.stop(now + 1.9);
      return;
    }

    // amb-water-cavern: weighted blend of water droplets, crystal hums, and soft soda bubbles
    const roll = Math.random();
    const totalW = mix.dropRate + mix.crystalRate + mix.bubbleRate;
    const pDrop = mix.dropRate / totalW;
    const pCrystal = (mix.dropRate + mix.crystalRate) / totalW;

    if (roll < pDrop) {
      // Soft realistic water droplet (upward-chirping resonant sine with cavern reverb)
      const f0 = 760 + Math.random() * 440;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f0 * 1.72, now + 0.065);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.048, now + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(env);
      this._routeMicro(env, layer, -0.55 + Math.random() * 1.1, 0.62);
      osc.start(now); osc.stop(now + 0.19);
    } else if (roll < pCrystal) {
      // Distant soft crystal resonance harmonic (never sharp)
      const freqs = [659.25, 783.99, 987.77, 1174.66];
      const f = freqs[Math.floor(Math.random() * freqs.length)];
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.032, now + 0.28);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
      osc.connect(env);
      this._routeMicro(env, layer, -0.6 + Math.random() * 1.2, 0.65);
      osc.start(now); osc.stop(now + 2.2);
    } else {
      // Soft effervescent soda-lake water bubble pair
      for (let b = 0; b < 2; b++) {
        const bt = now + b * (0.09 + Math.random() * 0.08);
        const bf = 420 + Math.random() * 340;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(bf, bt);
        osc.frequency.exponentialRampToValueAtTime(bf * 1.95, bt + 0.055);
        env.gain.setValueAtTime(0.0001, bt);
        env.gain.linearRampToValueAtTime(0.038, bt + 0.006);
        env.gain.exponentialRampToValueAtTime(0.0001, bt + 0.085);
        osc.connect(env);
        this._routeMicro(env, layer, -0.5 + Math.random() * 1.0, 0.45);
        osc.start(bt); osc.stop(bt + 0.11);
      }
    }
  }
}
