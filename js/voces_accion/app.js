const RECENT_IMAGES_STORAGE_KEY = "voces_accion_recent_images_v1";
const RECENT_VIDEOS_STORAGE_KEY = "voces_accion_recent_videos_v1";
const RECENT_REPORTS_STORAGE_KEY = "voces_accion_recent_reports_v1";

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
        } else if (currentTab.id === "videos") {
            renderVideosGallery(panelBody, currentTab);
        } else if (currentTab.id === "informes") {
            renderInformesGallery(panelBody, currentTab);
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
// UTILIDADES COMPARTIDAS DE RECIENTES (5 ÚLTIMOS VISITADOS)
// =========================================================================

function getRecentIds(items, storageKey, limit = 5) {
    const safeItems = Array.isArray(items) ? items.filter(item => item && item.id) : [];
    const validIds = new Set(safeItems.map(item => item.id));
    let stored = [];

    try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                stored = parsed.filter(id => validIds.has(id));
            }
        }
    } catch (e) {
        stored = [];
    }

    for (const item of safeItems) {
        if (stored.length >= limit) break;
        if (!stored.includes(item.id)) {
            stored.push(item.id);
        }
    }

    return stored.slice(0, limit);
}

function pushRecentId(itemId, items, storageKey, limit = 5) {
    const current = getRecentIds(items, storageKey, limit).filter(id => id !== itemId);
    const updated = [itemId, ...current].slice(0, limit);
    try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (e) {
        // Ignorar si el navegador bloquea storage
    }
    return updated;
}

