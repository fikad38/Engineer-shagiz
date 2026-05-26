window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    // Give it a small delay so the animation looks smooth
    setTimeout(() => {
        preloader.classList.add('preloader-hidden');
        
        // Fully remove from DOM after fade-out to save memory
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 800);
    }, 2000); // 2 seconds of "Initializing"
});

// Technical Arsenal Matrix Configuration
const skillsList = [
  { name: "Python / FastAPI", icon: "fab fa-python" },
  { name: "TensorFlow / PyTorch", icon: "fas fa-brain" },
  { name: "React / Next.js", icon: "fab fa-react" },
  { name: "Java Architecture", icon: "fab fa-java" },
  { name: "Node.js / Express", icon: "fab fa-node-js" },
  { name: "LangChain & Agentic LLMs", icon: "fas fa-robot" },
  { name: "Docker Containerization", icon: "fab fa-docker" },
  { name: "SQL / NoSQL Engines", icon: "fas fa-database" },
  { name: "AI-Driven Media Tools", icon: "fas fa-wand-magic-sparkles" },
  { name: "Cloud Pipelines (AWS/Vercel)", icon: "fab fa-aws" }
];

// Production Project Portfolios
const projectsData = [
  {
    title: 'NeuroForge Automation Hub',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    description: 'Advanced autonomous AI content generation engine with vector parsing, multi-platform API distribution models, and asset rendering.',
    tags: ['AI Engine', 'FastAPI', 'LangChain']
  },
  {
    title: 'Enterprise Hotel Reservation Architecture',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    description: 'Production-grade full-stack hospitality software platform. Engineered with a React interface and high-throughput Java backend engine.',
    tags: ['React', 'Java', 'MySQL Database']
  },
  {
    title: 'OmniCortex Ad Matrix',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    description: 'Digital tracking hub processing analytics streams across distributed marketing ad nodes.',
    tags: ['Node.js', 'Data Architecture', 'Tailwind']
  }
];

// Segmented Network Connections Arrays
const freelancingProfiles = [
  { name: "LinkedIn", desc: "Corporate Network & Credentials", url: "https://linkedin.com/in/fikad-dagnew-969b53364", icon: "fab fa-linkedin-in", badge: "Pro" },
  { name: "GitHub", desc: "Source Repositories & AI Models", url: "https://github.com/fikad38", icon: "fab fa-github", badge: "Code" },
  { name: "Upwork", desc: "Direct Premium Technical Contracts", url: "https://www.upwork.com/freelancers/~01aca553ef587b6a64?mp_source=share", icon: "fas fa-briefcase", badge: "Hire" },
  { name: "Fiverr Pro", desc: "AI System Architecture Audits", url: "https://fiverr.com", icon: "fas fa-bolt", badge: "Consult" }
];

const commerceProfiles = [
  { name: "Shopify Store", desc: "Digital Assets & Software Deployment", url: "https://shopify.com", icon: "fab fa-shopify", badge: "Active" },
  { name: "Popup Printing", desc: "Automated Custom Content Generation", url: "https://popupprinting.com", icon: "fas fa-print", badge: "Systems" }
];

const mediaProfiles = [
  { name: "YouTube Channel", desc: "Tech Development & Music Content Tutorials", url: "https://youtube.com/@Aratu2017", icon: "fab fa-youtube", badge: "Videos" },
  { name: "Telegram Portal", desc: "Direct Asset Channels & Technical Updates", url: "https://telegram.org/Engineer_shagiz", icon: "fab fa-telegram-plane", badge: "Community" },
  { name: "Facebook Page", desc: "Digital Promotions & Marketing Campaigns", url: "https://facebook.com", icon: "fab fa-facebook-f", badge: "Ads" },
  { name: "TikTok Studio", desc: "Micro-Architectures & UI/UX Breakdowns", url: "https://tiktok.com", icon: "fab fa-tiktok", badge: "Trending" },
  { name: "Instagram Identity", desc: "Visual Design Portfolios & Agency Media", url: "https://instagram.com/engineer_shagiz", icon: "fab fa-instagram", badge: "Creative" },
  { name: "WhatsApp Business", desc: "Direct High-Priority Consulting Line", url: "https://whatsapp.com", icon: "fab fa-whatsapp", badge: "Instant" }
];

