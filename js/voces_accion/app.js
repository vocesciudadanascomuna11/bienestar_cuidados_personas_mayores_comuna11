const RECENT_STORAGE_KEY = "voces_accion_recent_images_v1";

document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderHero();
    renderVocesAccionTabs("voces-accion-media-tabs");
});

// =========================================================================
// RENDERIZADORES GENERALES DE LA ESTRUCTURA
// =========================================================================

function renderNavbar() {
    const navContainer = document.getElementById("main-nav");
    if (!navContainer) return;
    navContainer.innerHTML = SITE_DATA1.navigation.map(item => `
        <li class="nav-item">
            <a class="nav-link custom-nav-item d-flex flex-column align-items-center ${item.active ? 'active' : ''}" href="${item.url}">   
                <i class="${item.icon} mb-2 nav-icon"></i>
                <span class="nav-label">${item.label}</span>
            </a>
        </li>
    `).join('');
}

function renderHero() {
    const titleEl = document.getElementById("main-question-title");
    const subtitleEl = document.getElementById("main-question-subtitle");
    if (titleEl) titleEl.textContent = SITE_DATA1.hero.title;
    if (subtitleEl) subtitleEl.textContent = SITE_DATA1.hero.subtitle;
}

// =========================================================================
// CONTROLADOR DE PESTAÑAS (IMÁGENES, VIDEOS, INFORMES)
// =========================================================================

function renderVocesAccionTabs(containerId) {
    const container = document.getElementById(containerId);
    if (!container || !SITE_DATA1.vocesAccionTabs) return;

    const tabs = SITE_DATA1.vocesAccionTabs;
    let activeTabId = (tabs.find(t => t.active) || tabs[0]).id;

    function drawTabs() {
        const currentTab = tabs.find(t => t.id === activeTabId) || tabs[0];

        container.innerHTML = `
            <div class="media-tabs-wrapper">
                <div class="media-tabs-bar" role="tablist" aria-label="Secciones de Voces en Acción">
                    ${tabs.map(tab => `
                        <button
                            type="button"
                            role="tab"
                            aria-selected="${tab.id === currentTab.id}"
                            class="media-tab-btn ${tab.id === currentTab.id ? 'active' : ''}"
                            data-tab-id="${tab.id}">
                            <i class="${tab.icon}"></i>
                            <span>${tab.label}</span>
                        </button>
                    `).join('')}
                </div>

                <div class="media-tab-panel" role="tabpanel" id="media-tab-panel-body"></div>
            </div>
        `;

        const panelBody = document.getElementById("media-tab-panel-body");

        if (currentTab.id === "imagenes") {
            renderImagenesGallery(panelBody, currentTab);
        } else {
            renderSimpleTabContent(panelBody, currentTab);
        }

        container.querySelectorAll(".media-tab-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeTabId = btn.getAttribute("data-tab-id");
                drawTabs();
            });
        });
    }

    drawTabs();
}

// =========================================================================
// PESTAÑA IMÁGENES: RECIENTES (5) + VISOR CON DESCRIPCIÓN ABAJO + GRILLA
// =========================================================================

function getRecentImageIds(galeria) {
    const validIds = new Set(galeria.map(img => img.id));
    let stored = [];
    try {
        const raw = localStorage.getItem(RECENT_STORAGE_KEY);
        if (raw) {
            stored = JSON.parse(raw).filter(id => validIds.has(id));
        }
    } catch (e) {
        stored = [];
    }

    // Completar hasta 5 con las primeras imágenes si aún no hay 5 visitadas
    for (const item of galeria) {
        if (stored.length >= 5) break;
        if (!stored.includes(item.id)) {
            stored.push(item.id);
        }
    }

    return stored.slice(0, 5);
}

function pushRecentImageId(imageId, galeria) {
    const current = getRecentImageIds(galeria).filter(id => id !== imageId);
    const updated = [imageId, ...current].slice(0, 5);
    try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
        // Ignorar si el navegador bloquea storage
    }
    return updated;
}

