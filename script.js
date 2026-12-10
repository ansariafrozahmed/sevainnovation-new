if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);
    const preloader = document.getElementById("preloader");
    const preloaderSvg = document.getElementById("preloaderSvg");
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const headerNav = document.getElementById("headerNav");
    const announcementBar = document.getElementById("announcementBar");
    const announcementClose = document.getElementById("announcementClose");

    // Preloader SVG stroke-draw -> fill -> slide-up exit
    if (preloader) {
        const shapes = preloaderSvg
            ? Array.from(preloaderSvg.querySelectorAll("path, polygon, rect, ellipse"))
            : [];

        shapes.forEach((shape) => {
            let length = 300;
            try {
                length = Math.ceil(shape.getTotalLength());
            } catch (_) {}
            shape.style.strokeDasharray = `${length}`;
            shape.style.strokeDashoffset = `${length}`;
        });

        // Trigger stroke draw on next frame
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                shapes.forEach((shape, index) => {
                    const delay = Math.min(index * 15, 420);
                    shape.style.transition = `stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, fill-opacity 0.45s ease, stroke-opacity 0.45s ease`;
                    shape.style.strokeDashoffset = "0";
                });
            });
        });

        // Fill in logo after strokes finish drawing
        window.setTimeout(() => {
            if (preloaderSvg) {
                preloaderSvg.classList.add("is-filled");
            }
        }, 1250);

        const minDuration = 1900;
        const startTime = performance.now();
        let dismissed = false;

        const dismissPreloader = () => {
            if (dismissed) return;
            dismissed = true;
            window.scrollTo(0, 0);
            preloader.classList.add("is-hidden");
            document.body.classList.remove("is-loading");
            document.body.classList.add("is-loaded");
        };

        window.addEventListener("load", () => {
            const elapsed = performance.now() - startTime;
            const remaining = Math.max(0, minDuration - elapsed);
            window.setTimeout(dismissPreloader, remaining);
        });

        // Fallback in case load event takes too long
        window.setTimeout(dismissPreloader, 3500);
    } else {
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-loaded");
    }

    const updateHeaderOffset = () => {
        if (!header) return;
        const offset = announcementBar && !announcementBar.classList.contains("hidden")
            ? Math.max(0, announcementBar.getBoundingClientRect().bottom)
            : 0;
        header.style.setProperty("--header-top", `${offset}px`);
    };

    if (announcementBar && announcementClose) {
        announcementClose.addEventListener("click", () => {
            announcementBar.classList.add("hidden");
            updateHeaderOffset();
        });
    }

    const handleScroll = () => {
        updateHeaderOffset();
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateHeaderOffset, { passive: true });
    handleScroll();

    if (menuToggle && headerNav) {
        const closeMenu = () => {
            headerNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.style.overflow = "";
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = headerNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        headerNav.querySelectorAll(".nav-link, .drawer-logo, .drawer-actions .btn-login").forEach((el) => {
            el.addEventListener("click", closeMenu);
        });
    }
});