function escapeText(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// =========================================================================
// PESTAÑA IMÁGENES: RECIENTES (5) + VISOR CON DESCRIPCIÓN ABAJO + GRILLA
// =========================================================================

function renderImagenesGallery(panelElement, tabData) {
    const galeria = Array.isArray(tabData.galeria) ? tabData.galeria.filter(img => img && img.id) : [];
    if (!galeria.length) {
        panelElement.innerHTML = `<p class="text-muted mb-0">Aún no hay imágenes cargadas en la galería.</p>`;
        return;
    }

    let recentIds = getRecentIds(galeria, RECENT_IMAGES_STORAGE_KEY, 5);
    let selectedImageId = recentIds[0] || galeria[0].id;
    let activeCategory = "TODAS";

    const categories = ["TODAS", ...new Set(galeria.map(img => img.tag).filter(Boolean))];

    function selectImage(imageId, scrollToViewer = false) {
        selectedImageId = imageId;
        recentIds = pushRecentId(imageId, galeria, RECENT_IMAGES_STORAGE_KEY, 5);
        drawGallery();
        if (scrollToViewer) {
            const viewer = document.getElementById("featured-viewer-anchor");
            if (viewer) {
                viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
    }

    function drawGallery() {
        const foundIndex = galeria.findIndex(img => img.id === selectedImageId);
        const selectedIndex = foundIndex >= 0 ? foundIndex : 0;
        const selectedImage = galeria[selectedIndex];
        const recentImages = recentIds
            .map(id => galeria.find(img => img.id === id))
            .filter(Boolean);

        const filteredImages = activeCategory === "TODAS"
            ? galeria
            : galeria.filter(img => img.tag === activeCategory);

        panelElement.innerHTML = `
            <div class="gallery-layout">
                <aside class="gallery-sidebar" aria-label="Imágenes vistas recientemente">
                    <h3 class="gallery-sidebar-title">Recientes</h3>
                    <div class="recent-list">
                        ${recentImages.map(item => `
                            <article 
                                class="recent-card ${item.id === selectedImage.id ? 'is-current' : ''}" 
                                data-image-id="${escapeText(item.id)}"
                                title="Ver: ${escapeText(item.titulo)}">
                                <div class="recent-thumb-wrapper">
                                    <img src="${escapeText(item.src)}" alt="${escapeText(item.titulo)}" loading="lazy">
                                </div>
                                <span class="media-tag-pill">${escapeText(item.tag)}</span>
                                <h4 class="recent-card-title">${escapeText(item.titulo)}</h4>
                                <div class="recent-card-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                            </article>
                        `).join('')}
                    </div>
                </aside>

                <div class="gallery-main-panel">
                    <div id="featured-viewer-anchor">
                        <h2 class="gallery-main-title">${escapeText(tabData.encabezado)}</h2>
                        <div class="gallery-main-subtitle">${escapeText(tabData.subtitulo)}</div>
                        <p class="gallery-main-intro">${escapeText(tabData.descripcion)}</p>
                    </div>

                    <div class="featured-viewer-card">
                        <div class="featured-image-stage">
                            <button type="button" class="viewer-nav-btn viewer-nav-prev" id="btn-prev-photo" title="Imagen anterior" aria-label="Imagen anterior">
                                <i class="fas fa-chevron-left"></i>
                            </button>

                            <img src="${escapeText(selectedImage.src)}" alt="${escapeText(selectedImage.titulo)}">

                            <button type="button" class="viewer-nav-btn viewer-nav-next" id="btn-next-photo" title="Imagen siguiente" aria-label="Imagen siguiente">
                                <i class="fas fa-chevron-right"></i>
                            </button>

                            <span class="viewer-counter-badge">${selectedIndex + 1} / ${galeria.length}</span>
                        </div>

                        <div class="featured-caption-body">
                            <span class="media-tag-pill">${escapeText(selectedImage.tag)}</span>
                            <h3 class="featured-caption-title">${escapeText(selectedImage.titulo)}</h3>
                            <div class="featured-caption-meta">
                                <span><i class="fas fa-map-marker-alt me-1 text-secondary"></i>${escapeText(selectedImage.lugar)}</span>
                                <span><i class="fas fa-user me-1 text-secondary"></i>${escapeText(selectedImage.autor)}</span>
                                <span><i class="far fa-calendar-alt me-1 text-secondary"></i>${escapeText(selectedImage.fecha)}</span>
                            </div>
                            <p class="featured-caption-desc">${escapeText(selectedImage.descripcion)}</p>
                        </div>
                    </div>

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
                                    data-category="${escapeText(cat)}">
                                    ${escapeText(cat)}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="gallery-grid">
                        ${filteredImages.map(item => `
                            <article 
                                class="grid-photo-card ${item.id === selectedImage.id ? 'is-selected' : ''}" 
                                data-image-id="${escapeText(item.id)}">
                                <div class="grid-photo-thumb">
                                    <img src="${escapeText(item.src)}" alt="${escapeText(item.titulo)}" loading="lazy">
                                    <span class="grid-photo-badge-icon" title="Ver fotografía">
                                        <i class="far fa-image"></i>
                                    </span>
                                </div>
                                <div class="grid-photo-body">
                                    <div><span class="media-tag-pill">${escapeText(item.tag)}</span></div>
                                    <h5 class="grid-photo-title">${escapeText(item.titulo)}</h5>
                                    <div class="grid-photo-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        panelElement.querySelectorAll("[data-image-id]").forEach(card => {
            card.addEventListener("click", () => {
                const id = card.getAttribute("data-image-id");
                selectImage(id, true);
            });
        });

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
// PESTAÑA VIDEOS (YOUTUBE + INSTAGRAM + SPOTIFY + IVOOX + AUDIO): RECIENTES + VISOR + GRILLA
// =========================================================================

function isInstagramVideo(video) {
    if (!video) return false;
    return video.platform === "instagram" || Boolean(video.url && video.url.includes("instagram.com"));
}

function isSpotifyVideo(video) {
    if (!video) return false;
    return video.platform === "spotify"
        || Boolean(video.spotifyId)
        || Boolean(video.url && video.url.includes("open.spotify.com"));
}

function isIvooxAudio(video) {
    if (!video) return false;
    return video.platform === "ivoox"
        || Boolean(video.url && video.url.includes("ivoox.com"))
        || Boolean(video.embedHtml && video.embedHtml.includes("ivoox.com"));
}

function isLocalAudio(video) {
    if (!video) return false;
    if (video.platform === "audio" || Boolean(video.audioUrl)) return true;
    const candidate = (video.url || "").toLowerCase().split("?")[0];
    return /\.(mp3|wav|ogg|m4a|aac|opus)$/i.test(candidate);
}

function extractIvooxSrc(video) {
    if (!video) return "";
    if (video.embedHtml && typeof video.embedHtml === "string") {
        const match = video.embedHtml.match(/src=["']([^"']+)["']/i);
        if (match && match[1]) return match[1].trim();
    }
    if (video.url && typeof video.url === "string") {
        const raw = video.url.trim();
        const innerMatch = raw.match(/src=["']([^"']+)["']/i);
        if (innerMatch && innerMatch[1]) return innerMatch[1].trim();
        return raw;
    }
    return "";
}

function parseSpotifyEmbedData(video) {
    if (!video) return null;

    let type = video.spotifyType === "show" ? "show" : "episode";
    let id = (video.spotifyId || "").trim();

    if (video.url && typeof video.url === "string") {
        const match = video.url.match(/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(episode|show)\/([A-Za-z0-9]+)/i);
        if (match) {
            type = match[1].toLowerCase();
            id = match[2];
        }
    }

    if (!id) return null;

    return {
        type,
        id,
        embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`
    };
}

function getMediaBadgeIconClass(item) {
    if (isInstagramVideo(item)) return "fab fa-instagram";
    if (isSpotifyVideo(item)) return "fab fa-spotify";
    if (isIvooxAudio(item) || isLocalAudio(item)) return "fas fa-podcast";
    return "fas fa-play";
}

function extractYouTubeId(video) {
    if (!video) return "";
    if (video.youtubeId && typeof video.youtubeId === "string") {
        return video.youtubeId.trim();
    }
    const rawUrl = video.url || "";
    const match = rawUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : "";
}

function getYouTubeEmbedUrl(video) {
    const id = extractYouTubeId(video);
    return id ? `https://www.youtube.com/embed/${id}?rel=0` : "";
}

function getVideoThumbnail(video) {
    if (video && video.thumbnail) return video.thumbnail;
    if (!isInstagramVideo(video) && !isSpotifyVideo(video) && !isIvooxAudio(video) && !isLocalAudio(video)) {
        const id = extractYouTubeId(video);
        if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    }
    return "../img/hero-illustration.png";
}

function triggerInstagramEmbedProcess() {
    if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
        window.instgrm.Embeds.process();
    }
}

function ensureInstagramScript() {
    if (window.instgrm && window.instgrm.Embeds) {
        requestAnimationFrame(() => {
            triggerInstagramEmbedProcess();
            setTimeout(triggerInstagramEmbedProcess, 250);
            setTimeout(triggerInstagramEmbedProcess, 900);
        });
        return;
    }

    const existingScript = document.getElementById("instagram-embed-script");
    if (existingScript) {
        existingScript.addEventListener("load", () => {
            triggerInstagramEmbedProcess();
            setTimeout(triggerInstagramEmbedProcess, 300);
        }, { once: true });
        return;
    }

    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.onload = () => {
        triggerInstagramEmbedProcess();
        setTimeout(triggerInstagramEmbedProcess, 300);
        setTimeout(triggerInstagramEmbedProcess, 900);
    };
    document.body.appendChild(script);
}

function normalizeInstagramPermalink(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    const withoutQuery = rawUrl.split("?")[0].trim();
    return withoutQuery.endsWith("/") ? withoutQuery : `${withoutQuery}/`;
}

function renderVideoPlayerStage(video) {
    const safeTitle = escapeText(video && video.titulo ? video.titulo : "Contenido multimedia");

    if (isInstagramVideo(video)) {
        const cleanUrl = normalizeInstagramPermalink(video.url);
        const quote = (video.embedHtml && video.embedHtml.trim())
            ? video.embedHtml
            : `<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="${escapeText(cleanUrl)}" data-instgrm-version="14"></blockquote>`;

        return `
            <div class="instagram-stage-box" id="instagram-embed-container">
                ${quote}
            </div>
        `;
    }

    if (isSpotifyVideo(video)) {
        const spotifyData = parseSpotifyEmbedData(video);
        if (!spotifyData) {
            return `<div class="text-white p-4 text-center">URL o ID de Spotify no válido para este pódcast.</div>`;
        }

        return `
            <div class="spotify-stage-box">
                <iframe
                    src="${escapeText(spotifyData.embedUrl)}"
                    title="${safeTitle}"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy">
                </iframe>
            </div>
        `;
    }

    if (isIvooxAudio(video)) {
        const ivooxSrc = extractIvooxSrc(video);
        if (!ivooxSrc) {
            return `
                <div class="audio-stage-box">
                    <div class="local-audio-card">
                        <div class="local-audio-controls-wrap">
                            <div class="local-audio-label">Episodio en iVoox pendiente por configurar</div>
                            <p class="small mb-0 opacity-75">Agrega la URL del reproductor de iVoox en <code>url</code> o el código <code>&lt;iframe&gt;</code> en <code>embedHtml</code> dentro de <code>config.js</code>.</p>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <div class="audio-stage-box is-ivoox-audio">
                <iframe
                    src="${escapeText(ivooxSrc)}"
                    title="${safeTitle}"
                    frameborder="0"
                    allowfullscreen
                    loading="lazy">
                </iframe>
            </div>
        `;
    }

    if (isLocalAudio(video)) {
        const audioSrc = (video.audioUrl || video.url || "").trim();
        if (!audioSrc) {
            return `<div class="text-white p-4 text-center">Ruta de archivo de audio no válida para este pódcast.</div>`;
        }

        return `
            <div class="audio-stage-box is-local-audio">
                <div class="local-audio-card">
                    <div class="local-audio-cover">
                        <img src="${escapeText(getVideoThumbnail(video))}" alt="${safeTitle}">
                    </div>
                    <div class="local-audio-controls-wrap">
                        <div class="local-audio-label">${safeTitle}</div>
                        <audio controls preload="metadata" src="${escapeText(audioSrc)}">
                            Tu navegador no soporta la reproducción de audio HTML5.
                        </audio>
                    </div>
                </div>
            </div>
        `;
    }

    const embedUrl = getYouTubeEmbedUrl(video);
    if (!embedUrl) {
        return `<div class="text-white p-4 text-center">URL o ID de YouTube no válido para este video.</div>`;
    }

    return `
        <iframe 
            src="${escapeText(embedUrl)}" 
            title="${safeTitle}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen
            loading="lazy">
        </iframe>
    `;
}

function renderVideosGallery(panelElement, tabData) {
    const videos = Array.isArray(tabData.videos) ? tabData.videos.filter(vid => vid && vid.id) : [];
    if (!videos.length) {
        panelElement.innerHTML = `<p class="text-muted mb-0">Aún no hay videos cargados en esta sección.</p>`;
        return;
    }

    let recentIds = getRecentIds(videos, RECENT_VIDEOS_STORAGE_KEY, 5);
    let selectedVideoId = recentIds[0] || videos[0].id;
    let activeCategory = "TODAS";

    const categories = ["TODAS", ...new Set(videos.map(vid => vid.tag).filter(Boolean))];

    function selectVideo(videoId, scrollToViewer = false) {
        selectedVideoId = videoId;
        recentIds = pushRecentId(videoId, videos, RECENT_VIDEOS_STORAGE_KEY, 5);
        drawVideos();
        if (scrollToViewer) {
            const viewer = document.getElementById("featured-video-anchor");
            if (viewer) {
                viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
    }

    function drawVideos() {
        try {
            const foundIndex = videos.findIndex(vid => vid.id === selectedVideoId);
            const selectedIndex = foundIndex >= 0 ? foundIndex : 0;
            const selectedVideo = videos[selectedIndex];
            const recentVideos = recentIds
                .map(id => videos.find(vid => vid.id === id))
                .filter(Boolean);

            const filteredVideos = activeCategory === "TODAS"
                ? videos
                : videos.filter(vid => vid.tag === activeCategory);

            const isInsta = isInstagramVideo(selectedVideo);
            const isSpotify = isSpotifyVideo(selectedVideo);
            const isAudio = isIvooxAudio(selectedVideo) || isLocalAudio(selectedVideo);

            const gridCardsHtml = filteredVideos.map(item => `
                <article 
                    class="grid-photo-card ${item.id === selectedVideo.id ? 'is-selected' : ''}" 
                    data-video-id="${escapeText(item.id)}">
                    <div class="grid-photo-thumb">
                        <img src="${escapeText(getVideoThumbnail(item))}" alt="${escapeText(item.titulo)}" loading="lazy">
                        <span class="grid-photo-badge-icon" title="Abrir contenido">
                            <i class="${getMediaBadgeIconClass(item)}"></i>
                        </span>
                    </div>
                    <div class="grid-photo-body">
                        <div><span class="media-tag-pill">${escapeText(item.tag || 'MEDIA')}</span></div>
                        <h5 class="grid-photo-title">${escapeText(item.titulo)}</h5>
                        <div class="grid-photo-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                    </div>
                </article>
            `).join('');

            panelElement.innerHTML = `
                <div class="gallery-layout">
                    <aside class="gallery-sidebar" aria-label="Videos vistos recientemente">
                        <h3 class="gallery-sidebar-title">Recientes</h3>
                        <div class="recent-list">
                            ${recentVideos.map(item => `
                                <article 
                                    class="recent-card ${item.id === selectedVideo.id ? 'is-current' : ''}" 
                                    data-video-id="${escapeText(item.id)}"
                                    title="Reproducir: ${escapeText(item.titulo)}">
                                    <div class="recent-thumb-wrapper recent-video-thumb">
                                        <img src="${escapeText(getVideoThumbnail(item))}" alt="${escapeText(item.titulo)}" loading="lazy">
                                        <span class="video-play-mini">
                                            <i class="${getMediaBadgeIconClass(item)}"></i>
                                        </span>
                                    </div>
                                    <span class="media-tag-pill">${escapeText(item.tag || 'MEDIA')}</span>
                                    <h4 class="recent-card-title">${escapeText(item.titulo)}</h4>
                                    <div class="recent-card-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                                </article>
                            `).join('')}
                        </div>
                    </aside>

                    <div class="gallery-main-panel">
                        <div id="featured-video-anchor">
                            <h2 class="gallery-main-title">${escapeText(tabData.encabezado)}</h2>
                            <div class="gallery-main-subtitle">${escapeText(tabData.subtitulo)}</div>
                            <p class="gallery-main-intro">${escapeText(tabData.descripcion)}</p>
                        </div>

                        <div class="featured-viewer-card">
                            <div class="featured-video-stage ${isInsta ? 'is-instagram-stage' : ''} ${isSpotify ? 'is-spotify-stage' : ''} ${isAudio ? 'is-audio-stage' : ''}">
                                <button type="button" class="viewer-nav-btn viewer-nav-prev" id="btn-prev-video" title="Anterior" aria-label="Anterior">
                                    <i class="fas fa-chevron-left"></i>
                                </button>

                                ${renderVideoPlayerStage(selectedVideo)}

                                <button type="button" class="viewer-nav-btn viewer-nav-next" id="btn-next-video" title="Siguiente" aria-label="Siguiente">
                                    <i class="fas fa-chevron-right"></i>
                                </button>

                                <span class="viewer-counter-badge">${selectedIndex + 1} / ${videos.length}</span>
                            </div>

                            <div class="featured-caption-body">
                                <span class="media-tag-pill">${escapeText(selectedVideo.tag || 'MEDIA')}</span>
                                <h3 class="featured-caption-title">${escapeText(selectedVideo.titulo)}</h3>
                                <div class="featured-caption-meta">
                                    <span><i class="fas fa-map-marker-alt me-1 text-secondary"></i>${escapeText(selectedVideo.lugar)}</span>
                                    <span><i class="fas fa-user me-1 text-secondary"></i>${escapeText(selectedVideo.autor)}</span>
                                    <span><i class="far fa-calendar-alt me-1 text-secondary"></i>${escapeText(selectedVideo.fecha)}</span>
                                </div>
                                <p class="featured-caption-desc">${escapeText(selectedVideo.descripcion)}</p>
                            </div>
                        </div>

                        <div class="gallery-grid-header">
                            <div>
                                <h4 class="fw-bold text-dark mb-0" style="font-size: 1.05rem;">Videoteca del proyecto</h4>
                                <small class="text-muted">Haz clic en cualquier elemento para abrirlo en el visor principal</small>
                            </div>
                            <div class="gallery-filter-pills">
                                ${categories.map(cat => `
                                    <button 
                                        type="button" 
                                        class="filter-pill-btn ${cat === activeCategory ? 'active' : ''}" 
                                        data-video-category="${escapeText(cat)}">
                                        ${escapeText(cat)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="gallery-grid">
                            ${gridCardsHtml}
                        </div>
                    </div>
                </div>
            `;

            if (isInsta) {
                ensureInstagramScript();
            }

            panelElement.querySelectorAll("[data-video-id]").forEach(card => {
                card.addEventListener("click", () => {
                    const id = card.getAttribute("data-video-id");
                    selectVideo(id, true);
                });
            });

            const prevBtn = document.getElementById("btn-prev-video");
            const nextBtn = document.getElementById("btn-next-video");

            if (prevBtn) {
                prevBtn.addEventListener("click", () => {
                    const prevIndex = (selectedIndex - 1 + videos.length) % videos.length;
                    selectVideo(videos[prevIndex].id, false);
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener("click", () => {
                    const nextIndex = (selectedIndex + 1) % videos.length;
                    selectVideo(videos[nextIndex].id, false);
                });
            }

            panelElement.querySelectorAll("[data-video-category]").forEach(btn => {
                btn.addEventListener("click", () => {
                    activeCategory = btn.getAttribute("data-video-category");
                    drawVideos();
                });
            });
        } catch (err) {
            console.error("Error al renderizar la pestaña de videos:", err);
        }
    }

    drawVideos();
}

// =========================================================================
// PESTAÑA INFORMES (PDF EN LECTOR): RECIENTES (5) + VISOR PDF + GRILLA
// =========================================================================

const FIXED_REPORT_CATEGORIES = ["TODAS", "COMUNICADOS DE PRENSA", "INFORMES PERIODÍSTICOS"];

function getReportThumbnail(report) {
    if (report && report.thumbnail) return report.thumbnail;
    return "../img/GrupoFocal/GrupoFocal1.webp";
}

function renderPdfViewerStage(report) {
    const pdfSrc = (report && report.pdfUrl) ? report.pdfUrl.trim() : "";
    if (!pdfSrc) {
        return `
            <div class="pdf-viewer-empty">
                <i class="far fa-file-pdf fa-2x mb-2 text-secondary"></i>
                <p class="mb-0">Aún no se ha configurado la ruta del archivo PDF para este documento.</p>
            </div>
        `;
    }

    return `
        <iframe
            class="pdf-reader-iframe"
            src="${escapeText(pdfSrc)}#view=FitH"
            title="${escapeText(report.titulo)}"
            loading="lazy">
        </iframe>
    `;
}

function renderInformesGallery(panelElement, tabData) {
    const informes = Array.isArray(tabData.informes) ? tabData.informes.filter(inf => inf && inf.id) : [];
    if (!informes.length) {
        panelElement.innerHTML = `<p class="text-muted mb-0">Aún no hay comunicados ni informes cargados.</p>`;
        return;
    }

    let recentIds = getRecentIds(informes, RECENT_REPORTS_STORAGE_KEY, 5);
    let selectedReportId = recentIds[0] || informes[0].id;
    let activeCategory = "TODAS";

    const extraCategories = informes
        .map(inf => inf.tag)
        .filter(tag => tag && !FIXED_REPORT_CATEGORIES.includes(tag));
    const categories = [...FIXED_REPORT_CATEGORIES, ...new Set(extraCategories)];

    function selectReport(reportId, scrollToViewer = false) {
        selectedReportId = reportId;
        recentIds = pushRecentId(reportId, informes, RECENT_REPORTS_STORAGE_KEY, 5);
        drawReports();
        if (scrollToViewer) {
            const viewer = document.getElementById("featured-report-anchor");
            if (viewer) {
                viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
    }

    function drawReports() {
        const foundIndex = informes.findIndex(inf => inf.id === selectedReportId);
        const selectedIndex = foundIndex >= 0 ? foundIndex : 0;
        const selectedReport = informes[selectedIndex];
        const recentReports = recentIds
            .map(id => informes.find(inf => inf.id === id))
            .filter(Boolean);

        const filteredReports = activeCategory === "TODAS"
            ? informes
            : informes.filter(inf => inf.tag === activeCategory);

        const hasPdf = Boolean(selectedReport.pdfUrl && selectedReport.pdfUrl.trim());
        const hasOneDrive = Boolean(selectedReport.onedriveUrl && selectedReport.onedriveUrl.trim());

        panelElement.innerHTML = `
            <div class="gallery-layout">
                <aside class="gallery-sidebar" aria-label="Informes y comunicados vistos recientemente">
                    <h3 class="gallery-sidebar-title">Recientes</h3>
                    <div class="recent-list">
                        ${recentReports.map(item => `
                            <article 
                                class="recent-card ${item.id === selectedReport.id ? 'is-current' : ''}" 
                                data-report-id="${escapeText(item.id)}"
                                title="Abrir: ${escapeText(item.titulo)}">
                                <div class="recent-thumb-wrapper recent-report-thumb">
                                    <img src="${escapeText(getReportThumbnail(item))}" alt="${escapeText(item.titulo)}" loading="lazy">
                                    <span class="report-pdf-mini">
                                        <i class="far fa-file-pdf"></i>
                                    </span>
                                </div>
                                <span class="media-tag-pill">${escapeText(item.tag)}</span>
                                <h4 class="recent-card-title">${escapeText(item.titulo)}</h4>
                                <div class="recent-card-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                            </article>
                        `).join('')}
                    </div>
                </aside>

                <div class="gallery-main-panel">
                    <div id="featured-report-anchor">
                        <h2 class="gallery-main-title">${escapeText(tabData.encabezado)}</h2>
                        <div class="gallery-main-subtitle">${escapeText(tabData.subtitulo)}</div>
                        <p class="gallery-main-intro">${escapeText(tabData.descripcion)}</p>
                    </div>

                    <div class="featured-viewer-card">
                        <div class="pdf-viewer-toolbar">
                            <div class="pdf-toolbar-title">
                                <i class="far fa-file-pdf text-danger me-2"></i>
                                <span>${escapeText(selectedReport.titulo)}</span>
                            </div>
                            <div class="pdf-toolbar-actions">
                                ${hasPdf ? `
                                    <a href="${escapeText(selectedReport.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary">
                                        <i class="fas fa-external-link-alt me-1"></i>Abrir PDF
                                    </a>
                                    <a href="${escapeText(selectedReport.pdfUrl)}" download class="btn btn-sm btn-outline-secondary">
                                        <i class="fas fa-download me-1"></i>Descargar
                                    </a>
                                ` : ''}
                                ${hasOneDrive ? `
                                    <a href="${escapeText(selectedReport.onedriveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary">
                                        <i class="fas fa-cloud me-1"></i>OneDrive
                                    </a>
                                ` : ''}
                                <span class="badge bg-dark rounded-pill px-3 py-2">${selectedIndex + 1} / ${informes.length}</span>
                            </div>
                        </div>

                        <div class="featured-pdf-stage">
                            <button type="button" class="viewer-nav-btn viewer-nav-prev" id="btn-prev-report" title="Documento anterior" aria-label="Documento anterior">
                                <i class="fas fa-chevron-left"></i>
                            </button>

                            ${renderPdfViewerStage(selectedReport)}

                            <button type="button" class="viewer-nav-btn viewer-nav-next" id="btn-next-report" title="Documento siguiente" aria-label="Documento siguiente">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>

                        <div class="featured-caption-body">
                            <span class="media-tag-pill">${escapeText(selectedReport.tag)}</span>
                            <h3 class="featured-caption-title">${escapeText(selectedReport.titulo)}</h3>
                            <div class="featured-caption-meta">
                                <span><i class="fas fa-map-marker-alt me-1 text-secondary"></i>${escapeText(selectedReport.lugar)}</span>
                                <span><i class="fas fa-user me-1 text-secondary"></i>${escapeText(selectedReport.autor)}</span>
                                <span><i class="far fa-calendar-alt me-1 text-secondary"></i>${escapeText(selectedReport.fecha)}</span>
                            </div>
                            <p class="featured-caption-desc">${escapeText(selectedReport.descripcion)}</p>
                        </div>
                    </div>

                    <div class="gallery-grid-header">
                        <div>
                            <h4 class="fw-bold text-dark mb-0" style="font-size: 1.05rem;">Documentos del proyecto</h4>
                            <small class="text-muted">Haz clic en cualquier comunicado o informe para cargarlo en el lector PDF</small>
                        </div>
                        <div class="gallery-filter-pills">
                            ${categories.map(cat => `
                                <button 
                                    type="button" 
                                    class="filter-pill-btn ${cat === activeCategory ? 'active' : ''}" 
                                    data-report-category="${escapeText(cat)}">
                                    ${escapeText(cat)}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="gallery-grid">
                        ${filteredReports.length ? filteredReports.map(item => `
                            <article 
                                class="grid-photo-card ${item.id === selectedReport.id ? 'is-selected' : ''}" 
                                data-report-id="${escapeText(item.id)}">
                                <div class="grid-photo-thumb">
                                    <img src="${escapeText(getReportThumbnail(item))}" alt="${escapeText(item.titulo)}" loading="lazy">
                                    <span class="grid-photo-badge-icon" title="Leer PDF">
                                        <i class="far fa-file-pdf"></i>
                                    </span>
                                </div>
                                <div class="grid-photo-body">
                                    <div><span class="media-tag-pill">${escapeText(item.tag)}</span></div>
                                    <h5 class="grid-photo-title">${escapeText(item.titulo)}</h5>
                                    <div class="grid-photo-meta">${escapeText(item.lugar)} • ${escapeText(item.fecha)}</div>
                                </div>
                            </article>
                        `).join('') : `
                            <div class="col-12">
                                <p class="text-muted mb-0">No hay documentos en la categoría "${escapeText(activeCategory)}".</p>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;

        panelElement.querySelectorAll("[data-report-id]").forEach(card => {
            card.addEventListener("click", () => {
                const id = card.getAttribute("data-report-id");
                selectReport(id, true);
            });
        });

        const prevBtn = document.getElementById("btn-prev-report");
        const nextBtn = document.getElementById("btn-next-report");

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                const prevIndex = (selectedIndex - 1 + informes.length) % informes.length;
                selectReport(informes[prevIndex].id, false);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                const nextIndex = (selectedIndex + 1) % informes.length;
                selectReport(informes[nextIndex].id, false);
            });
        }

        panelElement.querySelectorAll("[data-report-category]").forEach(btn => {
            btn.addEventListener("click", () => {
                activeCategory = btn.getAttribute("data-report-category");
                drawReports();
            });
        });
    }

    drawReports();
}

// =========================================================================
// RENDERIZADOR BASE PARA OTRAS SECCIONES SIMPLES
// =========================================================================

function renderSimpleTabContent(panelElement, currentTab) {
    panelElement.innerHTML = `
        <div class="mb-4">
            <h2 class="gallery-main-title">${escapeText(currentTab.encabezado)}</h2>
            <div class="gallery-main-subtitle">${escapeText(currentTab.subtitulo)}</div>
            <p class="gallery-main-intro mb-0">${escapeText(currentTab.descripcion)}</p>
        </div>

        <div class="row g-4">
            ${(currentTab.items || []).map(item => `
                <div class="col-md-4">
                    <div class="p-4 border rounded-3 bg-light h-100">
                        <span class="media-tag-pill mb-2">${escapeText(item.tag)}</span>
                        <h5 class="fw-bold text-dark mb-1">${escapeText(item.titulo)}</h5>
                        <div class="text-muted small">${escapeText(item.meta)}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}