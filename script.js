/* === PARSODKAR EVENT MANAGEMENT — By Developer - Sanidhya Parsodkar script.js === */

/* ===============================
   PRELOADER
================================ */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.style.opacity = "0";
    preloader.style.pointerEvents = "none";
    setTimeout(() => preloader.remove(), 900);
  }, 2400);
});

/* ===============================
   THREE.JS ULTRA CINEMATIC BACKGROUND
================================ */
(function () {
  const canvas = document.getElementById("bgCanvas");

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    2000
  );
  camera.position.set(0, 0, 36);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  scene.fog = new THREE.FogExp2(0x050505, 0.02);

  /* LIGHTS */
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.07);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xd6b15e, 2.8, 150);
  goldLight.position.set(18, 15, 25);
  scene.add(goldLight);

  const orangeLight = new THREE.PointLight(0xff9140, 2.0, 160);
  orangeLight.position.set(-18, 10, 10);
  scene.add(orangeLight);

  const redLight = new THREE.PointLight(0xff3c3c, 1.6, 140);
  redLight.position.set(0, -18, 15);
  scene.add(redLight);

  const greenLight = new THREE.PointLight(0x46ff8c, 1.0, 140);
  greenLight.position.set(12, -10, 20);
  scene.add(greenLight);

  /* PARTICLES */
  const particleCount = window.innerWidth < 768 ? 1200 : 2500;

  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;

    positions[i3] = (Math.random() - 0.5) * 200;
    positions[i3 + 1] = (Math.random() - 0.5) * 200;
    positions[i3 + 2] = (Math.random() - 0.5) * 150;

    const pick = Math.random();

    // Gold
    if (pick > 0.75) {
      colors[i3] = 0.83;
      colors[i3 + 1] = 0.69;
      colors[i3 + 2] = 0.36;
    }
    // Paneer Orange
    else if (pick > 0.55) {
      colors[i3] = 1.0;
      colors[i3 + 1] = 0.57;
      colors[i3 + 2] = 0.25;
    }
    // Paneer Cream
    else if (pick > 0.35) {
      colors[i3] = 1.0;
      colors[i3 + 1] = 0.90;
      colors[i3 + 2] = 0.75;
    }
    // Mint Green
    else {
      colors[i3] = 0.30;
      colors[i3 + 1] = 1.0;
      colors[i3 + 2] = 0.55;
    }
  }

  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.25,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  /* FLOATING TORUS RINGS */
  const rings = [];
  const ringData = [
    { r: 12, tube: 0.12, color: 0xd6b15e, speed: 0.003, x: 14, y: 8, z: -12 },
    { r: 8, tube: 0.10, color: 0xff9140, speed: -0.004, x: -14, y: -6, z: -8 },
    { r: 15, tube: 0.07, color: 0xffd87d, speed: 0.002, x: 0, y: 0, z: -22 },
    { r: 6, tube: 0.12, color: 0xff3c3c, speed: -0.005, x: 10, y: -12, z: -6 },
    { r: 10, tube: 0.09, color: 0x46ff8c, speed: 0.004, x: -18, y: 12, z: -18 },
  ];

  ringData.forEach((d) => {
    const geo = new THREE.TorusGeometry(d.r, d.tube, 20, 120);

    const mat = new THREE.MeshPhongMaterial({
      color: d.color,
      emissive: d.color,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.55,
      shininess: 220,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(d.x, d.y, d.z);

    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;

    scene.add(mesh);
    rings.push({ mesh, speed: d.speed });
  });

  /* FLOATING SPHERES */
  const spheres = [];
  const sphereData = [
    { r: 1.5, color: 0xd6b15e, x: -10, y: 12, z: -10 },
    { r: 0.9, color: 0xff9140, x: 16, y: -5, z: -5 },
    { r: 1.1, color: 0xffd87d, x: -2, y: -14, z: -8 },
    { r: 0.7, color: 0xff3c3c, x: 18, y: 3, z: -14 },
    { r: 0.8, color: 0x46ff8c, x: -18, y: 4, z: -20 },
  ];

  sphereData.forEach((d) => {
    const geo = new THREE.SphereGeometry(d.r, 40, 40);

    const mat = new THREE.MeshPhongMaterial({
      color: d.color,
      emissive: d.color,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.75,
      shininess: 250,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(d.x, d.y, d.z);

    scene.add(mesh);

    spheres.push({
      mesh,
      originY: d.y,
      originX: d.x,
      speed: Math.random() * 0.015 + 0.01,
      phase: Math.random() * Math.PI * 2,
    });
  });

  /* MOUSE PARALLAX */
  let mouseX = 0,
    mouseY = 0,
    targetX = 0,
    targetY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* SCROLL REACTIVE CINEMA */
  let scrollFactor = 0;
  window.addEventListener("scroll", () => {
    scrollFactor = window.scrollY * 0.0006;
  });

  /* ANIMATION LOOP */
  let time = 0;

  function animate() {
    requestAnimationFrame(animate);

    time += 0.01;

    targetX += (mouseX * 3.5 - targetX) * 0.05;
    targetY += (-mouseY * 2.8 - targetY) * 0.05;

    camera.position.x = targetX;
    camera.position.y = targetY + scrollFactor * 5;
    camera.lookAt(0, 0, 0);

    particles.rotation.y += 0.0007;
    particles.rotation.x += 0.00025;

    rings.forEach((r, i) => {
      r.mesh.rotation.x += r.speed;
      r.mesh.rotation.z += r.speed * 0.8;
      r.mesh.position.y += Math.sin(time + i) * 0.006;
      r.mesh.position.x += Math.cos(time + i) * 0.002;
    });

    spheres.forEach((s, i) => {
      s.mesh.position.y = s.originY + Math.sin(time * 1.4 + i + s.phase) * 1.8;
      s.mesh.position.x = s.originX + Math.cos(time * 1.1 + i + s.phase) * 0.7;
      s.mesh.rotation.y += 0.02;
      s.mesh.rotation.x += 0.015;
    });

    goldLight.position.x = Math.sin(time * 0.6) * 22;
    goldLight.position.y = Math.cos(time * 0.4) * 16;

    orangeLight.position.x = Math.cos(time * 0.5) * 20;
    orangeLight.position.z = Math.sin(time * 0.4) * 20;

    redLight.position.y = Math.sin(time * 0.7) * 18;
    greenLight.position.x = Math.cos(time * 0.8) * 20;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

/* ===============================
   SCROLL PROGRESS BAR
================================ */
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = (window.scrollY / total) * 100 + "%";
});

/* ===============================
   NAVBAR SCROLL EFFECT
================================ */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

/* ===============================
   MOBILE MENU
================================ */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ===============================
   SMOOTH SCROLL OFFSET FIX
================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;

    e.preventDefault();
    const target = document.querySelector(href);

    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  });
});

