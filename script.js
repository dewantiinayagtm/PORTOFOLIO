window.addEventListener("mousemove", function(e) {
    const bgVideo = document.getElementById("parallax-bg");
    if (!bgVideo) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    bgVideo.style.transform = `translate3d(${-x * 28}px, ${-y * 20}px, 0) scale(1.08)`;
});

const heroVideo = document.getElementById("parallax-bg");
if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.play().catch(function() {});
    setInterval(function() {
        const s1 = document.getElementById("slide1");
        if (heroVideo.paused && s1 && s1.classList.contains("active-page")) {
            heroVideo.play().catch(function() {});
        }
    }, 1000);
}


const focuses = [
    "<strong>Web Dev &amp; UI/UX</strong>",
    "<strong>Creative Writing</strong>",
    "<strong>Digital Art</strong>"
];

function switchFocus(index, btn) {
    document.querySelectorAll(".c-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const detail = document.getElementById("focus-detail");
    if (detail) detail.innerHTML = focuses[index];
}


(function initVictorianRoles() {
    const roleEl = document.getElementById("victorian-role");
    if (!roleEl) return;

    const VictorianRoles = [
        "Information Technology Student",
        "Web Developer",
        "UI/UX Designer",
        "Creative Writer",
        "Beginner Digital Artist"
    ];

    let idx = 0;
    setInterval(function() {
        roleEl.classList.add("fade-out");
        setTimeout(function() {
            idx = (idx + 1) % VictorianRoles.length;
            roleEl.textContent = VictorianRoles[idx];
            roleEl.classList.remove("fade-out");
        }, 400);
    }, 2400);
})();


function copyEmail() {
    navigator.clipboard.writeText("dewantiinayagtm@gmail.com").then(function() {
        const notif = document.getElementById("copy-notif");
        if (notif) {
            notif.style.opacity = "1";
            setTimeout(function() { notif.style.opacity = "0"; }, 2500);
        }
    });
}


(function initCrimsonStars() {
    const canvas = document.getElementById("crimson-stars");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function drawStar(cx, cy, size, alpha) {
        ctx.save();
        ctx.beginPath();
        ctx.translate(cx, cy);
        ctx.moveTo(0, -size * 2.2);
        ctx.quadraticCurveTo(0, 0, size * 2.2, 0);
        ctx.quadraticCurveTo(0, 0, 0, size * 2.2);
        ctx.quadraticCurveTo(0, 0, -size * 2.2, 0);
        ctx.quadraticCurveTo(0, 0, 0, -size * 2.2);
        ctx.fillStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.shadowColor = "rgba(220, 38, 38, 0.95)";
        ctx.shadowBlur = 14;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, size * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 202, 202, ${alpha})`;
        ctx.fill();
        ctx.restore();
    }

    const stars = Array.from({ length: 28 }, function() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 4 + 2.5,
            dx: (Math.random() - 0.5) * 0.35,
            dy: (Math.random() - 0.5) * 0.35,
            alpha: Math.random() * 0.6 + 0.3,
            pulse: (Math.random() * 0.015) + 0.005
        };
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(function(s) {
            s.x += s.dx;
            s.y += s.dy;
            s.alpha += s.pulse;
            if (s.alpha >= 0.95 || s.alpha <= 0.25) s.pulse *= -1;
            if (s.x < -20) s.x = canvas.width + 20;
            if (s.x > canvas.width + 20) s.x = -20;
            if (s.y < -20) s.y = canvas.height + 20;
            if (s.y > canvas.height + 20) s.y = -20;
            drawStar(s.x, s.y, s.size, s.alpha);
        });
        requestAnimationFrame(animate);
    }
    animate();
})();


(function initLotmBackgroundFog() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.zIndex = "12";
    canvas.style.pointerEvents = "none";
    canvas.style.mixBlendMode = "screen";
    canvas.style.opacity = "0.68";
    document.body.appendChild(canvas);

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener("resize", resize);

    const vsSource = `attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }`;
    const fsSource = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;

    float random(in vec2 _st) { return fract(sin(dot(_st.xy, vec2(12.9898, 78.233))) * 43758.5453123); }
    float noise(in vec2 _st) {
      vec2 i = floor(_st), f = fract(_st);
      float a = random(i), b = random(i + vec2(1.0, 0.0)), c = random(i + vec2(0.0, 1.0)), d = random(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }
    float fbm(in vec2 _st) {
      float v = 0.0, a = 0.5;
      vec2 shift = vec2(100.0);
      mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
      for (int i = 0; i < 5; ++i) { v += a * noise(_st); _st = rot * _st * 2.0 + shift; a *= 0.5; }
      return v;
    }

    void main() {
      vec2 st = gl_FragCoord.xy / u_resolution.xy * 3.0;
      st.x *= u_resolution.x / u_resolution.y;
      vec2 q = vec2(fbm(st + 0.03 * u_time), fbm(st + vec2(1.0)));
      vec2 r = vec2(fbm(st + 1.0 * q + vec2(1.7, 9.2) + 0.08 * u_time), fbm(st + 1.0 * q + vec2(8.3, 2.8) + 0.06 * u_time));
      float f = fbm(st + r);
      vec3 fogColor = mix(vec3(0.07, 0.08, 0.10), vec3(0.55, 0.58, 0.62), clamp((f * f) * 3.6, 0.0, 1.0));
      float alpha = clamp(f * 1.15 - 0.12, 0.0, 0.85);
      gl_FragColor = vec4(fogColor * alpha, alpha);
    }
  `;

    function compile(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(prog, "u_resolution");
    const timeLoc = gl.getUniformLocation(prog, "u_time");

    function render(ms) {
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, ms * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
})();


(function initLotmScrollBehavior() {
    const heroCenter = document.getElementById("parallax-text");
    const containers = document.querySelectorAll(".section-area .container");

    containers.forEach(c => c.classList.add("lotm-fade"));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            }
        });
    }, { threshold: 0.15 });

    containers.forEach(c => observer.observe(c));

    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        const h = window.innerHeight;
        if (heroCenter && y <= h) {
            const ratio = y / h;
            heroCenter.style.opacity = Math.max(0, 1 - ratio * 1.4);
            heroCenter.style.transform = `translateY(${y * 0.28}px)`;
        }
    }, { passive: true });


    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (!target) return;
            e.preventDefault();

            const startY = window.scrollY;
            const targetY = target.getBoundingClientRect().top + startY;
            const distance = targetY - startY;
            const duration = 700;
            let startTime = null;

            function easeInOutCubic(t) {
                return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            }

            function step(now) {
                if (!startTime) startTime = now;
                const p = Math.min((now - startTime) / duration, 1);
                window.scrollTo(0, startY + distance * easeInOutCubic(p));
                if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        });
    });
})();

