<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Sander Al-Javier Wahyudi</title>

  <!-- Tailwind CDN -->
  <script src="https://cdn.tailwindcss.com"></script>

  <!-- AOS (Animate-On-Scroll) -->
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>

  <!-- Google Font -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <style>
    body{font-family:'Inter',sans-serif}
    body::-webkit-scrollbar {display: none; /* Chrome, Safari, Edge */}
    .glass{background:rgba(255,255,255,.08);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
    .text-gradient{
      background:linear-gradient(90deg,#a855f7 0%,#06b6d4 100%);
      -webkit-background-clip:text;
      background-clip:text;
      -webkit-text-fill-color:transparent
    }
    .glow-btn{background:linear-gradient(90deg,#a855f7 0%,#06b6d4 100%);box-shadow:0 0 10px #a855f7,0 0 20px #06b6d4}
    .skill-bar{background:linear-gradient(90deg,#a855f7 0%,#06b6d4 100%)}
    .animated-gradient{background:linear-gradient(-45deg,#0f172a,#1e1b4b,#111827,#1e1b4b);background-size:400% 400%;animation:gradientFlow 15s ease infinite}
    @keyframes gradientFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    .floating{animation:float 6s ease-in-out infinite}
    @keyframes float{0%{transform:translateY(0)}50%{transform:translateY(-12px)}100%{transform:translateY(0)}}
    .typewriter-text{overflow:hidden;border-right:.15em solid #a855f7;white-space:nowrap;animation:typing 3.5s steps(30,end),blink-caret .75s step-end infinite}
    @keyframes typing{from{width:0}to{width:100%}}
    @keyframes blink-caret{from,to{border-color:transparent}50%{border-color:#a855f7}}
    .project-card{transition:transform .3s,box-shadow .3s}
    .project-card:hover{transform:translateY(-8px);box-shadow:0 0 25px rgba(168,85,247,.4)}
  </style>
</head>

<body class="text-white bg-gray-900 min-h-screen overflow-x-hidden">

<!-- Particle Background -->
<div class="fixed inset-0 -z-10">
  <canvas id="particleCanvas" class="absolute inset-0 w-full h-full"></canvas>
</div>

<!-- Navbar -->
<nav class="fixed w-full top-0 z-50 glass shadow-lg">
  <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    <h1 class="text-2xl font-bold text-gradient">SANDER AL-JAVIER WAHYUDI</h1>
    <ul class="hidden md:flex space-x-8 font-medium">
      <li><a href="#home" class="hover:text-purple-400 transition">Home</a></li>
      <li><a href="#about" class="hover:text-purple-400 transition">About</a></li>
      <li><a href="#skills" class="hover:text-purple-400 transition">Skills</a></li>
      <li><a href="#projects" class="hover:text-purple-400 transition">Projects</a></li>
      <li><a href="#contact" class="hover:text-purple-400 transition">Contact</a></li>
      <li>
        <button onclick="toggleDarkMode()" class="ml-2 text-xl hover:text-yellow-400 transition" title="Toggle Dark Mode">🌓</button>
      </li>
    </ul>
    <button id="mobileMenuBtn" class="md:hidden text-white text-2xl">
      <span class="block w-6 h-0.5 bg-white mb-1 transition-all"></span>
      <span class="block w-6 h-0.5 bg-white mb-1 transition-all"></span>
      <span class="block w-6 h-0.5 bg-white transition-all"></span>
    </button>
  </div>

  <!-- Mobile Menu -->
  <div id="mobileMenu" class="fixed top-0 right-0 h-full w-64 glass md:hidden z-40 transform translate-x-full transition-transform">
    <div class="flex flex-col items-center justify-center h-full space-y-8">
      <a href="#home" onclick="closeMobileMenu()">Home</a>
      <a href="#about" onclick="closeMobileMenu()">About</a>
      <a href="#skills" onclick="closeMobileMenu()">Skills</a>
      <a href="#projects" onclick="closeMobileMenu()">Projects</a>
      <a href="#contact" onclick="closeMobileMenu()">Contact</a>
    </div>
  </div>
</nav>

<!-- Home -->
<section id="home" class="animated-gradient text-center flex items-center justify-center min-h-screen px-4">
  <div>
    <div class="mb-8 floating">
      <div class="w-32 h-32 mx-auto mb-6 rounded-full glass border-4 border-white/30 flex items-center justify-center">
        <div class="w-24 h-24 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
          <span class="text-3xl font-bold">S</span>
        </div>
      </div>
    </div>
    <h1 class="text-5xl md:text-6xl font-bold mb-6 typewriter-text">Hi, I'm Sander</h1>
    <p class="text-xl md:text-2xl mb-4 font-light">Creative Developer & Digital Artist</p>
    <p class="text-lg max-w-2xl mx-auto mb-8 opacity-90">
      I build stunning web experiences, design in 3D, and help brands grow digitally.
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <button class="glow-btn px-8 py-3 rounded-full font-semibold">View My Work</button>
      <button class="glass px-8 py-3 rounded-full font-semibold hover:bg-white/20">Get In Touch</button>
    </div>
  </div>
</section>

<!-- About -->
<section id="about" class="min-h-screen flex items-center justify-center bg-gray-900 px-6 py-20">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">About Me</h2>
      <div class="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-8"></div>
    </div>
    <div class="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h3 class="text-2xl font-semibold mb-6">Creative Developer & Digital Artist</h3>
        <p class="text-lg mb-6 leading-relaxed">
          I'm a multidisciplinary digital creative with expertise in full-stack development, 3D modeling, and content creation.
        </p>
        <p class="text-lg mb-8 leading-relaxed">
          With a keen eye for design and a deep understanding of modern web technologies, I bridge the gap between aesthetic appeal and functional excellence.
        </p>
        <div class="flex flex-wrap gap-3">
          <span class="px-4 py-2 glass rounded-full text-sm">Web Development</span>
          <span class="px-4 py-2 glass rounded-full text-sm">3D Modeling</span>
          <span class="px-4 py-2 glass rounded-full text-sm">UI/UX Design</span>
          <span class="px-4 py-2 glass rounded-full text-sm">Content Creation</span>
        </div>
      </div>
      <div class="glass rounded-2xl p-8 text-center">
        <div class="text-4xl mb-4">🚀</div>
        <h4 class="text-xl font-semibold mb-4">My Mission</h4>
        <p class="text-gray-300">
          To create digital experiences that not only look amazing but also solve real-world problems.
        </p>
      </div>
    </div>
  </div>
</section>

<!-- Skills -->
<section id="skills" class="min-h-screen flex items-center justify-center bg-gray-800 px-6 py-20">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">Skills & Expertise</h2>
      <div class="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-8"></div>
    </div>
    <div class="grid md:grid-cols-2 gap-12">
      <div>
        <h3 class="text-2xl font-semibold mb-8">Technical Skills</h3>
        <div class="space-y-6">
          <div>
            <div class="flex justify-between mb-2"><span>Frontend</span><span>95%</span></div>
            <div class="bg-gray-700 rounded-full h-2"><div class="skill-bar rounded-full h-2" style="width:95%"></div></div>
          </div>
          <div>
            <div class="flex justify-between mb-2"><span>Backend</span><span>85%</span></div>
            <div class="bg-gray-700 rounded-full h-2"><div class="skill-bar rounded-full h-2" style="width:85%"></div></div>
          </div>
          <div>
            <div class="flex justify-between mb-2"><span>3D Modeling</span><span>80%</span></div>
            <div class="bg-gray-700 rounded-full h-2"><div class="skill-bar rounded-full h-2" style="width:80%"></div></div>
          </div>
          <div>
            <div class="flex justify-between mb-2"><span>UI/UX</span><span>90%</span></div>
            <div class="bg-gray-700 rounded-full h-2"><div class="skill-bar rounded-full h-2" style="width:90%"></div></div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="text-2xl font-semibold mb-8">Technologies</h3>
        <div class="grid grid-cols-2 gap-4">
          <div class="glass rounded-lg p-4 text-center">⚛️<br><span class="text-sm">React</span></div>
          <div class="glass rounded-lg p-4 text-center">🌐<br><span class="text-sm">Node.js</span></div>
          <div class="glass rounded-lg p-4 text-center">🎨<br><span class="text-sm">HTML5</span></div>
          <div class="glass rounded-lg p-4 text-center">🔧<br><span class="text-sm">Laravel</span></div>
          <div class="glass rounded-lg p-4 text-center">🗄️<br><span class="text-sm">Firebase</span></div>
          <div class="glass rounded-lg p-4 text-center">🎯<br><span class="text-sm">Tailwind</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Projects -->
<section id="projects" class="min-h-screen flex items-center justify-center bg-gray-900 px-6 py-20">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">Featured Projects</h2>
      <div class="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-8"></div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div class="project-card glass rounded-2xl overflow-hidden">
        <div class="bg-gradient-to-br from-purple-500 to-cyan-500 h-48 flex items-center justify-center text-6xl">🚗</div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">Smart Parking System</h3>
          <p class="text-gray-300 mb-4">Laravel + Firebase powered intelligent parking management.</p>
          <button class="glow-btn px-6 py-2 rounded-full text-sm w-full">View Project</button>
        </div>
      </div>
      <div class="project-card glass rounded-2xl overflow-hidden">
        <div class="bg-gradient-to-br from-cyan-500 to-purple-500 h-48 flex items-center justify-center text-6xl">📱</div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">3D Product Showcase</h3>
          <p class="text-gray-300 mb-4">Interactive Three.js real-time 3D product visualization.</p>
          <button class="glow-btn px-6 py-2 rounded-full text-sm w-full">View Project</button>
        </div>
      </div>
      <div class="project-card glass rounded-2xl overflow-hidden">
        <div class="bg-gradient-to-br from-purple-500 to-pink-500 h-48 flex items-center justify-center text-6xl">🎬</div>
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-3">Digital Marketing Campaign</h3>
          <p class="text-gray-300 mb-4">Creative script & visual concept for OBC Foodcourt.</p>
          <button class="glow-btn px-6 py-2 rounded-full text-sm w-full">View Project</button>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Contact -->
<section id="contact" class="min-h-screen flex items-center justify-center bg-gray-800 px-6 py-20">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">Let's Work Together</h2>
      <div class="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-8"></div>
    </div>
    <div class="grid md:grid-cols-2 gap-12">
      <div>
        <h3 class="text-2xl font-semibold mb-8">Get in Touch</h3>
        <div class="space-y-6">
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 glass rounded-full flex items-center justify-center">📧</div>
            <div><h4 class="font-semibold">Email</h4><p class="text-gray-300">sanderal294@gmail.com</p></div>
          </div>
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 glass rounded-full flex items-center justify-center">💼</div>
            <div><h4 class="font-semibold">LinkedIn</h4><p class="text-gray-300">Sander Al-Javier Wahyudi</p></div>
          </div>
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 glass rounded-full flex items-center justify-center">🐙</div>
            <div><h4 class="font-semibold">GitHub</h4><p class="text-gray-300">Check my repos</p></div>
          </div>
        </div>
      </div>
      <div>
        <form class="space-y-6" id="contactForm">
          <input type="text" placeholder="Your Name" required class="w-full p-4 glass rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <input type="email" placeholder="Your Email" required class="w-full p-4 glass rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500">
          <textarea rows="5" placeholder="Your Message" required class="w-full p-4 glass rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"></textarea>
          <button type="submit" class="glow-btn px-8 py-4 rounded-xl font-semibold w-full">Send Message</button>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- Footer -->
<footer class="bg-gray-900 text-white py-12 border-t border-gray-800">
  <div class="max-w-6xl mx-auto px-6 text-center">
    <h3 class="text-2xl font-bold text-gradient mb-4">SANDER AL-JAVIER WAHYUDI</h3>
    <p class="text-gray-400 mb-6">Creative Developer & Digital Artist</p>
    <div class="flex justify-center space-x-6 mb-8">
      <a href="https://github.com/" target="_blank" class="w-12 h-12 glass rounded-full flex items-center justify-center">🐙</a>
      <a href="https://www.linkedin.com/in/sander-al-javier-wahyudi-657894308/" target="_blank" class="w-12 h-12 glass rounded-full flex items-center justify-center">💼</a>
      <a href="mailto:sanderal294@gmail.com" class="w-12 h-12 glass rounded-full flex items-center justify-center">📧</a>
    </div>
    <p class="text-gray-400">&copy; 2025 Sander Al-Javier Wahyudi. Built using modern web technologies.</p>
  </div>
</footer>

<script>
/* --- Mobile Menu --- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('translate-x-full'));
function closeMobileMenu() { mobileMenu.classList.add('translate-x-full'); }

/* --- Dark Mode Toggle --- */
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
}

/* --- AOS --- */
AOS.init({ once: true, duration: 800 });

/* --- Particle Background --- */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = 'rgba(168,85,247,0.5)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
function initParticles() {
  for (let i = 0; i < 80; i++) particles.push(new Particle());
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

/* --- Smooth Scroll --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
</script>
</body>
</html>