/* ===============================
   REVEAL ANIMATION
================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("revealed");
        }, entry.target.dataset.delay || 0);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.dataset.delay = (i % 7) * 80;
  revealObserver.observe(el);
});

/* ===============================
   COUNTER ANIMATION
================================ */
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"));
        let current = 0;

        const inc = target / (2000 / 16);

        const update = () => {
          current += inc;
          if (current < target) {
            el.textContent = Math.floor(current);
            requestAnimationFrame(update);
          } else {
            el.textContent = target;
          }
        };

        update();
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.55 }
);

document.querySelectorAll(".counter-num").forEach((c) => counterObserver.observe(c));

/* ===============================
   BACK TO TOP
================================ */
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===============================
   TOAST
================================ */
const toast = document.getElementById("toast");
function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

/* ===============================
   CONTACT FORM SUBMIT
================================ */
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showToast();
  contactForm.reset();
});

/* ===============================
   TESTIMONIAL SLIDER
================================ */
const track = document.getElementById("testimonialTrack");
const tPrev = document.getElementById("tPrev");
const tNext = document.getElementById("tNext");
const tDots = document.getElementById("tDots");

let currentSlide = 0;
const slides = document.querySelectorAll(".testimonial-slide");

function updateSlider() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".testimonial-dot").forEach((d, i) => {
    d.classList.toggle("active", i === currentSlide);
  });
}

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "testimonial-dot";
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    currentSlide = i;
    updateSlider();
  });

  tDots.appendChild(dot);
});

tNext.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
});

tPrev.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
});

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
}, 6500);

/* ===============================
   ULTRA 3D TILT EFFECT
================================ */
function applyTilt(selector) {
  const cards = document.querySelectorAll(selector);

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const midX = rect.width / 2;
      const midY = rect.height / 2;

      const rotateY = ((x - midX) / midX) * 12;
      const rotateX = -((y - midY) / midY) * 12;

      card.style.transform =
        `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.03)`;

      card.style.boxShadow = "0 30px 120px rgba(214,177,94,0.16)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

applyTilt(".service-card");
applyTilt(".counter-card");
applyTilt(".contact-item");