const portfolioProjects = [{
        tag: "01 | FEATURED BUILD",
        title: "ELYSPHILIA",
        subtitle: "A creative platform to share and explore writing, art, and podcast, built for human-made works.",
        desc: "ElysPhiLia lets users publish poetry, short story, novel, series, fanfiction, art and podcast; label them with tags. Users can filter by tags to choose what they want to explore, and interact with each other directly in comments section and by giving kudos, with no ads and no algorithm fighting for your attention.",
        features: [
            "AUTOMATED EMAIL INVITE & INBOX SYSTEM POWERED BY MAILJET",
            "AI TEXT DETECTION AND GATEKEEPING VIA HUGGING FACE (FAKESPOT ROBERTA V1 ONNX)",
            "PUBLISH MULTI-CHAPTER WORKS, SERIES WITH ADVANCED TAGGING SYSTEM",
            "CUSTOM HTML/CSS WORK SKINS & COMMUNITY INTERACTION"
        ],
        tags: ["LARAVEL", "PHP & MYSQL", "HUGGING FACE ONNX", "MAILJET API"],
        link: "https://elysphilia.wasmer.app/",
        linkText: "VISIT ELYSPHILIA ↗",
        urlDisplay: "elysphilia.wasmer.app",
        roman: "I",
        visualTitle: "ELYSPHILIA v1.0",
        visualSub: "Laravel Archive • AI Detection • Mailjet",
        image: "preview-elysphilia.png"

    },

    {
        tag: "02 | WEB PROJECTS",
        title: "PERSONAL PORTFOLIO",
        subtitle: "My personal site to put my web projects, works, and hobbies in one place.",
        desc: "Designed and coded myself using HTML, CSS, JavaScript, and WebGL fog shaders. Built to be simple to navigate while keeping the visual atmosphere consistent across every page.",
        features: [
            "ANIMATED GRAY FOG & PARTICLE BACKGROUND",
            "INTERACTIVE FOCUS TABS & PROJECT SLIDER",
            "RESPONSIVE LAYOUT ACROSS DESKTOP & MOBILE",
            "EDITORIAL SERIF TYPOGRAPHY & DARK THEME"
        ],
        tags: ["HTML5", "CSS3", "JAVASCRIPT", "WEBGL"],
        link: "#slide1",
        linkText: "BACK TO TOP ↑",
        urlDisplay: "dewanti-inaya-gultom",
        roman: "II",
        visualTitle: "DEWANTI I. GULTOM",
        visualSub: "Full-Stack & UI/UX Portfolio",
        image: "{C14CCA81-81E0-40DF-9980-09CB497326AF}.png"
    },

    {
        tag: "03 | GAME UI/UX & PROTOTYPE",
        title: "ALPHA DRIVE ONE",
        subtitle: "Mobile game UI/UX concept and interactive prototype built in Figma.",
        desc: "Designed 20 connected mobile game screens covering title screens, character showcases, menus, and in-game navigation flows with interactive prototype transitions.",
        features: [
            "20 CONNECTED MOBILE GAME SCREENS",
            "INTERACTIVE PROTOTYPE FLOWS & MENU TRANSITIONS",
            "CHARACTER GALLERY & HUD/INTERFACE LAYOUTS",
            "DARK ATMOSPHERIC VISUAL STYLE & TYPOGRAPHY"
        ],
        tags: ["FIGMA", "GAME UI/UX", "MOBILE PROTOTYPE", "INTERFACE DESIGN"],
        link: "https://www.figma.com/proto/E0Vji7uwa3CciVX3tHb0my/ALPHA-DRIVE-ONE?node-id=27-8&p=f&t=7QKgFYanCUHTcH5L-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=27%3A8&show-proto-sidebar=1",
        linkText: "OPEN FIGMA PROTOTYPE ↗",
        urlDisplay: "figma.com / alpha-drive-one",
        roman: "III",
        visualTitle: "ALPHA DRIVE ONE",
        visualSub: "Mobile Game UI/UX Prototype",
        image: "preview-ald1.png"
    }



];

