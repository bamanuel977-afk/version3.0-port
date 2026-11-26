/* ==========================================================================
   NEXORA 3D Interactive Scene (Three.js + Automatic 2D Canvas Fallback)
   ========================================================================== */

(function () {
  const canvas = document.getElementById("bg-canvas");
  const statusEl = document.getElementById("renderer-status");

  const state = {
    paused: false,
    warpBoost: 0,
    mouseX: 0,
    mouseY: 0,
    scrollRatio: 0,
    theme: document.documentElement.getAttribute("data-theme") || "dark",
  };

  window.NEXORA_SCENE = {
    togglePause() {
      state.paused = !state.paused;
      return state.paused;
    },
    triggerWarp() {
      state.warpBoost = 1.0;
    },
    setTheme(theme) {
      state.theme = theme;
      if (typeof window.__nexoraUpdateSceneTheme === "function") {
        window.__nexoraUpdateSceneTheme(theme);
      }
    },
  };

  window.addEventListener("mousemove", (e) => {
    state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  window.addEventListener(
    "scroll",
    () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      state.scrollRatio = window.scrollY / maxScroll;
    },
    { passive: true },
  );

  function initFallback2D() {
    if (statusEl) statusEl.textContent = "Canvas 2D";
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dots = Array.from({ length: 95 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1,
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate2D() {
      requestAnimationFrame(animate2D);
      if (state.paused) return;

      ctx.clearRect(0, 0, width, height);
      const isDark = state.theme === "dark";
      ctx.fillStyle = isDark
        ? "rgba(97, 223, 251, 0.55)"
        : "rgba(52, 152, 219, 0.45)";
      ctx.strokeStyle = isDark
        ? "rgba(78, 205, 196, 0.14)"
        : "rgba(52, 152, 219, 0.12)";

      const speedMul = 1 + state.warpBoost * 5;
      state.warpBoost = Math.max(0, state.warpBoost - 0.02);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx * speedMul;
        d.y += d.vy * speedMul;
        if (d.x < 0 || d.x > width) d.vx *= -1;
        if (d.y < 0 || d.y > height) d.vy *= -1;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const d2 = dots[j];
          const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.stroke();
          }
        }
      }
    }
    animate2D();
  }

  function initThreeJS() {
    if (typeof window.THREE === "undefined") {
      initFallback2D();
      return;
    }

    try {
      const THREE = window.THREE;
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0a0b0f, 0.015);

      const camera = new THREE.PerspectiveCamera(
        70,
        window.innerWidth / window.innerHeight,
        0.1,
        1000,
      );
      camera.position.set(0, 2, 24);

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
      scene.add(ambientLight);

      const pointLightA = new THREE.PointLight(0xff6b6b, 1.8, 100);
      pointLightA.position.set(14, 12, 16);
      scene.add(pointLightA);

      const pointLightB = new THREE.PointLight(0x61dffb, 1.8, 100);
      pointLightB.position.set(-14, -8, 12);
      scene.add(pointLightB);

      // Particle Galaxy Field
      const particleCount = 1200;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const palette = [
        new THREE.Color(0xff6b6b),
        new THREE.Color(0x4ecdc4),
        new THREE.Color(0x61dffb),
      ];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 85;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 65;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 65;

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.24,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Floating Wireframe Geometric Core
      const coreGeo = new THREE.IcosahedronGeometry(5.5, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x61dffb,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.set(8, 1, -6);
      scene.add(coreMesh);

      // Orbiting Torus Ring
      const ringGeo = new THREE.TorusGeometry(8.2, 0.08, 12, 90);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff6b6b,
        transparent: true,
        opacity: 0.25,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(coreMesh.position);
      ringMesh.rotation.x = Math.PI / 3;
      scene.add(ringMesh);

      window.__nexoraUpdateSceneTheme = (theme) => {
        const isDark = theme === "dark";
        scene.fog.color.setHex(isDark ? 0x0a0b0f : 0xf7f9fc);
        particleMat.opacity = isDark ? 0.85 : 0.6;
        coreMat.opacity = isDark ? 0.22 : 0.16;
      };
      window.__nexoraUpdateSceneTheme(state.theme);

      window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      const clock = new THREE.Clock();

      function animate() {
        requestAnimationFrame(animate);
        if (state.paused) return;

        const dt = clock.getDelta();
        const boost = 1 + state.warpBoost * 8;
        state.warpBoost = Math.max(0, state.warpBoost - dt * 1.4);

        particles.rotation.y += dt * 0.045 * boost;
        particles.rotation.x += dt * 0.015 * boost;

        coreMesh.rotation.x += dt * 0.18 * boost;
        coreMesh.rotation.y += dt * 0.26 * boost;
        ringMesh.rotation.z -= dt * 0.22 * boost;

        // Smooth camera parallax from mouse & scroll
        const targetX = state.mouseX * 2.4;
        const targetY = 2 + state.mouseY * 1.6 - state.scrollRatio * 4.5;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (targetY - camera.position.y) * 0.05;
        camera.lookAt(0, -state.scrollRatio * 3.5, 0);

        renderer.render(scene, camera);
      }

      if (statusEl) statusEl.textContent = "WebGL 3D";
      animate();
    } catch (err) {
      console.warn("WebGL unavailable, using 2D fallback:", err);
      initFallback2D();
    }
  }

  window.addEventListener("DOMContentLoaded", initThreeJS);
})();
