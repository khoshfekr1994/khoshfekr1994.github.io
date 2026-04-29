/* =============================================
   CV WEBSITE — JavaScript
   Animated counters, skill bars, timeline,
   Leaflet map, D3 network graph, navigation
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ==================
    // NAVIGATION
    // ==================
    const navbar = document.getElementById('navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNav();
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
    navItems.forEach(item => {
        item.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // Active nav highlight
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
            }
        });
    }

    // ==================
    // INTERSECTION OBSERVER — Fade In & Trigger Animations
    // ==================
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

    // Generic fade-in
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .edu-card, .award-card, .service-card, .highlight-card, .contact-card, .stat-card').forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });

    // ==================
    // ANIMATED COUNTERS
    // ==================
    let countersAnimated = false;
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    function animateCounters() {
        document.querySelectorAll('.stat-card').forEach(card => {
            const target = parseInt(card.dataset.target);
            const suffix = card.dataset.suffix || '';
            const numberEl = card.querySelector('.stat-number');
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * eased);
                numberEl.textContent = current + suffix;
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }

    // ==================
    // SKILL BARS ANIMATION
    // ==================
    let skillsAnimated = false;
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                document.querySelectorAll('.skill-bar').forEach((bar, i) => {
                    const level = bar.dataset.level;
                    const fill = bar.querySelector('.skill-fill');
                    setTimeout(() => {
                        fill.style.width = level + '%';
                    }, i * 100);
                });
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) skillsObserver.observe(skillsSection);

    // ==================
    // PUBLICATIONS FILTER
    // ==================
    const pubFilters = document.querySelectorAll('.pub-filter');
    const pubItems = document.querySelectorAll('.pub-item');

    pubFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            pubFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            pubItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ==================
    // LEAFLET MAP
    // ==================
    initMap();

    // ==================
    // D3 NETWORK GRAPH
    // ==================
    initNetworkGraph();

});

// ==================
// MAP INITIALIZATION
// ==================
function initMap() {
    const mapEl = document.getElementById('world-map');
    if (!mapEl) return;

    const map = L.map('world-map', {
        scrollWheelZoom: false,
        zoomControl: true
    }).setView([35, 10], 2);

    // Clean minimal tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 18
    }).addTo(map);

    const locations = [
        // Work / Research - Blue
        { lat: 29.7604, lng: -95.3698, color: '#2563eb', title: 'Quest Diagnostics / MD Anderson', role: 'Data Scientist Manager / Postdoc Fellow', date: '2024 – Present', type: 'work' },
        { lat: 59.9139, lng: 10.7522, color: '#2563eb', title: 'Oslo University Hospital', role: 'PhD & Postdoc Fellow', date: '2020 – 2024', type: 'work' },
        // Visiting - Green
        { lat: 42.7370, lng: -84.4839, color: '#10b981', title: 'Michigan State University', role: 'Visiting Scholar', date: '2022 – 2023', type: 'visit' },
        { lat: 37.4275, lng: -122.1697, color: '#10b981', title: 'Stanford University', role: 'Visiting Scholar', date: 'March 2023', type: 'visit' },
        { lat: 34.1377, lng: -118.1253, color: '#10b981', title: 'California Institute of Technology', role: 'Visiting', date: 'March 2023', type: 'visit' },
        // Education - Yellow
        { lat: 59.9139, lng: 10.8522, color: '#f59e0b', title: 'University of Oslo', role: 'Ph.D.', date: '2020 – 2023', type: 'edu' },
        { lat: 35.6892, lng: 51.3890, color: '#f59e0b', title: 'Tarbiat Modares University', role: 'M.Sc.', date: '2017 – 2020', type: 'edu' },
        { lat: 35.7448, lng: 51.3733, color: '#f59e0b', title: 'K.N. Toosi University of Technology', role: 'B.Sc.', date: '2013 – 2017', type: 'edu' },
        // Conferences - Purple
        { lat: 52.3676, lng: -1.3397, color: '#8b5cf6', title: 'ACM NANOCOM 2023', role: 'Conference Paper', date: 'Warwick, UK', type: 'conf' },
        { lat: 41.3874, lng: 2.1686, color: '#8b5cf6', title: 'ACM NANOCOM 2022', role: 'Conference Paper', date: 'Barcelona, Spain', type: 'conf' },
        { lat: 40.2033, lng: -8.4103, color: '#8b5cf6', title: 'ACM SenSys 2021', role: 'Best Paper Award', date: 'Coimbra, Portugal', type: 'conf' },
        { lat: 45.4408, lng: 12.3155, color: '#8b5cf6', title: 'COST DYNALIFE', role: 'Conference', date: 'Venice, Italy', type: 'conf' },
        { lat: 40.6305, lng: 22.9444, color: '#8b5cf6', title: 'COST DYNALIFE', role: 'Workshop', date: 'Thessaloniki, Greece', type: 'conf' },
        { lat: 51.3397, lng: 6.8742, color: '#8b5cf6', title: 'COST Training School', role: 'Training', date: 'Mülheim, Germany', type: 'conf' },
        { lat: 33.7490, lng: -84.3880, color: '#8b5cf6', title: 'IEEE-EMBS BHI 2025', role: 'Conference Poster', date: 'Atlanta, GA', type: 'conf' },
        { lat: 52.2053, lng: 0.1218, color: '#8b5cf6', title: 'Wellcome Genome Campus', role: 'Workshop', date: 'Cambridge, UK', type: 'conf' },
        { lat: 55.6761, lng: 12.5683, color: '#8b5cf6', title: 'EPPEC 2024', role: 'Conference Poster', date: 'Copenhagen, Denmark', type: 'conf' },
        { lat: 41.3874, lng: 2.1786, color: '#8b5cf6', title: 'EULAR 2025', role: 'Conference Poster', date: 'Barcelona, Spain', type: 'conf' },
        { lat: 29.4241, lng: -98.4936, color: '#8b5cf6', title: 'SABCS 2025', role: 'Conference Poster', date: 'San Antonio, TX', type: 'conf' },
        { lat: 58.9700, lng: 5.7331, color: '#8b5cf6', title: 'AI in Neuroscience Summer School', role: 'Workshop', date: 'Stavanger, Norway', type: 'conf' },
    ];

    locations.forEach(loc => {
        const marker = L.circleMarker([loc.lat, loc.lng], {
            radius: loc.type === 'work' ? 10 : 7,
            fillColor: loc.color,
            fillOpacity: 0.85,
            color: '#fff',
            weight: 2
        }).addTo(map);

        marker.bindPopup(`
            <div class="map-popup-title">${loc.title}</div>
            <div class="map-popup-role">${loc.role}</div>
            <div class="map-popup-date">${loc.date}</div>
        `);

        // Pulse animation for work locations
        if (loc.type === 'work') {
            L.circleMarker([loc.lat, loc.lng], {
                radius: 16,
                fillColor: loc.color,
                fillOpacity: 0.15,
                color: loc.color,
                weight: 1,
                opacity: 0.3
            }).addTo(map);
        }
    });
}

// ==================
// D3 NETWORK GRAPH
// ==================
function initNetworkGraph() {
    const container = document.getElementById('network-graph');
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    const svg = d3.select('#network-graph')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    const nodes = [
        // Center
        { id: 'Hamid', group: 0, r: 28, label: 'Dr. Khoshfekr\nRudsari' },
        // Primary domains
        { id: 'AI/ML', group: 1, r: 22, label: 'AI / ML' },
        { id: 'Data Science', group: 2, r: 20, label: 'Data Science' },
        { id: 'Comp Bio', group: 3, r: 20, label: 'Computational\nBiology' },
        { id: 'Bioinformatics', group: 4, r: 20, label: 'Bioinformatics' },
        { id: 'Biostatistics', group: 5, r: 18, label: 'Biostatistics' },
        // Sub-areas
        { id: 'Cancer Detection', group: 1, r: 15, label: 'Cancer\nDetection' },
        { id: 'LLM/NLP', group: 1, r: 14, label: 'LLM / NLP' },
        { id: 'Deep Learning', group: 1, r: 14, label: 'Deep\nLearning' },
        { id: 'Digital Twins', group: 2, r: 14, label: 'Digital\nTwins' },
        { id: 'Predictive Analytics', group: 2, r: 14, label: 'Predictive\nAnalytics' },
        { id: 'Proteomics', group: 3, r: 14, label: 'Proteomics' },
        { id: 'scRNA-seq', group: 3, r: 13, label: 'scRNA-seq' },
        { id: 'Spatial TX', group: 3, r: 13, label: 'Spatial\nTranscriptomics' },
        { id: 'GWAS', group: 4, r: 14, label: 'GWAS' },
        { id: 'RNA-seq', group: 4, r: 13, label: 'RNA-seq' },
        { id: 'PRS', group: 4, r: 12, label: 'Polygenic\nRisk Score' },
        { id: 'Math Modeling', group: 5, r: 13, label: 'Mathematical\nModeling' },
        { id: 'Epidemiology', group: 5, r: 12, label: 'Epidemiology' },
        { id: 'Clinical Trials', group: 5, r: 12, label: 'Clinical\nTrials' },
    ];

    const links = [
        // Center connections
        { source: 'Hamid', target: 'AI/ML', strength: 3 },
        { source: 'Hamid', target: 'Data Science', strength: 3 },
        { source: 'Hamid', target: 'Comp Bio', strength: 3 },
        { source: 'Hamid', target: 'Bioinformatics', strength: 2 },
        { source: 'Hamid', target: 'Biostatistics', strength: 2 },
        // AI/ML
        { source: 'AI/ML', target: 'Cancer Detection', strength: 2 },
        { source: 'AI/ML', target: 'LLM/NLP', strength: 2 },
        { source: 'AI/ML', target: 'Deep Learning', strength: 2 },
        // Data Science
        { source: 'Data Science', target: 'Digital Twins', strength: 2 },
        { source: 'Data Science', target: 'Predictive Analytics', strength: 2 },
        // Comp Bio
        { source: 'Comp Bio', target: 'Proteomics', strength: 2 },
        { source: 'Comp Bio', target: 'scRNA-seq', strength: 2 },
        { source: 'Comp Bio', target: 'Spatial TX', strength: 2 },
        // Bioinformatics
        { source: 'Bioinformatics', target: 'GWAS', strength: 2 },
        { source: 'Bioinformatics', target: 'RNA-seq', strength: 2 },
        { source: 'Bioinformatics', target: 'PRS', strength: 1 },
        // Biostatistics
        { source: 'Biostatistics', target: 'Math Modeling', strength: 2 },
        { source: 'Biostatistics', target: 'Epidemiology', strength: 1 },
        { source: 'Biostatistics', target: 'Clinical Trials', strength: 1 },
        // Cross links
        { source: 'Cancer Detection', target: 'Proteomics', strength: 1 },
        { source: 'Cancer Detection', target: 'Predictive Analytics', strength: 1 },
        { source: 'Digital Twins', target: 'Deep Learning', strength: 1 },
        { source: 'GWAS', target: 'PRS', strength: 1 },
        { source: 'scRNA-seq', target: 'Spatial TX', strength: 1 },
        { source: 'Epidemiology', target: 'GWAS', strength: 1 },
    ];

    const color = d3.scaleOrdinal()
        .domain([0, 1, 2, 3, 4, 5])
        .range(['#2563eb', '#6d28d9', '#1d4ed8', '#9d174d', '#065f46', '#92400e']);

    const bgColor = d3.scaleOrdinal()
        .domain([0, 1, 2, 3, 4, 5])
        .range(['#dbeafe', '#ede9fe', '#dbeafe', '#fce7f3', '#d1fae5', '#fef3c7']);

    const simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(links).id(d => d.id).distance(d => d.strength > 1 ? 80 : 120).strength(d => d.strength * 0.15))
        .force('charge', d3.forceManyBody().strength(-300))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collision', d3.forceCollide().radius(d => d.r + 10));

    // Links
    const link = svg.append('g')
        .selectAll('line')
        .data(links)
        .join('line')
        .attr('stroke', '#e5e7eb')
        .attr('stroke-width', d => d.strength > 1 ? 2 : 1)
        .attr('stroke-opacity', 0.6);

    // Nodes group
    const node = svg.append('g')
        .selectAll('g')
        .data(nodes)
        .join('g')
        .call(d3.drag()
            .on('start', dragstarted)
            .on('drag', dragged)
            .on('end', dragended));

    // Node circles
    node.append('circle')
        .attr('r', d => d.r)
        .attr('fill', d => bgColor(d.group))
        .attr('stroke', d => color(d.group))
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .on('mouseover', function() {
            d3.select(this).transition().duration(200).attr('r', d => d.r + 4);
        })
        .on('mouseout', function() {
            d3.select(this).transition().duration(200).attr('r', d => d.r);
        });

    // Node labels
    node.each(function(d) {
        const g = d3.select(this);
        const lines = d.label.split('\n');
        const lineHeight = d.group === 0 ? 11 : 9;
        const fontSize = d.group === 0 ? '9px' : (d.r > 15 ? '8px' : '7px');
        const offset = -(lines.length - 1) * lineHeight / 2;

        lines.forEach((line, i) => {
            g.append('text')
                .text(line)
                .attr('text-anchor', 'middle')
                .attr('dy', offset + i * lineHeight + 3)
                .attr('font-size', fontSize)
                .attr('font-weight', d.group === 0 ? '700' : '600')
                .attr('fill', color(d.group))
                .attr('pointer-events', 'none');
        });
    });

    simulation.on('tick', () => {
        link
            .attr('x1', d => d.source.x)
            .attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x)
            .attr('y2', d => d.target.y);

        node.attr('transform', d => {
            d.x = Math.max(d.r, Math.min(width - d.r, d.x));
            d.y = Math.max(d.r, Math.min(height - d.r, d.y));
            return `translate(${d.x},${d.y})`;
        });
    });

    function dragstarted(event) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
    }

    function dragged(event) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
    }

    function dragended(event) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
    }

    // Responsive resize
    window.addEventListener('resize', () => {
        const newWidth = container.clientWidth;
        svg.attr('width', newWidth);
        simulation.force('center', d3.forceCenter(newWidth / 2, height / 2));
        simulation.alpha(0.3).restart();
    });
}
