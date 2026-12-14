document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderHero();
    renderSolucionesModule("solutions-module-container");
    renderOrganizacionTematica("organizacion-tematica-container");
    renderMapaCausas("mapa-causas-container");
});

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

function renderSolucionesModule(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let activeIndex = 0;

    function draw() {
        const lineaActual = SITE_DATA1.solucionesLineas[activeIndex];

        container.innerHTML = `
            <div class="soluciones-wrapper p-4 p-md-5 bg-white border rounded-4 shadow-sm mb-5">
                <h2 class="soluciones-title fw-bold mb-4">SOLUCIONES</h2>
                
                <div class="tabs-container d-flex flex-wrap gap-2 mb-4" id="tabsList">
                    ${SITE_DATA1.solucionesLineas.map((tab, idx) => `
                        <button class="tab-btn ${idx === activeIndex ? 'active' : ''}" data-index="${idx}">
                            ${tab.nombre}
                        </button>
                    `).join('')}
                </div>

                <div class="content-card p-4 bg-light rounded-3 border">
                    <div class="table-responsive mb-4">
                        <table class="table triangulation-table mb-0">
                            <thead>
                                <tr>
                                    <th style="width: 35%;">Problema</th>
                                    <th style="width: 35%;">Causa</th>
                                    <th style="width: 30%;">Solución</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${lineaActual.matriz.map(m => `
                                    <tr>
                                        <td>${m.problema}</td>
                                        <td>${m.causa}</td>
                                        <td>${m.solucion}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>

                    <div class="evidences-box bg-white border rounded-3 mb-4 overflow-hidden">
                        <div class="evidences-header text-white text-center fw-semibold py-2">Evidencias grupos focales</div>
                        <div class="row g-0">
                            <div class="col-md-6 p-3 border-end">
                                <div class="evidence-col-title fw-bold mb-2 text-dark"><i class="fas fa-landmark me-2 text-warning"></i>Instituciones</div>
                                <ul class="mb-0 ps-3 small text-secondary">
                                    ${lineaActual.evidencias.instituciones.map(item => `<li>${item}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="col-md-6 p-3">
                                <div class="evidence-col-title fw-bold mb-2 text-dark"><i class="fas fa-users me-2 text-warning"></i>Habitantes</div>
                                <ul class="mb-0 ps-3 small text-secondary">
                                    ${lineaActual.evidencias.habitantes.map(item => `<li>${item}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="row g-4">
                        <div class="col-md-6">
                            <div class="info-card bg-white p-3 border rounded-3 h-100 border-start-gold">
                                <div class="info-card-title fw-bold mb-1 text-dark">Solución estratégica</div>
                                <p class="text-primary fw-semibold small mb-2">${lineaActual.tituloEstrategico}</p>
                                <ul class="mb-0 ps-3 small text-secondary">
                                    ${lineaActual.solucionEstrategica.map(item => `<li>${item}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="info-card bg-white p-3 border rounded-3 h-100 border-start-gold">
                                <div class="info-card-title fw-bold mb-2 text-dark">Impacto Esperado</div>
                                <ul class="mb-0 ps-3 small text-secondary">
                                    ${lineaActual.impactoEsperado.map(item => `<li>${item}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                activeIndex = parseInt(e.currentTarget.getAttribute('data-index'));
                draw();
            });
        });
    }

    draw();
}