// UI Component Render Frameworks
function renderSkills() {
  const container = document.getElementById('skillsList');
  if (!container) return;
  container.innerHTML = skillsList.map(skill => `
    <div class="skill-tag"><i class="${skill.icon}"></i> ${skill.name}</div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projectsContainer');
  if (!container) return;
  container.innerHTML = projectsData.map(project => `
    <div class="project-card-enhanced">
      <img class="project-image" src="${project.image}" alt="${project.title}" loading="lazy">
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function buildHubMatrix(targetId, profileArray) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = profileArray.map(p => `
    <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="hub-card">
      <div class="hub-info">
        <div class="hub-icon-wrapper"><i class="${p.icon}"></i></div>
        <div class="hub-text">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
      </div>
      ${p.badge ? `<span class="hub-badge">${p.badge}</span>` : ''}
    </a>
  `).join('');
}

// Canvas Vector Graph / Neural Network Avatar Engine
function initAnimatedAvatar() {
  const canvas = document.getElementById('avatarCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width = 500, height = 500;
  canvas.width = width;
  canvas.height = height;
  
  let angle = 0;
  let particles = [];
  
  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      color: `hsl(${Math.random() * 60 + 170}, 100%, 60%)`
    });
  }
  
  function draw() {
    if (!ctx) return;
    
    // Core radial bounding area fill
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0a1a3a');
    grad.addColorStop(1, '#020514');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(width/2, height/2, width/2, 0, Math.PI * 2);
    ctx.fill();
    
    angle += 0.02;
    // Scalar outer protective orbit tracking loops
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      const radius = 120 + i * 30 + Math.sin(angle) * 8;
      ctx.arc(width/2, height/2, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 200, 255, ${0.3 - i * 0.1})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    
    // Local processing of particle coordinates
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 5;
      ctx.shadowColor = "#0ff";
      ctx.fill();
    });
    
    // Dynamic ray connections mapping
    for (let i = 0; i < 60; i++) {
      const rad = (i / 60) * Math.PI * 2 + angle;
      const x1 = width/2 + Math.cos(rad) * 100;
      const y1 = height/2 + Math.sin(rad) * 100;
      const x2 = width/2 + Math.cos(rad + 0.5) * 140;
      const y2 = height/2 + Math.sin(rad + 0.5) * 140;
      
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(0, 210, 255, ${0.2 + Math.sin(angle + rad) * 0.1})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    
    // Core engine pulse
    const pulse = Math.sin(angle * 5) * 0.15 + 0.6;
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(width/2, height/2, 55, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 150, 255, ${0.3 + pulse})`;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(width/2, height/2, 40, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 220, 255, 0.9)`;
    ctx.fill();
    
    ctx.font = `bold ${width * 0.22}px "Inter"`;
    ctx.fillStyle = "white";
    ctx.shadowBlur = 15;
    ctx.fillText("⚡", width/2 - 32, height/2 + 25);
    
    ctx.font = `bold 13px monospace`;
    ctx.fillStyle = "#0ff";
    ctx.fillText("AI CORE", width/2 - 36, height/2 + 60);
    
    requestAnimationFrame(draw);
  }
  draw();
}

// Background Matrix Nodes
function createFloatingParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particle.style.opacity = Math.random() * 0.5;
    container.appendChild(particle);
  }
}

// Interactive Client-Side Lead Logging
function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    
    feedback.innerHTML = '✨ Connecting to Neural Network Server Client... Message logged successfully! ✨';
    feedback.style.color = '#0ff';
    form.reset();
    
    setTimeout(() => { feedback.innerHTML = ''; }, 5000);
  });
}

// Explicit Navigation Controllers
function initNavTriggers() {
  const btnContact = document.getElementById('btnContactNav');
  const btnHub = document.getElementById('btnHubNav');
  
  if (btnContact) {
    btnContact.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (btnHub) {
    btnHub.addEventListener('click', () => {
      document.getElementById('hub').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// Dom Mounting Pipeline Initialization
window.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderProjects();
  buildHubMatrix('freelancingHub', freelancingProfiles);
  buildHubMatrix('commerceHub', commerceProfiles);
  buildHubMatrix('mediaHub', mediaProfiles);
  initContactForm();
  initNavTriggers();
  initAnimatedAvatar();
  createFloatingParticles();
});


document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SMART NAVIGATOR: Smooth Scroll & Section Highlighting
    const navLinks = document.querySelectorAll('.main-nav nav a, .nav-cta, .dm-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Only scroll if the link is an internal ID (starts with #)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 70, // Adjust for fixed header height
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. REVEAL ENGINE: Elements fade/slide in when they enter the screen
    const revealElements = document.querySelectorAll('.skill-card, .project-card, .core-content, .manifesto-section');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
                el.style.transition = "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            }
        });
    };

    // Set initial state for reveal elements
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
    });

    // 3. DYNAMIC HEADER: Changes color when you scroll down
    const header = document.querySelector('.main-nav');
    const headerScroll = () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(5, 5, 5, 0.95)";
            header.style.borderBottom = "1px solid #00fff2";
            header.style.padding = "0.8rem 5%";
        } else {
            header.style.background = "rgba(5, 5, 5, 0.8)";
            header.style.borderBottom = "none";
            header.style.padding = "1.5rem 5%";
        }
    };

    // 4. ACTIVE LINK TRACKER: Highlights the nav button of the section you are in
    const sections = document.querySelectorAll('section, footer');
    const trackActiveSection = () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
                link.style.color = "#00fff2"; // Highlight color
            } else {
                link.style.color = "white";
            }
        });
    };

    // INITIALIZE ALL LISTENERS
    window.addEventListener('scroll', () => {
        revealOnScroll();
        headerScroll();
        trackActiveSection();
    });
    
    // Run once on load to show elements already in view
    revealOnScroll();
});


// THE FULL-STACK BRIDGE (Fetch API)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // UI Feedback
    const btn = document.getElementById('submitBtn');
    btn.innerText = "TRANSMITTING...";
    btn.disabled = true;

    const formData = {
        name: document.getElementById('senderName').value,
        email: document.getElementById('senderEmail').value,
        type: document.getElementById('projectType').value,
        message: document.getElementById('message').value
    };

    try {
        // Replace URL with your actual Java Spring Boot or Node.js endpoint
        const response = await fetch('https://your-api-link.com/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            formStatus.innerHTML = "<span style='color:#00fff2'>MISSION SUCCESS: DATA ENCRYPTED & SENT.</span>";
            contactForm.reset();
        } else {
            throw new Error();
        }
    } catch (err) {
        formStatus.innerHTML = "<span style='color:#ff4d4d'>TRANSMISSION ERROR: SERVER OFFLINE.</span>";
    } finally {
        btn.innerText = "DEPLOY MESSAGE";
        btn.disabled = false;
    }
});