let activeProjectIdx = 0;

function selectProject(index) {
    if (index < 0) index = portfolioProjects.length - 1;
    if (index >= portfolioProjects.length) index = 0;
    activeProjectIdx = index;

    const stage = document.getElementById("project-display");
    if (!stage) return;

    stage.classList.add("switching");

    setTimeout(() => {
        const p = portfolioProjects[activeProjectIdx];
        document.getElementById("proj-tag").textContent = p.tag;
        document.getElementById("proj-title").textContent = p.title;
        document.getElementById("proj-subtitle").textContent = p.subtitle;
        document.getElementById("proj-desc").textContent = p.desc;

        document.getElementById("proj-features").innerHTML = p.features
            .map(f => `<li><span>❖</span> ${f}</li>`)
            .join("");


        document.getElementById("proj-tags").innerHTML = p.tags
            .map(t => `<span>${t}</span>`)
            .join("");

        const linkBtn = document.getElementById("proj-link");
        linkBtn.href = p.link;
        linkBtn.textContent = p.linkText;
        if (p.link.startsWith("#")) {
            linkBtn.removeAttribute("target");
        } else {
            linkBtn.setAttribute("target", "_blank");
        }

        document.getElementById("proj-url").textContent = p.urlDisplay;
        document.getElementById("proj-visual").innerHTML = p.image ?
            `<img src="${p.image}" alt="${p.title} Preview" />` :
            `<div class="preview-placeholder">
           <span class="preview-roman">${p.roman}</span>
           <h3>${p.visualTitle}</h3>
           <p>${p.visualSub}</p>
         </div>`;


        document.querySelectorAll(".sel-node").forEach((btn, idx) => {
            btn.classList.toggle("active", idx === activeProjectIdx);
        });

        stage.classList.remove("switching");
    }, 220);
}

