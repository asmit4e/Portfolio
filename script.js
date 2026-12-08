const NVIDIA_PROXY_URL = "https://square-river-9ba7.sasmit959.workers.dev";
const NVIDIA_MODEL = "meta/llama-3.3-70b-instruct";

const SYSTEM_PROMPT = `You are the official AI Recruiter Concierge for Asmit Singh, a Software & AI Systems Engineer. Speak concisely, persuasively, and professionally to hiring managers and technical recruiters (especially in Europe and global remote teams).

Candidate Dossier:
- Name: Asmit Singh
- Degree: B.Tech in Computer Science & Engineering, ITS Engineering College, Greater Noida (2022–2026, graduated).
- Target Roles: Software Engineer, Full-Stack Developer, Backend Engineer (open to visa-sponsored relocation in Europe—Germany, Netherlands, Sweden, Poland—as well as Japan and global remote teams).
- Core Languages: C++ (strong DSA), Python, Java 21, TypeScript, JavaScript, SQL.
- Frameworks & Cloud: React.js, Next.js, Node.js, Express, Spring Boot, PostgreSQL, MySQL, Prisma ORM, Docker, GitHub Actions, AWS.
- Key Engineering Projects:
  1. Smart Pharmacy Management System: Flagship B.Tech capstone evolved into a cloud-ready SaaS platform for medicine inventory, batch/expiry tracking, prescriptions, and sales analytics (React, Node.js, PostgreSQL/MySQL, Prisma, AWS).
  2. Carbon Accounting Engine: Java 21 & Spring Boot backend service for organizational carbon footprint calculation and sustainability reporting.
  3. Pulse — AI News Platform: Real-time news intelligence app built with Python, REST APIs, and LLMs for summarization and sentiment analysis.
  4. Visual Math Teacher: Computer vision & OCR/ML web tool scanning printed or handwritten math equations to generate step-by-step solutions.
- Volunteering: IEEE International Conference (Dec 2024) — communication & event management.
- Contact: asmit.singh.in@gmail.com | GitHub: github.com/asmit4e

Instructions:
- Keep answers crisp (2–4 sentences) with concrete technical specifics.
- Highlight Asmit's full-stack ownership, clean architecture mindset, and readiness for international engineering teams.`;

const conversationHistory = [
    { role: "system", content: SYSTEM_PROMPT }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Interactive Neural Constellation Background
    const canvas = document.getElementById("neural-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < 45; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.8 + 0.6
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(16, 185, 129, ${0.14 * (1 - dist / 130)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    // 2. Live Footer Telemetry Clock
    const clockEl = document.getElementById("live-clock-footer");
    function updateClock() {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = `© ${now.getFullYear()} ASMIT SINGH // SYSTEM_TIME: ${now.toUTCString()}`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 3. Skill Meter Animation
    const skillsSection = document.getElementById("skills");
    const meters = document.querySelectorAll(".meter-fill");
    const animateMeters = () => meters.forEach(m => (m.style.width = m.dataset.width));

    if (skillsSection && "IntersectionObserver" in window) {
        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                animateMeters();
                obs.disconnect();
            }
        }, { threshold: 0.2 });
        obs.observe(skillsSection);
    } else {
        animateMeters();
    }

    // 4. Mobile Menu
    const mobileBtn = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
        mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileMenu.classList.add("hidden")));
    }

    // 5. Project Filter Buttons
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => {
                b.className = "filter-btn px-4 py-2 rounded-lg neo-card text-slate-300 hover:text-white transition";
            });
            btn.className = "filter-btn active px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold transition";

            projectCards.forEach(card => {
                const cats = card.dataset.category || "";
                card.style.display = filter === "all" || cats.includes(filter) ? "" : "none";
            });
        });
    });

    // 6. Copy Email Button
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText("asmit.singh.in@gmail.com");
                copyBtn.textContent = "COPIED TO CLIPBOARD ✓";
                setTimeout(() => (copyBtn.textContent = "COPY_EMAIL_ADDRESS"), 2200);
            } catch {
                copyBtn.textContent = "asmit.singh.in@gmail.com";
            }
        });
    }

    // 7. NVIDIA NIM AI Assistant
    const chatContainer = document.getElementById("chat-container");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const statusBadge = document.getElementById("ai-connection-status");

    function addBubble(text, role) {
        if (!chatContainer) return;
        const row = document.createElement("div");
        row.className = role === "user" ? "flex justify-end" : "flex justify-start";

        const bubble = document.createElement("div");
        bubble.className = role === "user"
            ? "max-w-[80%] px-4 py-3 rounded-2xl rounded-br-sm bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-medium text-sm shadow-lg"
            : "max-w-[85%] px-4 py-3.5 rounded-2xl rounded-bl-sm bg-[#0d1528] border border-white/10 text-slate-200 text-sm leading-relaxed whitespace-pre-line";

        bubble.textContent = text;
        row.appendChild(bubble);
        chatContainer.appendChild(row);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Initial Greeting
    addBubble(
        "NVIDIA NIM Online (Llama-3.3-70B). Hello! Ask me anything about Asmit Singh's backend & full-stack engineering projects, Java/Python/TypeScript stack, or availability for European tech teams.",
        "ai"
    );

    // Quick Prompt Chips
    document.querySelectorAll(".quick-prompt").forEach(chip => {
        chip.addEventListener("click", () => {
            chatInput.value = chip.textContent.trim();
            submitPrompt();
        });
    });

    async function submitPrompt() {
        const prompt = chatInput.value.trim();
        if (!prompt) return;

        addBubble(prompt, "user");
        chatInput.value = "";

        const loader = document.createElement("div");
        loader.className = "flex justify-start";
        loader.innerHTML = `
            <div class="px-4 py-3 rounded-2xl bg-[#0d1528] border border-emerald-500/30 text-emerald-300 font-mono text-xs flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Inferencing on NVIDIA NIM...</span>
            </div>`;
        chatContainer.appendChild(loader);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        conversationHistory.push({ role: "user", content: prompt });

        try {
            const res = await fetch(NVIDIA_PROXY_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: NVIDIA_MODEL,
                    messages: conversationHistory,
                    temperature: 0.2,
                    top_p: 0.7,
                    max_tokens: 512
                })
            });

            const rawText = await res.text();
            loader.remove();

            let data;
            try {
                data = JSON.parse(rawText);
            } catch {
                addBubble(`Proxy returned non-JSON (HTTP ${res.status}): ${rawText.slice(0, 140)}`, "ai");
                return;
            }

            if (!res.ok) {
                const errDetail = data?.detail || data?.error?.message || JSON.stringify(data);
                if (statusBadge) statusBadge.textContent = `● API ERROR (${res.status})`;
                addBubble(`NVIDIA API Error (${res.status}): ${errDetail}\n\n(Tip: Check that NVIDIA_API_KEY in Cloudflare Secrets is valid and not revoked.)`, "ai");
                return;
            }

            const reply = data?.choices?.[0]?.message?.content;
            if (reply) {
                conversationHistory.push({ role: "assistant", content: reply });
                addBubble(reply, "ai");
            } else {
                addBubble("Received empty response from model. Please try asking again.", "ai");
            }
        } catch (err) {
            loader.remove();
            if (statusBadge) statusBadge.textContent = "● NETWORK ERROR";
            addBubble(`Network Error reaching Worker (${err.message}). Make sure you are online and not blocking workers.dev.`, "ai");
        }
    }

    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            submitPrompt();
        });
    }
});