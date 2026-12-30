const items = document.querySelectorAll(".accordion-item");

items.forEach(item => {
    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {
        const currentlyActive = document.querySelector(".accordion-item.active");

        if (currentlyActive && currentlyActive !== item) {
            currentlyActive.classList.remove("active");
            currentlyActive.querySelector(".accordion-content").style.maxHeight = null;
        }

        item.classList.toggle("active");

        const content = item.querySelector(".accordion-content");

        if (item.classList.contains("active")) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = null;
        }
    });
});

(function () {
    const listLinks = document.querySelectorAll(".list-link");
    const listViews = document.querySelectorAll(".list-view");

    function openList(id) {
        const view = document.getElementById(id);
        if (!view) return;
        view.scrollTop = 0;
        view.classList.add("open");
        view.setAttribute("aria-hidden", "false");
    }

    function closeLists() {
        listViews.forEach(view => {
            view.classList.remove("open");
            view.setAttribute("aria-hidden", "true");
        });
    }

    listLinks.forEach(link => {
        link.addEventListener("click", () => openList(link.dataset.target));
    });

    document.querySelectorAll(".list-close").forEach(btn => {
        btn.addEventListener("click", closeLists);
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeLists();
    });
})();

(function () {
    const FADE_MS = 250;

    document.querySelectorAll(".list-view").forEach(view => {
        const panel = view.querySelector(".review-panel");
        if (!panel) return;

        const items = view.querySelectorAll(".list-items li");
        let timer;

        function clear() {
            clearTimeout(timer);
            panel.classList.remove("visible");
            items.forEach(li => {
                li.classList.remove("selected");
                const btn = li.querySelector(".item-btn");
                if (btn) btn.setAttribute("aria-expanded", "false");
            });
        }

        function fill(li) {
            const review = li.querySelector(".review");

            const title = document.createElement("h3");
            title.className = "review-title";
            title.textContent = li.querySelector(".title").textContent;

            const meta = document.createElement("p");
            meta.className = "review-meta";
            meta.textContent = li.querySelector(".meta").textContent;

            panel.replaceChildren(title, meta);

            if (review) {
                panel.insertAdjacentHTML("beforeend", review.innerHTML);
            } else {
                const p = document.createElement("p");
                p.textContent = "Review coming soon.";
                panel.append(p);
            }
        }

        items.forEach(li => {
            const btn = li.querySelector(".item-btn");
            if (!btn) return;

            btn.addEventListener("click", () => {
                const wasSelected = li.classList.contains("selected");
                clear();
                if (wasSelected) return; // clicking again closes it

                li.classList.add("selected");
                btn.setAttribute("aria-expanded", "true");

                // Fade out the old text, swap, fade in the new
                timer = setTimeout(() => {
                    fill(li);
                    panel.classList.add("visible");
                }, FADE_MS);
            });
        });

        const closeBtn = view.querySelector(".list-close");
        if (closeBtn) closeBtn.addEventListener("click", clear);
        document.addEventListener("keydown", e => {
            if (e.key === "Escape") clear();
        });
    });
})();