function changeProject(step) {
    selectProject(activeProjectIdx + step);
}


function filterGallery(category, btn) {
    document.querySelectorAll(".g-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".gallery-card").forEach(card => {
        if (category === "all" || card.dataset.category === category) {
            card.classList.remove("hidden-card");
        } else {
            card.classList.add("hidden-card");
        }
    });
}

function openArtModal(imgSrc) {
    const modal = document.getElementById("gallery-modal");
    const content = document.getElementById("modal-content");
    content.innerHTML = `<img src="${imgSrc}" alt="Artwork Full View">`;
    modal.classList.add("open");
}

function openWritingModal() {
    const modal = document.getElementById("gallery-modal");
    const content = document.getElementById("modal-content");
    content.innerHTML = `
        <span class="g-cat">POETRY / PROSE</span>
        <h3 style="font-family:'Cinzel',serif; font-size:1.5rem; color:#f5f0e1; margin-bottom:18px;">JUDUL TULISAN KAMU</h3>
        <div class="full-writing-body" style="max-height:none;">
            <p>Tempelkan seluruh isi puisi atau cerpen lengkap kamu di sini.</p>
            <p>Paragraf kedua lengkap...</p>
            <p>Paragraf ketiga lengkap...</p>
        </div>
    `;
    modal.classList.add("open");
}

function closeGalleryModal(e, force = false) {
    if (force || e.target.id === "gallery-modal") {
        document.getElementById("gallery-modal").classList.remove("open");
    }
}


function openArtModal(cardElement) {
    const modal = document.getElementById("gallery-modal");
    const content = document.getElementById("modal-content");
    const img = cardElement.querySelector("img");
    if (!modal || !content || !img) return;

    content.innerHTML = `<img src="${img.src}" alt="${img.alt}" style="filter: none !important;">`;
    modal.classList.add("open");
}


function openWritingModal() {
    const modal = document.getElementById("gallery-modal");
    const content = document.getElementById("modal-content");
    if (!modal || !content) return;
    content.innerHTML = `
        <span class="g-cat">POETRY / PROSE</span>
        <h3 style="font-family:'Cinzel',serif; font-size:1.5rem; color:#f5f0e1; margin-bottom:18px;">JUDUL TULISAN KAMU</h3>
        <div class="full-writing-body" style="max-height:none;">
            <p>Tempelkan seluruh isi puisi atau cerpen lengkap kamu di sini.</p>
            <p>Paragraf kedua lengkap...</p>
            <p>Paragraf ketiga lengkap...</p>
        </div>
    `;
    modal.classList.add("open");
}

function closeGalleryModal(e, force = false) {
    const modal = document.getElementById("gallery-modal");
    if (!modal) return;
    if (force || e.target.id === "gallery-modal") {
        modal.classList.remove("open");
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("sender-name").value;
    const email = document.getElementById("sender-email").value;
    const msg = document.getElementById("sender-msg").value;

    const myEmail = "dewantiinayagtm@gmail.com"; // Ganti dengan alamat email asli kamu
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
}


const yearEl = document.getElementById("current-year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}