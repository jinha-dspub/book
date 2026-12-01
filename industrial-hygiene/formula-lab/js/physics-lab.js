/**
 * physics-lab.js — Shared lightweight Canvas 2D physics & fluid-field core
 * for courses/ih/visual_book. Zero external dependencies, 100% offline.
 */
(function (global) {
  'use strict';

  const PALETTE = Object.freeze({
    bg: '#FDFDFB',
    surface: '#FFFFFF',
    tint: '#EEF5FA',
    ink: '#1C2B36',
    navy: '#12354F',
    navyMid: '#2B6A8F',
    navy3: '#3F7A9E',
    navy4: '#7FA6C3',
    navy5: '#C9DCEA',
    accent: '#C05621',
    accentSoft: 'rgba(192, 86, 33, 0.18)',
    danger: '#B4544E',
    ok: '#1E6B52',
    muted: '#64798A',
    grid: '#D7E1E8'
  });

  /**
   * Resize a canvas cleanly for devicePixelRatio while keeping CSS logical size.
   */
  function fitCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr };
  }

  /**
   * FlowFieldEngine — 2D advected airflow particle tracers for hoods, ducts, jets.
   */
  class FlowFieldEngine {
    constructor(count) {
      this.count = count || 120;
      this.particles = [];
    }

    init(spawnFn) {
      this.particles = [];
      for (let i = 0; i < this.count; i++) {
        const p = spawnFn(i);
        p.trail = [{ x: p.x, y: p.y }];
        this.particles.push(p);
      }
    }

    step(dt, velocityFn, spawnFn, boundsCheckFn) {
      const clampedDt = Math.min(dt, 0.05);
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const v = velocityFn(p.x, p.y, p);
        p.x += v.vx * clampedDt;
        p.y += v.vy * clampedDt;
        p.speed = Math.hypot(v.vx, v.vy);
        p.age = (p.age || 0) + clampedDt;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 10) {
          p.trail.shift();
        }

        if (boundsCheckFn(p)) {
          const fresh = spawnFn(i);
          fresh.trail = [{ x: fresh.x, y: fresh.y }];
          this.particles[i] = fresh;
        }
      }
    }

    draw(ctx, colorFn) {
      ctx.lineCap = 'round';
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (p.trail.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let j = 1; j < p.trail.length; j++) {
          ctx.lineTo(p.trail[j].x, p.trail[j].y);
        }
        ctx.strokeStyle = colorFn ? colorFn(p) : PALETTE.navyMid;
        ctx.lineWidth = p.size || 1.8;
        ctx.stroke();

        // Particle head dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, (p.size || 1.8) * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = colorFn ? colorFn(p) : PALETTE.navy;
        ctx.fill();
      }
    }
  }

  /**
   * SpringValue — critically/lightly damped physical motion for fluid columns & gauges.
   */
  class SpringValue {
    constructor(initial, stiffness, damping) {
      this.value = initial;
      this.target = initial;
      this.velocity = 0;
      this.stiffness = stiffness || 95;
      this.damping = damping || 12;
    }

    setTarget(t) {
      this.target = t;
    }

    step(dt) {
      const h = Math.min(dt, 0.04);
      const force = (this.target - this.value) * this.stiffness;
      const accel = force - this.velocity * this.damping;
      this.velocity += accel * h;
      this.value += this.velocity * h;
      return this.value;
    }
  }

  /**
   * Safe cross-iframe term highlight helper (parent <-> widget).
   * Only accepts alphanumeric + underscore term identifiers.
   */
  function listenHighlightTerm(onTermChange) {
    const validRe = /^[a-z0-9_]{1,32}$/i;
    window.addEventListener('message', function (ev) {
      if (!ev.data || ev.data.type !== 'ih-highlight-term') return;
      const term = ev.data.term;
      if (term === null || (typeof term === 'string' && validRe.test(term))) {
        onTermChange(term);
      }
    });
  }

  function isEmbedded() {
    return new URLSearchParams(window.location.search).get('embed') === '1';
  }

  global.IHPhysics = Object.freeze({
    PALETTE,
    fitCanvas,
    FlowFieldEngine,
    SpringValue,
    listenHighlightTerm,
    isEmbedded
  });
})(window);
