/* Seva First Innovation Fest: section behaviour.
   GSAP + ScrollTrigger drive the two scroll moments (vision word-highlight, experience photo chapters)
   and the countdown digits. Everything degrades to a readable still page without script or under
   reduced motion. */

(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

    /* ---------------- sectors (titles kept as on the live site) ---------------- */
    const SECTORS = [
        { name: "Agriculture", img: "sector-01-agri", themes: [
            "Farmer Income Protection, Market Access and Digital Crop-Loss Assessment",
            "Groundwater Security and Smart Agricultural Water Management",
            "Drought, Rainfall Variability and Climate-Resilient Farming",
            "Early Detection of Crop Pests, Diseases and Weather-Linked Crop Threats",
            "Post-Harvest Loss, Storage and Price Protection for Crops"] },
        { name: "Law and Order", img: "sector-11-law-and-order", themes: [
            "Missing Persons, Human Trafficking and Inter-District Case Matching",
            "Cyber-Fraud, Digital Extortion and Financial-Crime Intelligence",
            "Drug-Network Tracking, Youth Protection and Drug-Menace Reduction",
            "Predictive Public-Safety, Emergency Response and Beat Intelligence",
            "Organised Crime and Cross-Agency Intelligence Integration"] },
        { name: "Women and Child", img: "sector-08-social", themes: [
            "Women’s Everyday Safety, Safe Mobility and Digital Protection",
            "Anaemia, Malnutrition and Maternal–Child Nutrition Continuity",
            "Missing Children, Human Trafficking and Inter-District Rescue Coordination",
            "Adolescent Girls’ Health and Education Continuity",
            "Migrant and Seasonal-Worker Children: Childcare, Schooling and Protection Continuity"] },
        { name: "Urban Development", img: "sector-05-urban", themes: [
            "Monsoon-Resilient Cities: Urban Flooding, Drainage and Waterlogging",
            "Sewage, Urban Water Pollution and Wastewater Reuse",
            "Solid Waste Management, Waste Segregation, Circular Economy and Construction-Debris Management",
            "Affordable Housing, Slum Redevelopment and Basic-Service Assurance",
            "Sustainable Urban Growth, Land-Use and Municipal Asset Management"] },
        { name: "Health and Medical", img: "sector-02-health", themes: [
            "Maternal and Newborn Emergency Referral, Transport and Facility Coordination",
            "Climate-Sensitive Public-Health Early Warning",
            "Remote and Tribal Healthcare, Specialist Access and Smart Diagnostics and Pharmaceutical Research and Development",
            "Non-communicable and emerging lifestyle-oriented diseases",
            "Emerging technologies in healthcare including Robotics, Nanotechnology, etc. and Sustainable Medical Waste Management"] },
        { name: "Defence", img: "sector-09-disaster", themes: [
            "Defence MSME and Startup Supplier Qualification, Traceability and Supply-Chain Integration",
            "Indigenous Critical Components, Defence Electronics and Precision Manufacturing",
            "Shared Defence Testing, Certification and Prototype-to-Procurement Access",
            "Secure Drones, Counter-Drone Systems and Critical-Infrastructure Surveillance",
            "Predictive Maintenance, Defence MRO and Lifecycle Intelligence"] },
        { name: "Sustainability (Energy, Climate and Others)", img: "sector-04-environment", themes: [
            "Drought Resilience, Rainwater Harvesting and Groundwater Recharge",
            "Organic Farming and Zero Budget Natural Farming including Soil Health",
            "Renewable Energy, Storage and Distributed Clean Power for Rural and Urban State",
            "Industrial Decarbonisation, Pollution Control and Wastewater Reuse",
            "Using technological advancements for pollution mitigation, water conservation and waste management"] },
        { name: "Infrastructure and Mobility", img: "sector-07-manufacturing", themes: [
            "First- and Last-Mile Connectivity to Metro, Rail and Public Transport",
            "Automation in Traffic Management",
            "Emerging Growth Corridors and Automation in Freight Corridors",
            "Safe, Inclusive and Affordable Mobility for Women, Elderly and Persons with Disabilities",
            "Weather-Resilient Roads, Bridges and Critical Mobility Infrastructure"] },
        { name: "Emerging Technologies (AI, Blockchain and Others)", img: "sector-06-digital", themes: [
            "AI-Powered Citizen Services and Smart Governance for the State",
            "Marathi-First AI, Voice Technology and Inclusive Digital Access",
            "Trusted Digital Records, Blockchain and Interoperable Public Data",
            "Responsible AI, Deepfake Detection, Cyber Resilience and Digital Trust",
            "Emerging-Technology Infrastructure and Innovation Beyond Mumbai–Pune"] },
        { name: "Education and Employability", img: "sector-03-education", themes: [
            "Reliable, Secure and Glitch-Free Digital Entrance Examination Systems (MHT-CET, NEET)",
            "Examination Integrity, Candidate Verification and Transparent Grievance Redressal",
            "Intelligent Employer–Job Seeker Matchmaking and Verified Employment Connections",
            "AI-Based Career Guidance, Skill-Gap Identification and Learning-to-Career Pathways",
            "Apprenticeship, Internship, Placement and Employability Outcome Tracking"] },
        { name: "Others", img: "sector-10-tourism", themes: [
            "National Security Threats (e.g., Social Media / Illicit Foreign Funding)",
            "Tracking Urban Demographic Changes, Migration and Population Shifts",
            "Heat Protection for Blue-Collar Workers",
            "Bringing all persons, businesses, NGOs etc. working in respective fields under one umbrella",
            "Others"] }
    ];

    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    const grid = $("#sectorGrid");
    const dialog = $("#sectorDialog");
    if (grid) {
        grid.innerHTML = SECTORS.map((s, i) => `
            <li>
                <button type="button" class="sector-card" data-i="${i}" aria-haspopup="dialog">
                    <span class="sector-card__img"><img src="assets/sectors/${s.img}.webp" alt="" width="300" height="400" loading="lazy" decoding="async"></span>
                    <span class="sector-card__body">
                        <span class="sector-card__name">${esc(s.name)}</span>
                        <span class="sector-card__cta">View themes</span>
                    </span>
                </button>
            </li>`).join("") + `
            <li><a class="sector-note" href="#awards"><strong>Five winners in every sector.</strong><span>See the awards</span></a></li>`;

        grid.addEventListener("click", (e) => {
            const card = e.target.closest(".sector-card");
            if (!card || !dialog) return;
            const s = SECTORS[+card.dataset.i];
            $("#sdKicker").textContent = `Sector ${+card.dataset.i + 1} of ${SECTORS.length}`;
            $("#sdTitle").textContent = s.name;
            $("#sdList").innerHTML = s.themes.map((t) => `<li>${esc(t)}</li>`).join("");
            if (typeof dialog.showModal === "function") {
                dialog.showModal();
                if (window.gsap && !reduced) {
                    gsap.fromTo(dialog, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
                    gsap.fromTo($$("#sdList li"), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out", delay: 0.08 });
                }
            }
        });
    }
    if (dialog) {
        $("#sdClose").addEventListener("click", () => dialog.close());
        dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    }

    /* ---------------- countdown ---------------- */
    const cd = $("#countdown");
    if (cd) {
        const target = new Date(cd.dataset.countdown).getTime();
        const els = { d: $('[data-cd="d"]', cd), h: $('[data-cd="h"]', cd), m: $('[data-cd="m"]', cd), s: $('[data-cd="s"]', cd) };
        const last = {};
        const set = (k, v) => {
            if (last[k] === v) return;
            const first = last[k] === undefined;
            last[k] = v;
            const el = els[k];
            el.innerHTML = `<span class="cd-digit">${v}</span>`;
            if (!first && window.gsap && !reduced) {
                gsap.fromTo(el.firstChild, { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
            }
        };
        const tick = () => {
            let diff = Math.max(0, target - Date.now());
            const d = Math.floor(diff / 864e5); diff -= d * 864e5;
            const h = Math.floor(diff / 36e5); diff -= h * 36e5;
            const m = Math.floor(diff / 6e4); diff -= m * 6e4;
            const s = Math.floor(diff / 1e3);
            set("d", String(d).padStart(2, "0"));
            set("h", String(h).padStart(2, "0"));
            set("m", String(m).padStart(2, "0"));
            set("s", String(s).padStart(2, "0"));
            if (target - Date.now() <= 0) {
                const t = $(".fest__count-title");
                if (t) t.textContent = "The Fest is on";
                return;
            }
            setTimeout(tick, 1000 - (Date.now() % 1000));
        };
        tick();
    }

    /* ---------------- FAQ tabs ---------------- */
    const tabs = $$(".segmented [role=tab]");
    const qas = $$("#faqList .qa");
    tabs.forEach((tab) => tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        let first = true;
        qas.forEach((q) => {
            const show = tab.dataset.cat === "all" || q.dataset.cat === tab.dataset.cat;
            q.hidden = !show;
            q.open = show && first;
            if (show) first = false;
        });
        if (window.gsap && !reduced) {
            gsap.fromTo(qas.filter((q) => !q.hidden), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: "power2.out" });
        }
    }));

    /* ---------------- copy hashtags ---------------- */
    const copyBtn = $("#copyTags");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const text = $$("#hashtags span").map((s) => s.textContent).join(" ");
            try {
                await navigator.clipboard.writeText(text);
                copyBtn.textContent = "Hashtags copied";
            } catch (_) {
                copyBtn.textContent = "Select and copy the hashtags above";
            }
            setTimeout(() => { copyBtn.textContent = "Copy the hashtags"; }, 2400);
        });
    }

    /* ---------------- nav: active link follows the section in view ---------------- */
    const links = $$(".nav-list .nav-link");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                let id = en.target.id;
                if (id === "overview" || id === "fest") id = "home";
                if (id === "participants") id = "experience";
                if (id === "innovator") id = "awards";
                const a = map.get(id);
                if (!a) return;
                links.forEach((l) => l.classList.toggle("active", l === a));
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        $$("main > section, footer.closing").forEach((s) => io.observe(s));
    }

    /* ---------------- GSAP moments ---------------- */
    const start = () => {
        if (!window.gsap || !window.ScrollTrigger) return;
        gsap.registerPlugin(ScrollTrigger);

        /* word-highlight: the vision statement turns from half ink to ink word by word */
        const st = $(".statement[data-moment='word-highlight']");
        if (st) {
            const wrapWords = (node) => {
                [...node.childNodes].forEach((n) => {
                    if (n.nodeType === 3) {
                        const frag = document.createDocumentFragment();
                        n.textContent.split(/(\s+)/).forEach((part) => {
                            if (!part) return;
                            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
                            const span = document.createElement("span");
                            span.className = "w";
                            span.textContent = part;
                            frag.appendChild(span);
                        });
                        n.replaceWith(frag);
                    } else if (n.nodeType === 1) wrapWords(n);
                });
            };
            wrapWords(st);
            const words = $$(".w", st);
            if (reduced) {
                words.forEach((w) => w.classList.add("is-on"));
            } else {
                ScrollTrigger.create({
                    trigger: st,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: true,
                    onUpdate: (self) => {
                        const k = Math.round(self.progress * words.length);
                        words.forEach((w, i) => w.classList.toggle("is-on", i < k));
                    }
                });
            }
        }

        /* photo-chapters: the experience stage pins; each photograph wipes up over the last */
        const xp = $("#experience");
        const liveOK = () => window.innerHeight >= 600 && !reduced;
        if (xp && liveOK()) {
            xp.classList.add("is-live");
            const items = $$(".xp__item", xp);
            const medias = items.map((it) => $(".xp__media", it));
            const panels = items.map((it) => $(".xp__panel", it));
            const bar = $(".xp__progress span", xp);
            medias.forEach((m) => { const img = m.querySelector("img"); img.loading = "eager"; });

            gsap.set(medias.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
            gsap.set(medias.map((m) => m.querySelector("img")).slice(1), { scale: 1.12 });
            gsap.set(panels[0], { autoAlpha: 1 });

            const tl = gsap.timeline({ defaults: { ease: "none" } });
            items.forEach((_, i) => {
                if (i === 0) { tl.to({}, { duration: 0.6 }); return; }
                const at = tl.duration();
                tl.to(medias[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, at)
                  .to(medias[i].querySelector("img"), { scale: 1, duration: 1.3, ease: "power2.out" }, at)
                  .to(panels[i - 1], { autoAlpha: 0, y: -12, duration: 0.3 }, at + 0.15)
                  .fromTo(panels[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, at + 0.55)
                  .to({}, { duration: 0.9 });
            });
            tl.to(bar, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);

            ScrollTrigger.create({
                trigger: xp,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
                animation: tl,
                invalidateOnRefresh: true
            });
        }

        window.addEventListener("load", () => ScrollTrigger.refresh());
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
