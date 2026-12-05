// Each scanline starts at its first occupied column. Hex digits record the
// reference fish's luminosity. Spaces keep the open water between its fins.
(() => {
  const field = [
    [1, '88998'],
    [0, '79aca999'],
    [0, '8bdccbba99'],
    [1, 'adcddcbbaaa'],
    [2, 'cdddddcbbba'],
    [3, 'cddddddcbbbaa9aabbaaa965'],
    [4, 'bdddddddcbbaaabbb9876'],
    [5, 'bdeeeeeddcbaaaa8'],
    [5, 'bdeeeeeeedcbaa7'],
    [5, 'cefeeeeeeeedcb'],
    [4, 'befeeeeeeeefedba'],
    [4, 'ceeeeeeeeedefeda'],
    [3, 'bddddcbabbdddddcb9'],
    [3, 'cccb       ddcddba8'],
    [3, 'aa8          dddda98'],
    [17, 'bdec997'],
    [18, 'bdfca887'],
    [19, 'adc9888'],
    [20, '8889b987'],
    [22, '78bb8887'],
    [23, '89879a776'],
    [28, '8777997875'],
    [31, '466767669976'],
    [40, '55665'],
    [44, '45']
  ];
  const glyphs = '.:+359S0X8';
  const tau = 2 * Math.PI;
  const tile = 36;
  const frameInterval = 1000 / 60;
  const clamp = value => Math.max(0, Math.min(1, value));

  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }

  function makeAtlas(dark) {
    const atlas = surface(tile * glyphs.length, tile * 16);
    const ctx = atlas.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 26px Consolas, "Courier New", monospace';
    const ramp = dark
      ? [[52,112,177], [99,220,242], [244,253,255]]
      : [[52,81,127], [19,103,133], [31,70,98]];
    for (let level = 0; level < 16; level++) {
      const segment = level < 8 ? 0 : 1;
      const mix = segment ? (level - 8) / 7 : level / 8;
      const rgb = ramp[segment].map((v, i) => Math.round(v + (ramp[segment + 1][i] - v) * mix));
      ctx.fillStyle = 'rgb(' + rgb.join(',') + ')';
      for (let g = 0; g < glyphs.length; g++) {
        ctx.fillText(glyphs[g], (g + .5) * tile, (level + .5) * tile + 1);
      }
    }
    return atlas;
  }

  function makeHalo(dark) {
    const halo = surface(48, 48);
    const ctx = halo.getContext('2d');
    const ink = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
    ink.addColorStop(0, dark ? 'rgba(132,231,255,.64)' : 'rgba(54,171,190,.40)');
    ink.addColorStop(.36, dark ? 'rgba(54,169,255,.34)' : 'rgba(85,189,199,.18)');
    ink.addColorStop(1, 'rgba(45,138,216,0)');
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 48, 48);
    return halo;
  }

  function occupied(row, col) {
    const line = field[row];
    return !!line && !!line[1][col - line[0]]?.trim();
  }

  function makeCells(compact) {
    const cells = [];
    // Resample at a coarser horizontal pitch on small screens so the type
    // stays readable. Always include the narrow head and the terminal filament.
    for (let row = 0; row < field.length; row++) {
      const [start, line] = field[row];
      const pitch = compact && line.length > 4 ? 1.5 : 1;
      for (let i = 0; i < line.length; i += pitch) {
        const col = start + Math.floor(i);
        if (!occupied(row, col)) continue;
        const seed = (Math.sin(col * 19.91 + row * 83.17) * 43758.55) % 1;
        const tone = parseInt(line[Math.floor(i)], 16) / 15;
        const edge = !occupied(row - 1, col) || !occupied(row + 1, col) ||
          !occupied(row, col - 1) || !occupied(row, col + 1);
        const band = tone < .47 ? 0 : tone < .70 ? 2 : 4;
        const first = band + Math.floor(Math.abs(seed) * (glyphs.length - band));
        cells.push({
          row, x: (col - 22) * 7.73, y: (row - 12) * 15.23,
          tone, edge, seed: seed * Math.PI, first,
          second: band + (first + 3) % (glyphs.length - band)
        });
      }
    }
    return cells;
  }

  class FooterFish extends HTMLElement {
    connectedCallback() {
      this.canvas = surface(1, 1);
      this.ctx = this.canvas.getContext('2d', { alpha: true });
      if (!this.ctx) return;
      this.append(this.canvas);
      this.glow = surface(1, 1);
      this.glowCtx = this.glow.getContext('2d');
      this.phase = this.frame = this.previous = 0;
      this.visible = false;
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.updateTheme();
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this);
      this.viewObserver = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.sync();
      });
      this.viewObserver.observe(this);
      this.themeObserver = new MutationObserver(() => this.updateTheme());
      this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      this.motion.addEventListener('change', this.sync);
      document.addEventListener('visibilitychange', this.sync);
    }

    disconnectedCallback() {
      this.resizeObserver?.disconnect();
      this.viewObserver?.disconnect();
      this.themeObserver?.disconnect();
      this.motion?.removeEventListener('change', this.sync);
      document.removeEventListener('visibilitychange', this.sync);
      cancelAnimationFrame(this.frame);
      this.canvas?.remove();
      this.canvas = this.ctx = this.glowCtx = this.glow = this.atlas = this.halo = this.cells = null;
      this.width = this.height = this.dark = undefined;
    }

    updateTheme() {
      const dark = document.documentElement.dataset.theme === 'dark';
      if (dark === this.dark) return;
      this.dark = dark;
      this.atlas = makeAtlas(dark);
      this.halo = makeHalo(dark);
      this.sync();
    }

    resize() {
      const width = this.clientWidth;
      const height = this.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      if (width === this.width && height === this.height && ratio === this.ratio) return;
      this.width = width;
      this.height = height;
      this.ratio = ratio;
      this.canvas.width = Math.round(width * ratio);
      this.canvas.height = Math.round(height * ratio);
      this.glow.width = Math.ceil(width / 3);
      this.glow.height = Math.ceil(height / 3);
      this.scale = Math.min(width / 449, height / 476);
      const compact = this.scale < .69;
      this.cells = makeCells(compact);
      this.glyphSize = compact ? 22 : 18;
      this.sync();
    }

    sync = () => {
      cancelAnimationFrame(this.frame);
      this.previous = 0;
      this.nextPaint = 0;
      if (!this.visible || document.hidden || !this.cells) return;
      this.paint();
      if (!this.motion.matches) this.frame = requestAnimationFrame(this.tick);
    };

    tick = now => {
      if (this.previous) this.phase += Math.min((now - this.previous) / 1000, .05) * tau / 8;
      this.previous = now;
      if (!this.nextPaint || now - this.nextPaint > frameInterval) this.nextPaint = now;
      if (now + .4 >= this.nextPaint) {
        this.paint();
        this.nextPaint += frameInterval;
      }
      this.frame = requestAnimationFrame(this.tick);
    };

    paint() {
      const { ctx, glowCtx, scale, width, height, phase, ratio } = this;
      const s = Math.sin;
      // A travelling bend starts behind the head. Its normal turns with the
      // spine as the tail changes direction, keeping the taper continuous.
      let lastRow = -1, bendX, bendY, finWave, lightWave;
      const cx = width * .5 + scale * (5 * s(phase) - 10);
      const cy = height * .5 + scale * (4 * s(phase * 2 - .7) - 15);
      glowCtx.setTransform(1, 0, 0, 1, 0, 0);
      glowCtx.clearRect(0, 0, this.glow.width, this.glow.height);
      glowCtx.globalCompositeOperation = this.dark ? 'lighter' : 'source-over';
      glowCtx.setTransform(scale / 3, 0, 0, scale / 3, cx / 3, cy / 3);
      for (const c of this.cells) {
        if (lastRow !== c.row) {
          lastRow = c.row;
          const u = c.row / 24;
          const bend = (4 + 35 * u * u) * s(phase * 2 - 6.4 * u) +
            (1 + 7 * u * u) * s(phase * 4 - 9 * u + .55);
          const angle = .32 + .83 * u * u;
          bendX = bend * Math.cos(angle);
          bendY = -bend * s(angle);
          finWave = s(phase * 2 - 5 * u);
          lightWave = phase * 3 - 10 * u;
        }
        const fin = Math.max(0, (Math.abs(c.x + 78) - 28) / 75) *
          Math.max(0, 1 - Math.abs(c.row - 9) / 7);
        const caustic = s(lightWave + c.x * .023);
        c.px = c.x + bendX + 2.5 * fin * finWave + 1.45 * caustic;
        c.py = c.y + bendY + 8 * fin * finWave + .85 * s(lightWave - c.x * .03);
        c.light = clamp((c.tone - .24) * 1.35 + .09 * caustic + .045 * s(phase * 2 + c.seed));
        c.opacity = (c.edge ? .72 + .24 * s(lightWave + c.seed) : .96) * (.71 + .29 * c.light);
        glowCtx.globalAlpha = c.opacity * (.15 + .50 * c.light * c.light);
        glowCtx.drawImage(this.halo, c.px - 26, c.py - 26, 52, 52);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(this.glow, 0, 0, width, height);
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      const size = this.glyphSize;
      for (const c of this.cells) {
        const level = Math.round(c.light * 15) * tile;
        // Crossfade two stable characters through a short, smooth interval.
        const blend = clamp(.5 + 2.8 * s(phase + c.seed + c.row * .18));
        const x = c.px - size / 2, y = c.py - size / 2;
        if (blend < 1) {
          ctx.globalAlpha = c.opacity * (1 - blend);
          ctx.drawImage(this.atlas, c.first * tile, level, tile, tile, x, y, size, size);
        }
        if (blend > 0) {
          ctx.globalAlpha = c.opacity * blend;
          ctx.drawImage(this.atlas, c.second * tile, level, tile, tile, x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
    }
  }
  customElements.define('footer-fish', FooterFish);
})();