function renderOrganizacionTematica(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const data = SITE_DATA1.organizacionTematica;
    let selectedDimensionIndex = 0;

    function renderView() {
        const dimActual = data.dimensiones[selectedDimensionIndex];

        container.innerHTML = `
            <div class="org-tematica-wrapper p-4 p-md-5 bg-white border rounded-4 shadow-sm mb-5">
                
                <div class="row align-items-center mb-5">
                    <div class="col-lg-6 mb-4 mb-lg-0">
                        <h2 class="fw-bold text-dark mb-2" style="font-size: 1.5rem;">${data.titulo}</h2>
                        <p class="text-muted mb-0 small" style="max-width: 550px;">${data.descripcion}</p>
                    </div>
                    <div class="col-lg-6">
                        <div class="p-3 bg-light border rounded-3 h-100 border-start-gold shadow-sm">
                            <div class="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                                <i class="fas fa-info-circle text-warning"></i> Interpretación:
                                <span class="badge bg-secondary fw-normal ms-auto" style="font-size: 0.75rem;">${dimActual.titulo}</span>
                            </div>
                            <p class="text-secondary small mb-0" id="interpretacion-text" style="line-height: 1.5;">
                                ${dimActual.interpretacion}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="org-network-container-svg">
                    <svg class="connector-svg" width="100%" height="100%">
                        <defs>
                            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#C5A058"/>
                            </marker>
                        </defs>
                        <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow)" />
                        <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow)" />
                        <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow)" />
                        <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow)" />
                    </svg>

                    ${data.dimensiones.map((dim, idx) => `
                        <div class="org-card card-${getCardPositionClass(idx)} border rounded-3 overflow-hidden shadow-sm bg-white ${idx === selectedDimensionIndex ? 'active-dimension' : ''}" data-index="${idx}">
                            <div class="org-card-header text-white p-3 d-flex align-items-center gap-3">
                                <i class="${dim.icono} fs-4"></i>
                                <span class="fw-bold">${dim.titulo}</span>
                            </div>
                            <div class="org-card-body p-3 bg-light">
                                <ul class="mb-0 ps-3 small text-secondary">
                                    ${dim.detalles.map(d => `<li>${d}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    `).join('')}

                    <div class="org-center-box shadow">
                        <div class="text-white fw-bold mb-1" style="font-size: 0.95rem; line-height: 1.2;">BIENESTAR DE LAS PERSONAS MAYORES</div>
                        <div class="d-flex align-items-center justify-content-center gap-2 text-white small pt-2 border-top border-light border-opacity-25">
                            <i class="fas fa-users"></i>
                            <span>4 Dimensiones</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.querySelectorAll('.org-card').forEach(card => {
            card.addEventListener('click', (e) => {
                selectedDimensionIndex = parseInt(e.currentTarget.getAttribute('data-index'));
                renderView();
            });
        });
    }

    function getCardPositionClass(index) {
        const positions = ['tl', 'tr', 'bl', 'br'];
        return positions[index] || 'tl';
    }

    renderView();
}

function renderMapaCausas(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const data = SITE_DATA1.mapaCausas;
    let selectedCausaIndex = 0;

    const boxPositionClasses = [
        "top-box-1", "top-box-2", 
        "side-box-l1", "side-box-l2", 
        "side-box-r1", "side-box-r2", 
        "bottom-box-1", "bottom-box-2"
    ];

    const medPositionClasses = [
        "med-top-l", "med-top-r", 
        "med-left", "med-right", 
        "med-bottom"
    ];

    function renderView() {
        const causaActual = data.causasExteriores[selectedCausaIndex];

        container.innerHTML = `
            <div class="mapa-causas-wrapper p-4 p-md-5 bg-white border rounded-4 shadow-sm mb-5">
                
                <div class="row align-items-center mb-4">
                    <div class="col-lg-6 mb-4 mb-lg-0">
                        <h2 class="fw-bold text-dark mb-2" style="font-size: 1.5rem;">${data.titulo}</h2>
                        <p class="text-muted mb-0 small" style="max-width: 550px;">${data.descripcion}</p>
                    </div>
                    <div class="col-lg-6">
                        <div class="p-3 bg-light border rounded-3 h-100 border-start-gold shadow-sm">
                            <div class="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                                <i class="fas fa-info-circle text-warning"></i> Interpretación:
                                <span class="badge bg-secondary fw-normal ms-auto" style="font-size: 0.75rem;">${causaActual.titulo}</span>
                            </div>
                            <p class="text-secondary small mb-0" style="line-height: 1.5;">
                                ${causaActual.interpretacion}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div class="mapa-causas-mockup">
                    <div class="circuit-border-box"></div>

                    <svg class="causas-svg" width="100%" height="100%">
                        <defs>
                            <marker id="arrow-causas" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#C5A058"/>
                            </marker>
                        </defs>
                        <line x1="50%" y1="50%" x2="41%" y2="28%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow-causas)" />
                        <line x1="50%" y1="50%" x2="59%" y2="28%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow-causas)" />
                        <line x1="50%" y1="50%" x2="50%" y2="74%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow-causas)" />
                        <line x1="50%" y1="50%" x2="28%" y2="50%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow-causas)" />
                        <line x1="50%" y1="50%" x2="72%" y2="50%" stroke="#C5A058" stroke-width="2.5" marker-end="url(#arrow-causas)" />
                    </svg>

                    ${data.causasExteriores.map((causa, idx) => `
                        <div class="causa-box ${boxPositionClasses[idx]} ${idx === selectedCausaIndex ? 'active-causa' : ''}" data-index="${idx}">
                            ${causa.titulo}
                        </div>
                    `).join('')}

                    ${data.sistemasInternos.map((sistema, idx) => `
                        <div class="causa-med ${medPositionClasses[idx]}">${sistema}</div>
                    `).join('')}

                    <div class="causa-central-node shadow">
                        <span class="fw-bold text-white">${data.nodoCentral}</span>
                    </div>
                </div>
            </div>
        `;

        container.querySelectorAll('.causa-box').forEach(box => {
            box.addEventListener('click', (e) => {
                selectedCausaIndex = parseInt(e.currentTarget.getAttribute('data-index'));
                renderView();
            });
        });
    }

    renderView();
}