function renderImagenesGallery(panelElement, tabData) {
    const galeria = tabData.galeria || [];
    if (!galeria.length) {
        panelElement.innerHTML = `<p class="text-muted mb-0">Aún no hay imágenes cargadas en la galería.</p>`;
        return;
    }

    let recentIds = getRecentImageIds(galeria);
    let selectedImageId = recentIds[0] || galeria[0].id;
    let activeCategory = "TODAS";

    const categories = ["TODAS", ...new Set(galeria.map(img => img.tag))];

    function selectImage(imageId, scrollToViewer = false) {
        selectedImageId = imageId;
        recentIds = pushRecentImageId(imageId, galeria);
        drawGallery();
        if (scrollToViewer) {
            const viewer = document.getElementById("featured-viewer-anchor");
            if (viewer) {
                viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
    }

    function drawGallery() {
        const selectedIndex = Math.max(0, galeria.findIndex(img => img.id === selectedImageId));
        const selectedImage = galeria[selectedIndex];
        const recentImages = recentIds
            .map(id => galeria.find(img => img.id === id))
            .filter(Boolean);

        const filteredImages = activeCategory === "TODAS"
            ? galeria
            : galeria.filter(img => img.tag === activeCategory);

        panelElement.innerHTML = `
            <div class="gallery-layout">
                <!-- COLUMNA IZQUIERDA: LAS 5 IMÁGENES RECIENTES VISITADAS -->
                <aside class="gallery-sidebar" aria-label="Imágenes vistas recientemente">
                    <h3 class="gallery-sidebar-title">Recientes</h3>
                    <div class="recent-list">
                        ${recentImages.map(item => `
                            <article 
                                class="recent-card ${item.id === selectedImage.id ? 'is-current' : ''}" 
                                data-image-id="${item.id}"
                                title="Ver: ${item.titulo}">
                                <div class="recent-thumb-wrapper">
                                    <img src="${item.src}" alt="${item.titulo}" loading="lazy">
                                </div>
                                <span class="media-tag-pill">${item.tag}</span>
                                <h4 class="recent-card-title">${item.titulo}</h4>
                                <div class="recent-card-meta">${item.lugar} • ${item.fecha}</div>
                            </article>
                        `).join('')}
                    </div>
                </aside>

                <!-- PANEL DERECHO: TÍTULO + VISOR + DESCRIPCIÓN ABAJO + RESTO DE IMÁGENES -->
                <div class="gallery-main-panel">
                    <div id="featured-viewer-anchor">
                        <h2 class="gallery-main-title">${tabData.encabezado}</h2>
                        <div class="gallery-main-subtitle">${tabData.subtitulo}</div>
                        <p class="gallery-main-intro">${tabData.descripcion}</p>
                    </div>

                    <!-- Visor principal de la imagen -->
                    <div class="featured-viewer-card">
                        <div class="featured-image-stage">
                            <button type="button" class="viewer-nav-btn viewer-nav-prev" id="btn-prev-photo" title="Imagen anterior" aria-label="Imagen anterior">
                                <i class="fas fa-chevron-left"></i>
                            </button>

                            <img src="${selectedImage.src}" alt="${selectedImage.titulo}">

                            <button type="button" class="viewer-nav-btn viewer-nav-next" id="btn-next-photo" title="Imagen siguiente" aria-label="Imagen siguiente">
                                <i class="fas fa-chevron-right"></i>
                            </button>

                            <span class="viewer-counter-badge">${selectedIndex + 1} / ${galeria.length}</span>
                        </div>

                        <!-- Descripción DEBAJO de la imagen -->
                        <div class="featured-caption-body">
                            <span class="media-tag-pill">${selectedImage.tag}</span>
                            <h3 class="featured-caption-title">${selectedImage.titulo}</h3>
                            <div class="featured-caption-meta">
                                <span><i class="fas fa-map-marker-alt me-1 text-secondary"></i>${selectedImage.lugar}</span>
                                <span><i class="fas fa-user me-1 text-secondary"></i>${selectedImage.autor}</span>
                                <span><i class="far fa-calendar-alt me-1 text-secondary"></i>${selectedImage.fecha}</span>
                            </div>
                            <p class="featured-caption-desc">${selectedImage.descripcion}</p>
                        </div>
                    </div>

                    <!-- Grilla inferior: Todo el resto de imágenes -->
                    <div class="gallery-grid-header">
                        <div>
                            <h4 class="fw-bold text-dark mb-0" style="font-size: 1.05rem;">Galería del proyecto</h4>
                            <small class="text-muted">Haz clic en cualquier fotografía para ampliarla en el visor</small>
                        </div>
                        <div class="gallery-filter-pills">
                            ${categories.map(cat => `
                                <button 
                                    type="button" 
                                    class="filter-pill-btn ${cat === activeCategory ? 'active' : ''}" 
                                    data-category="${cat}">
                                    ${cat}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="gallery-grid">
                        ${filteredImages.map(item => `
                            <article 
                                class="grid-photo-card ${item.id === selectedImage.id ? 'is-selected' : ''}" 
                                data-image-id="${item.id}">
                                <div class="grid-photo-thumb">
                                    <img src="${item.src}" alt="${item.titulo}" loading="lazy">
                                    <span class="grid-photo-badge-icon" title="Ver fotografía">
                                        <i class="far fa-image"></i>
                                    </span>
                                </div>
                                <div class="grid-photo-body">
                                    <div><span class="media-tag-pill">${item.tag}</span></div>
                                    <h5 class="grid-photo-title">${item.titulo}</h5>
                                    <div class="grid-photo-meta">${item.lugar} • ${item.fecha}</div>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // Eventos clic en Recientes y en la Grilla
        panelElement.querySelectorAll("[data-image-id]").forEach(card => {
            card.addEventListener("click", () => {
                const id = card.getAttribute("data-image-id");
                selectImage(id, true);
            });
        });

        // Botones Anterior / Siguiente del visor
        const prevBtn = document.getElementById("btn-prev-photo");
        const nextBtn = document.getElementById("btn-next-photo");

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                const prevIndex = (selectedIndex - 1 + galeria.length) % galeria.length;
                selectImage(galeria[prevIndex].id, false);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                const nextIndex = (selectedIndex + 1) % galeria.length;
                selectImage(galeria[nextIndex].id, false);
            });
        }

        // Filtros por categoría
        panelElement.querySelectorAll("[data-category]").forEach(btn => {
            btn.addEventListener("click", () => {
                activeCategory = btn.getAttribute("data-category");
                drawGallery();
            });
        });
    }

    drawGallery();
}

// =========================================================================
// RENDERIZADOR BASE PARA VIDEOS E INFORMES
// =========================================================================

function renderSimpleTabContent(panelElement, currentTab) {
    panelElement.innerHTML = `
        <div class="mb-4">
            <h2 class="gallery-main-title">${currentTab.encabezado}</h2>
            <div class="gallery-main-subtitle">${currentTab.subtitulo}</div>
            <p class="gallery-main-intro mb-0">${currentTab.descripcion}</p>
        </div>

        <div class="row g-4">
            ${(currentTab.items || []).map(item => `
                <div class="col-md-4">
                    <div class="p-4 border rounded-3 bg-light h-100">
                        <span class="media-tag-pill mb-2">${item.tag}</span>
                        <h5 class="fw-bold text-dark mb-1">${item.titulo}</h5>
                        <div class="text-muted small">${item.meta}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}