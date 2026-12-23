const LINK_DISTANCE = 132;

export function initParticles() {
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const scene = document.querySelector("[data-hero-scene]");

  if (!scene) {
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.className = "aurora-particles";
  canvas.setAttribute("aria-hidden", "true");

  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  scene.prepend(canvas);

  let width = 0;
  let height = 0;
  let particles = [];
  let colors = {
    primary: "#d4d4d8",
    secondary: "#ff3b30",
  };
  let frame = 0;
  let heroVisible = true;
  let pageVisible = !document.hidden;

  const readColors = () => {
    const styles = window.getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue("--particle-1").trim();
    const secondary = styles.getPropertyValue("--particle-2").trim();

    if (primary) {
      colors.primary = primary;
    }

    if (secondary) {
      colors.secondary = secondary;
    }
  };

  const createParticles = () => {
    const narrow = width < 700;
    const density = narrow ? 16000 : 11000;
    const count = Math.round(Math.min(narrow ? 34 : 84, Math.max(18, (width * height) / density)));

    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (narrow ? 0.22 : 0.32),
      vy: (Math.random() - 0.5) * (narrow ? 0.22 : 0.32),
      radius: 0.8 + Math.random() * 1.6,
      tone: index % 3 === 0 ? colors.secondary : colors.primary,
      alpha: 0.35 + Math.random() * 0.5,
    }));
  };

  const resize = () => {
    const rect = scene.getBoundingClientRect();

    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    readColors();
    createParticles();
    draw();
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    for (let index = 0; index < particles.length; index += 1) {
      const particle = particles[index];

      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -8) {
        particle.x = width + 8;
      } else if (particle.x > width + 8) {
        particle.x = -8;
      }

      if (particle.y < -8) {
        particle.y = height + 8;
      } else if (particle.y > height + 8) {
        particle.y = -8;
      }

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.hypot(dx, dy);

        if (distance < LINK_DISTANCE) {
          context.globalAlpha = (1 - distance / LINK_DISTANCE) * 0.3;
          context.strokeStyle = particle.tone;
          context.lineWidth = 0.7;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      context.globalAlpha = particle.alpha;
      context.fillStyle = particle.tone;
      context.strokeStyle = particle.tone;

      if (index % 3 === 0) {
        const tick = particle.radius * 3.2;
        context.lineWidth = 1;

        context.beginPath();
        context.moveTo(particle.x - tick, particle.y);
        context.lineTo(particle.x + tick, particle.y);
        context.moveTo(particle.x, particle.y - tick);
        context.lineTo(particle.x, particle.y + tick);
        context.stroke();
      } else {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    }

    context.globalAlpha = 1;
  };

  const tick = () => {
    frame = 0;

    if (!heroVisible || !pageVisible) {
      return;
    }

    draw();
    frame = window.requestAnimationFrame(tick);
  };

  const syncLoop = () => {
    if (heroVisible && pageVisible) {
      if (!frame) {
        frame = window.requestAnimationFrame(tick);
      }
    } else if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  if (typeof IntersectionObserver === "function") {
    const observer = new IntersectionObserver(
      (entries) => {
        heroVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0 },
    );

    observer.observe(scene);
  }

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    syncLoop();
  });

  if (typeof MutationObserver === "function") {
    new MutationObserver(() => {
      readColors();

      particles.forEach((particle, index) => {
        particle.tone = index % 3 === 0 ? colors.secondary : colors.primary;
      });
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-accent"],
    });
  }

  let resizeFrame = 0;

  window.addEventListener(
    "resize",
    () => {
      if (resizeFrame) {
        return;
      }

      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        resize();
      });
    },
    { passive: true },
  );

  resize();
  syncLoop();
}
