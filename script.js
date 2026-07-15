document.addEventListener('DOMContentLoaded', () => {

  // Remove page-load loading class sequence trigger
  window.addEventListener('load', () => {
    document.body.classList.remove('loading');
  });
  // Fallback if load event already fired or is slow
  setTimeout(() => {
    document.body.classList.remove('loading');
  }, 100);

  // Global mouse coordinates for cursor spotlight
  let mouseX = -500;
  let mouseY = -500;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // -------------------------------------------------------------
  // 1. Navigation Scroll, Active Highlight & Hover Slider Backdrop Tracker
  // -------------------------------------------------------------
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section, footer');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');
  
  const navSlider = document.getElementById('nav-slider');
  const navMenu = document.getElementById('desktop-nav');

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      const linkRect = link.getBoundingClientRect();
      const menuRect = navMenu.getBoundingClientRect();
      
      const left = linkRect.left - menuRect.left;
      const width = linkRect.width;

      navSlider.style.opacity = '1';
      navSlider.style.width = `${width}px`;
      navSlider.style.transform = `translateX(${left}px) translateY(-50%)`;
    });
  });

  navMenu.addEventListener('mouseleave', () => {
    navSlider.style.opacity = '0';
  });

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let currentSectionId = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}` || (currentSectionId === 'contact' && href === '#contact')) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // -------------------------------------------------------------
  // 2. Cinematic Scroll Reveal Entrance Animations
  // -------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-hero, .reveal-about, .reveal-skills, .reveal-projects, .reveal-certs, .reveal-contact');
  
  // Set stagger transition delays
  const skillRows = document.querySelectorAll('.reveal-skills .skills-showcase-row');
  skillRows.forEach((row, i) => {
    row.style.transitionDelay = `${i * 0.14}s`;
  });

  const projectCards = document.querySelectorAll('.reveal-projects .project-card');
  projectCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.12}s`;
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Current Year Copyright auto update
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------------
  // 3. Premium Interactive Spotlight Card & Magnetic Button Effects
  // -------------------------------------------------------------
  // Card cursor spotlight & 3D tilt interaction
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      // Parallax Glass sheen reflection coordinate translation (-15px to 15px)
      const rx = (x / rect.width) * 30 - 15;
      const ry = (y / rect.height) * 30 - 15;
      card.style.setProperty('--rx', rx);
      card.style.setProperty('--ry', ry);

      // 3D Tilt calculation (max 6 degrees tilt)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * -6;
      const tiltY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s';

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.setProperty('--rx', '0');
      card.style.setProperty('--ry', '0');
    });
  });

  // Magnetic displacement on buttons and social icons
  const magnetics = document.querySelectorAll('.btn, .nav-cta, .social-link');
  magnetics.forEach(elem => {
    const isSocial = elem.classList.contains('social-link');
    elem.addEventListener('mousemove', (e) => {
      const rect = elem.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const scaleFactor = isSocial ? ' scale(1.08) translateY(-2px)' : '';
      elem.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)${scaleFactor}`;
    });
    elem.addEventListener('mouseleave', () => {
      elem.style.transform = '';
    });
  });

  // -------------------------------------------------------------
  // 4. Random Developer Workflow & Dynamic 2-Tab Limiter Script
  // -------------------------------------------------------------
  const projectFiles = [
    {
      name: 'Dashboard.tsx',
      icon: '⚛️',
      rawLines: [
        'export default function Dashboard() {',
        '  const [data, setData] = useState([]);',
        '  useEffect(() => {',
        '    fetchData().then(setData);',
        '  }, []);'
      ],
      highlightedLines: [
        '<span class="c-keyword">export default function</span> <span class="c-func">Dashboard</span>() {',
        '  <span class="c-keyword">const</span> [data, setData] = <span class="c-func">useState</span>([]);',
        '  <span class="c-func">useEffect</span>(() =&gt; {',
        '    <span class="c-func">fetchData</span>().<span class="c-func">then</span>(setData);',
        '  }, []);'
      ]
    },
    {
      name: 'api.ts',
      icon: '⚛️',
      rawLines: [
        'export async function fetchData() {',
        '  const res = await fetch("/api/v1/status");',
        '  const body = await res.json();',
        '  return body.data;',
        '}'
      ],
      highlightedLines: [
        '<span class="c-keyword">export async function</span> <span class="c-func">fetchData</span>() {',
        '  <span class="c-keyword">const</span> res = <span class="c-keyword">await</span> <span class="c-func">fetch</span>(<span class="c-str">"/api/v1/status"</span>);',
        '  <span class="c-keyword">const</span> body = <span class="c-keyword">await</span> res.<span class="c-func">json</span>();',
        '  <span class="c-keyword">return</span> body.data;',
        '}'
      ]
    },
    {
      name: 'server.js',
      icon: '⚙️',
      rawLines: [
        "const express = require('express');",
        "const app = express();",
        "app.get('/health', (req, res) => {",
        "  res.status(200).send({ status: 'OK' });",
        "});"
      ],
      highlightedLines: [
        '<span class="c-keyword">const</span> express = <span class="c-func">require</span>(<span class="c-str">\'express\'</span>);',
        '<span class="c-keyword">const</span> app = <span class="c-func">express</span>();',
        'app.<span class="c-func">get</span>(<span class="c-str">\'/health\'</span>, (req, res) =&gt; {',
        '  res.<span class="c-func">status</span>(200).<span class="c-func">send</span>({ status: <span class="c-str">\'OK\'</span> });',
        '});'
      ]
    },
    {
      name: 'database.sql',
      icon: '📊',
      rawLines: [
        'SELECT * FROM users',
        "WHERE status = 'active'",
        'ORDER BY created_at DESC',
        'LIMIT 10;'
      ],
      highlightedLines: [
        '<span class="c-keyword">SELECT</span> * <span class="c-keyword">FROM</span> users',
        '<span class="c-keyword">WHERE</span> status = <span class="c-str">\'active\'</span>',
        '<span class="c-keyword">ORDER BY</span> created_at <span class="c-keyword">DESC</span>',
        '<span class="c-keyword">LIMIT</span> 10;'
      ]
    },
    {
      name: 'styles.css',
      icon: '🌐',
      rawLines: [
        '.card {',
        '  background: rgba(255, 255, 255, 0.05);',
        '  backdrop-filter: blur(12px);',
        '  border: 1px solid rgba(255, 255, 255, 0.1);',
        '}'
      ],
      highlightedLines: [
        '<span class="c-keyword">.card</span> {',
        '  background: <span class="c-func">rgba</span>(255, 255, 255, 0.05);',
        '  backdrop-filter: <span class="c-func">blur</span>(12px);',
        '  border: 1px solid <span class="c-func">rgba</span>(255, 255, 255, 0.1);',
        '}'
      ]
    },
    {
      name: 'app.py',
      icon: '🐍',
      rawLines: [
        '@app.route("/predict", methods=["POST"])',
        'def predict():',
        '    data = request.get_json()',
        '    prediction = model.predict(data)',
        '    return jsonify(prediction)'
      ],
      highlightedLines: [
        '<span class="c-func">@app.route</span>(<span class="c-str">"/predict"</span>, methods=[<span class="c-str">"POST"</span>])',
        '<span class="c-keyword">def</span> <span class="c-func">predict</span>():',
        '    data = request.get_json()',
        '    prediction = model.<span class="c-func">predict</span>(data)',
        '    <span class="c-keyword">return</span> <span class="c-func">jsonify</span>(prediction)'
      ]
    },
    {
      name: 'AuthService.java',
      icon: '☕',
      rawLines: [
        'public class AuthService {',
        '    public boolean verifyToken(String token) {',
        '        Claims claims = jwt.parse(token);',
        '        return !claims.isExpired();',
        '    }',
        '}'
      ],
      highlightedLines: [
        '<span class="c-keyword">public class</span> <span class="c-func">AuthService</span> {',
        '    <span class="c-keyword">public boolean</span> <span class="c-func">verifyToken</span>(String token) {',
        '        Claims claims = jwt.<span class="c-func">parse</span>(token);',
        '        <span class="c-keyword">return</span> !claims.<span class="c-func">isExpired</span>();',
        '    }',
        '}'
      ]
    },
    {
      name: 'Graph.cpp',
      icon: '⚙️',
      rawLines: [
        'void addEdge(int u, int v, int w) {',
        '    adj[u].push_back({v, w});',
        '    adj[v].push_back({u, w});',
        '}'
      ],
      highlightedLines: [
        '<span class="c-keyword">void</span> <span class="c-func">addEdge</span>(<span class="c-keyword">int</span> u, <span class="c-keyword">int</span> v, <span class="c-keyword">int</span> w) {',
        '    adj[u].<span class="c-func">push_back</span>({v, w});',
        '    adj[v].<span class="c-func">push_back</span>({u, w});',
        '}'
      ]
    },
    {
      name: 'README.md',
      icon: '📝',
      rawLines: [
        '# Premium Web App',
        '- Run `npm install`',
        '- Run `npm run dev`',
        '- Deploy with Netlify'
      ],
      highlightedLines: [
        '<span class="c-keyword"># Premium Web App</span>',
        '<span class="c-str">- Run `npm install`</span>',
        '<span class="c-str">- Run `npm run dev`</span>',
        '<span class="c-str">- Deploy with Netlify</span>'
      ]
    }
  ];

  let activeIndex = -1;
  let openTabs = []; // Array storing current open tabs (max 2 objects: { name, icon })
  let activeTabName = '';
  const explorerFiles = document.querySelectorAll('.explorer-file');
  const tabsBar = document.getElementById('editor-tabs-bar');
  const codeBody = document.getElementById('editor-code-body');

  // Synchronize dynamic tab views and explorer states
  const updateWorkspaceUI = (fileName) => {
    explorerFiles.forEach(file => {
      if (file.getAttribute('data-filename') === fileName) {
        file.classList.add('active');
      } else {
        file.classList.remove('active');
      }
    });

    // Sync tab HTML nodes with active classes
    const tabNodes = tabsBar.querySelectorAll('.editor-tab');
    tabNodes.forEach(tabNode => {
      if (tabNode.getAttribute('data-filename') === fileName) {
        tabNode.classList.add('active');
      } else {
        tabNode.classList.remove('active');
      }
    });
  };

  // Renders the tab nodes dynamically (maximum of 2 tabs)
  const renderTabsDOM = () => {
    tabsBar.innerHTML = '';
    openTabs.forEach(tab => {
      const tabDiv = document.createElement('div');
      tabDiv.className = 'editor-tab';
      tabDiv.setAttribute('data-filename', tab.name);
      
      const iconSpan = document.createElement('span');
      iconSpan.className = 'tab-icon';
      iconSpan.textContent = tab.icon + ' ';
      
      tabDiv.appendChild(iconSpan);
      tabDiv.append(tab.name);
      
      tabsBar.appendChild(tabDiv);
    });
  };

  const openFileInTabs = (fileName, fileIcon) => {
    const existingIndex = openTabs.findIndex(t => t.name === fileName);
    
    if (existingIndex !== -1) {
      activeTabName = fileName;
    } else {
      // If 2 tabs are already open, slide out the oldest inactive one
      if (openTabs.length >= 2) {
        const activeIdx = openTabs.findIndex(t => t.name === activeTabName);
        const inactiveIdx = activeIdx === 0 ? 1 : 0;
        openTabs.splice(inactiveIdx, 1);
      }
      openTabs.push({ name: fileName, icon: fileIcon });
      activeTabName = fileName;
    }
    renderTabsDOM();
    updateWorkspaceUI(fileName);
  };

  const getNextRandomIndex = () => {
    let nextIndex = activeIndex;
    while (nextIndex === activeIndex || nextIndex === -1) {
      nextIndex = Math.floor(Math.random() * projectFiles.length);
    }
    return nextIndex;
  };

  const startRandomCodingWorkflow = async () => {
    while (true) {
      activeIndex = getNextRandomIndex();
      const currentFile = projectFiles[activeIndex];
      
      // Manage Sliding Tabs Bar
      openFileInTabs(currentFile.name, currentFile.icon);
      
      // 1. Character-by-character typing loop
      for (let lineIdx = 0; lineIdx < currentFile.rawLines.length; lineIdx++) {
        const lineText = currentFile.rawLines[lineIdx];
        const lineDiv = document.createElement('div');
        lineDiv.className = 'code-line';
        codeBody.appendChild(lineDiv);

        for (let charIdx = 0; charIdx < lineText.length; charIdx++) {
          const char = lineText[charIdx];
          lineDiv.textContent += char;

          // Cadence speed: 20ms - 48ms
          let typingDelay = Math.random() * 28 + 20;

          if (char === ';' || char === '}') {
            typingDelay = 400;
          }
          await new Promise(resolve => setTimeout(resolve, typingDelay));
        }

        lineDiv.innerHTML = currentFile.highlightedLines[lineIdx];
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      // 2. Pause showing completed block
      await new Promise(resolve => setTimeout(resolve, 3500));

      // 3. Deletion Backspacing Phase (Character by character from the end)
      while (codeBody.hasChildNodes()) {
        const lastLine = codeBody.lastChild;
        if (!lastLine) break;

        const originalHTML = currentFile.highlightedLines[codeBody.childNodes.length - 1];
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = originalHTML;
        let textContent = tempDiv.textContent;

        while (textContent.length > 0) {
          textContent = textContent.slice(0, -1);
          lastLine.textContent = textContent;
          await new Promise(resolve => setTimeout(resolve, Math.random() * 10 + 12));
        }

        codeBody.removeChild(lastLine);
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      await new Promise(resolve => setTimeout(resolve, 400));
    }
  };

  // Launch automatic decoupled workflow simulation
  startRandomCodingWorkflow();

  // -------------------------------------------------------------
  // 5. Interactive 3D Workspace tilt physics (Parallax displacement)
  // -------------------------------------------------------------
  const heroVisual = document.getElementById('hero-visual-container');
  const workspace = document.querySelector('.workspace-composition');
  
  if (heroVisual && workspace) {
    let tX = 0, tY = 0;
    let cX = 0, cY = 0;

    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      tX = x / (rect.width / 2);
      tY = y / (rect.height / 2);
    });

    heroVisual.addEventListener('mouseleave', () => {
      tX = 0;
      tY = 0;
    });

    const updateTilt = () => {
      cX += (tX - cX) * 0.08;
      cY += (tY - cY) * 0.08;
      
      workspace.style.transform = `rotateY(${-8 + cX * 7}deg) rotateX(${5 - cY * 6}deg)`;
      requestAnimationFrame(updateTilt);
    };

    updateTilt();
  }

  // -------------------------------------------------------------
  // 6. Fixed Backdrop Canvas: High-Visibility Technology Environment
  // -------------------------------------------------------------
  const canvas = document.getElementById('global-backdrop-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0;
    
    let lightingBlobs = [];
    let nodes = [];
    let circuitPaths = [];
    let binaryBits = [];

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      initBackdrop();
    };

    class LightBlob {
      constructor(colorHex, rMin, rMax) {
        this.color = colorHex;
        this.r = Math.random() * (rMax - rMin) + rMin;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
      }

      update() {
        const driftTime = Date.now() * 0.0003;
        this.x += this.vx + Math.sin(driftTime + this.x * 0.01) * 0.15;
        this.y += this.vy + Math.cos(driftTime + this.y * 0.01) * 0.15;

        if (this.x < -this.r) this.x = width + this.r;
        if (this.x > width + this.r) this.x = -this.r;
        if (this.y < -this.r) this.y = height + this.r;
        if (this.y > height + this.r) this.y = -this.r;
      }

      draw() {
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'rgba(4, 4, 6, 0)');
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class NetworkNode {
      constructor() {
        this.reset(true);
      }

      reset(initPhase = false) {
        this.x = Math.random() * width;
        this.y = initPhase ? Math.random() * height : height + 50;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = -(Math.random() * 0.22 + 0.12);
        this.radius = Math.random() * 2.5 + 2;
        this.depth = Math.random() * 0.7 + 0.3;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Mouse spotlight physics
        const scrollOffset = window.scrollY * this.depth * 0.16;
        const renderY = this.y - scrollOffset;
        const dx = this.x - mouseX;
        const dy = renderY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const force = (180 - dist) * 0.02 * this.depth;
          this.x += (dx / dist) * force;
          this.y += (dy / dist) * force;
        }

        if (this.y < -50 || this.x < -50 || this.x > width + 50) {
          this.reset(false);
        }
      }

      draw() {
        const scrollOffset = window.scrollY * this.depth * 0.16;
        const renderY = this.y - scrollOffset;
        
        if (renderY > -50 && renderY < height + 50) {
          ctx.beginPath();
          ctx.arc(this.x, renderY, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(129, 140, 248, ${this.depth * 0.35})`;
          ctx.fill();
        }
      }
    }

    class BinaryBit {
      constructor() {
        this.reset(true);
      }

      reset(initPhase = false) {
        this.x = Math.random() * width;
        this.y = initPhase ? Math.random() * height : height + 30;
        this.text = Math.random() > 0.5 ? '1' : '0';
        this.depth = Math.random() * 0.55 + 0.25;
        this.vy = -(Math.random() * 0.3 + 0.15);
        this.opacity = Math.random() * 0.15 + 0.08;
      }

      update() {
        this.y += this.vy;
        
        // Mouse spotlight physics
        const scrollOffset = window.scrollY * this.depth * 0.16;
        const renderY = this.y - scrollOffset;
        const dx = this.x - mouseX;
        const dy = renderY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) * 0.015 * this.depth;
          this.x += (dx / dist) * force;
          this.y += (dy / dist) * force;
        }

        if (this.y < -30) {
          this.reset(false);
        }
      }

      draw() {
        const scrollOffset = window.scrollY * this.depth * 0.16;
        const renderY = this.y - scrollOffset;

        if (renderY > -30 && renderY < height + 30) {
          ctx.font = '10.5px "Geist Mono", monospace';
          ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
          ctx.fillText(this.text, this.x, renderY);
        }
      }
    }

    const initBackdrop = () => {
      // 3 Drifting Aurora background panels (Indigo, Cyan, and slow Purple)
      lightingBlobs = [
        new LightBlob('rgba(129, 140, 248, 0.18)', 400, 600),
        new LightBlob('rgba(6, 182, 212, 0.14)', 420, 650),
        new LightBlob('rgba(167, 139, 250, 0.12)', 450, 700)
      ];

      nodes = [];
      const nodeCount = Math.floor(width / 50);
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new NetworkNode());
      }

      binaryBits = [];
      const bitCount = Math.floor(width / 38);
      for (let i = 0; i < bitCount; i++) {
        binaryBits.push(new BinaryBit());
      }

      circuitPaths = [];
      const pathCount = 10;
      for (let i = 0; i < pathCount; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        const len1 = Math.random() * 150 + 90;
        const angle = Math.random() > 0.5 ? Math.PI / 4 : -Math.PI / 4;
        const len2 = Math.random() * 90 + 50;

        circuitPaths.push({
          x1: startX,
          y1: startY,
          x2: startX + len1,
          y2: startY,
          x3: startX + len1 + len2 * Math.cos(angle),
          y3: startY + len2 * Math.sin(angle),
          depth: Math.random() * 0.45 + 0.25,
          progress: Math.random()
        });
      }
    };

    const drawBlueprintGrid = () => {
      const gridSize = 140;
      ctx.strokeStyle = 'rgba(23, 24, 31, 0.4)';
      ctx.lineWidth = 0.5;

      const scrollOffset = (window.scrollY * 0.08) % gridSize;

      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -scrollOffset; y < height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Intersect dots pulse slowly over time (twinkling grid)
      const pulse = Math.sin(Date.now() * 0.0015) * 0.06 + 0.14;
      ctx.fillStyle = `rgba(129, 140, 248, ${pulse})`;
      for (let x = 0; x < width; x += gridSize) {
        for (let y = -scrollOffset; y < height + gridSize; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawCircuitTraces = () => {
      circuitPaths.forEach(path => {
        const scrollOffset = window.scrollY * path.depth * 0.16;
        
        const rY1 = path.y1 - scrollOffset;
        const rY2 = path.y2 - scrollOffset;
        const rY3 = path.y3 - scrollOffset;

        ctx.beginPath();
        ctx.moveTo(path.x1, rY1);
        ctx.lineTo(path.x2, rY2);
        ctx.lineTo(path.x3, rY3);
        
        ctx.strokeStyle = `rgba(6, 182, 212, ${path.depth * 0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(path.x1, rY1, 3, 0, Math.PI * 2);
        ctx.arc(path.x3, rY3, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${path.depth * 0.4})`;
        ctx.fill();

        // Traveling Neon pulses along the blueprint traces
        path.progress += 0.003;
        if (path.progress > 1) path.progress = 0;

        let px, py;
        if (path.progress < 0.6) {
          const t = path.progress / 0.6;
          px = path.x1 + (path.x2 - path.x1) * t;
          py = rY1 + (rY2 - rY1) * t;
        } else {
          const t = (path.progress - 0.6) / 0.4;
          px = path.x2 + (path.x3 - path.x2) * t;
          py = rY2 + (rY3 - rY2) * t;
        }

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.9)';
        ctx.shadowColor = '#06B6D4';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const drawBackdrop = () => {
      ctx.fillStyle = '#040406';
      ctx.fillRect(0, 0, width, height);

      lightingBlobs.forEach(blob => {
        blob.update();
        blob.draw();
      });

      drawBlueprintGrid();
      drawCircuitTraces();

      // Soft ambient cursor spotlight follows mouse movement across the website canvas
      const mouseGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 320);
      mouseGrad.addColorStop(0, 'rgba(129, 140, 248, 0.025)');
      mouseGrad.addColorStop(1, 'rgba(4, 4, 6, 0)');
      ctx.fillStyle = mouseGrad;
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 320, 0, Math.PI * 2);
      ctx.fill();

      binaryBits.forEach(bit => {
        bit.update();
        bit.draw();
      });

      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw();
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 115) {
            const p1 = nodes[i];
            const p2 = nodes[j];
            const depthAvg = (p1.depth + p2.depth) / 2;
            
            const scrollOffset1 = window.scrollY * p1.depth * 0.16;
            const scrollOffset2 = window.scrollY * p2.depth * 0.16;
            
            const rY1 = p1.y - scrollOffset1;
            const rY2 = p2.y - scrollOffset2;

            // Constellation Cursor proximity glow booster
            const midX = (p1.x + p2.x) / 2;
            const midY = (rY1 + rY2) / 2;
            const dxM = midX - mouseX;
            const dyM = midY - mouseY;
            const distM = Math.sqrt(dxM * dxM + dyM * dyM);
            let glowBonus = 0;
            if (distM < 200) {
              glowBonus = ((200 - distM) / 200) * 0.22;
            }

            const alpha = Math.max(0.01, Math.min(0.18, (115 - dist) / 115 * 0.18)) * depthAvg + glowBonus;

            if (rY1 > -50 && rY1 < height + 50 && rY2 > -50 && rY2 < height + 50) {
              ctx.beginPath();
              ctx.moveTo(p1.x, rY1);
              ctx.lineTo(p2.x, rY2);
              ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
              ctx.lineWidth = glowBonus > 0 ? 0.75 : 0.5;
              ctx.stroke();
            }
          }
        }
      }
    };

    let animationFrameId;
    const tick = () => {
      drawBackdrop();
      animationFrameId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    tick();
  }

  // -------------------------------------------------------------
  // 7. Live Interactive Terminal Simulator
  // -------------------------------------------------------------
  const termBody = document.getElementById('mock-terminal-body');
  if (termBody) {
    const terminalLogs = [
      { type: 'command', text: 'shaiza:~$ npm run build' },
      { type: 'output', text: 'building client bundles...' },
      { type: 'output', text: '✓ 14 chunks optimized (840ms)' },
      { type: 'output', text: 'dist/index.html   (14.2 kB)' },
      { type: 'output', text: 'dist/assets/index.js   (114.5 kB)' },
      { type: 'output', text: 'dist/assets/style.css  (32.4 kB)' },
      { type: 'output', text: '✔ compilation complete!' },
      { type: 'command', text: 'shaiza:~$ netlify deploy --prod' },
      { type: 'output', text: 'deploying site contents...' },
      { type: 'output', text: '✔ site deployed to CDN!' },
      { type: 'output', text: 'URL: https://shaizaanwar.netlify.app' },
      { type: 'command', text: 'shaiza:~$ _' }
    ];

    let currentLogIndex = 0;
    
    const runTerminalCycle = async () => {
      termBody.innerHTML = '';
      currentLogIndex = 0;

      while (currentLogIndex < terminalLogs.length) {
        const log = terminalLogs[currentLogIndex];
        const lineDiv = document.createElement('div');
        
        if (log.type === 'command') {
          lineDiv.className = 'term-line';
          // Simulate keyboard typing cadence
          lineDiv.textContent = '';
          termBody.appendChild(lineDiv);

          const chars = log.text;
          for (let i = 0; i < chars.length; i++) {
            lineDiv.textContent += chars[i];
            await new Promise(r => setTimeout(r, Math.random() * 30 + 15));
          }
        } else {
          lineDiv.className = 'term-line-output';
          lineDiv.textContent = log.text;
          termBody.appendChild(lineDiv);
        }

        // Keep terminal scrolled to bottom
        termBody.scrollTop = termBody.scrollHeight;
        
        currentLogIndex++;
        // Short delay between execution logs
        await new Promise(r => setTimeout(r, 650));
      }

      // Restart cycle after brief delay
      setTimeout(runTerminalCycle, 15000);
    };

    runTerminalCycle();
  }
});
