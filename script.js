/* =====================================================
   Kreativa Tech — Main Script
   Single DOMContentLoaded, all features consolidated
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initServices();
    initCaseStudies();
    initAppsShowcase();
    initContactForm();
    initThreatTicker();
    initROICalculator();
    initRadarChart();
    initThreatMap();
    initCardGlowEffects();
    initCounterObserver();
    initDemoBar();
    initCookieBanner();
    initExitIntent();
    initMobileMenuLinks();
    initParticles();
});

/* =====================================================
   NAVIGATION
   ===================================================== */
function initNav() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileOverlay');
    const closeBtn = document.getElementById('mobileMenuClose');
    const navbar = document.querySelector('.navbar');

    if (!btn || !menu) return;

    const openMenu = () => {
        menu.classList.add('open');
        menu.setAttribute('aria-hidden', 'false');
        btn.setAttribute('aria-expanded', 'true');
        overlay.classList.add('visible');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        menu.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
        btn.setAttribute('aria-expanded', 'false');
        overlay.classList.remove('visible');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    btn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
    });

    // Scroll-based navbar shadow
    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.style.background = window.scrollY > 60
                ? 'rgba(2, 8, 23, 0.97)'
                : 'rgba(2, 8, 23, 0.85)';
        }
    }, { passive: true });
}

function initMobileMenuLinks() {
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const menu = document.getElementById('mobileMenu');
            const overlay = document.getElementById('mobileOverlay');
            const btn = document.getElementById('mobileMenuBtn');
            if (menu) { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); }
            if (overlay) { overlay.classList.remove('visible'); overlay.setAttribute('aria-hidden', 'true'); }
            if (btn) btn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/* =====================================================
   STICKY DEMO BAR
   ===================================================== */
function initDemoBar() {
    const bar = document.getElementById('demoBar');
    const closeBtn = document.getElementById('demoBarClose');
    let dismissed = false;

    if (!bar) return;

    const showBar = () => {
        if (!dismissed) {
            bar.classList.add('visible');
            bar.setAttribute('aria-hidden', 'false');
        }
    };

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            dismissed = true;
            bar.classList.remove('visible');
            bar.setAttribute('aria-hidden', 'true');
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) showBar();
    }, { passive: true });
}

/* =====================================================
   COOKIE BANNER
   ===================================================== */
function initCookieBanner() {
    const banner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('cookieAccept');
    const declineBtn = document.getElementById('cookieDecline');

    if (!banner) return;
    if (localStorage.getItem('kt_cookies')) return;

    setTimeout(() => banner.classList.add('visible'), 1200);

    const dismiss = () => {
        banner.classList.remove('visible');
    };

    acceptBtn?.addEventListener('click', () => {
        localStorage.setItem('kt_cookies', 'accepted');
        dismiss();
    });

    declineBtn?.addEventListener('click', () => {
        localStorage.setItem('kt_cookies', 'declined');
        dismiss();
    });
}

/* =====================================================
   EXIT INTENT MODAL
   ===================================================== */
function initExitIntent() {
    const modal = document.getElementById('exitModal');
    const closeBtn = document.getElementById('exitModalClose');
    const backdrop = document.getElementById('modalBackdrop');
    const form = document.getElementById('exitForm');

    if (!modal) return;
    if (sessionStorage.getItem('kt_exit_shown')) return;

    const openModal = () => {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        sessionStorage.setItem('kt_exit_shown', '1');
        const firstInput = modal.querySelector('input, button');
        if (firstInput) setTimeout(() => firstInput.focus(), 100);
    };

    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    // Trigger on mouse leaving viewport (exit intent)
    let triggered = false;
    document.addEventListener('mouseleave', e => {
        if (!triggered && e.clientY < 0) {
            triggered = true;
            // Only show if user has scrolled at least 30% of page
            const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
            if (scrolled > 0.25) openModal();
        }
    });

    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    form?.addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('exitEmail')?.value;
        if (email) {
            const btn = form.querySelector('button[type="submit"]');
            if (btn) {
                btn.textContent = 'Report Sent! Check Your Inbox.';
                btn.disabled = true;
            }
            setTimeout(closeModal, 2000);
        }
    });
}

/* =====================================================
   SERVICE CARDS
   ===================================================== */
function initServices() {
    const services = [
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
            title: 'AI Threat Detection',
            description: 'Before attackers finish their reconnaissance, our AI has already flagged the anomaly and quarantined the session. Stop incidents before they escalate.'
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
            title: 'Compliance Automation',
            description: 'GDPR, HIPAA, NIST, SOC2, and ISO 27001 — managed automatically. Procurement-ready audit trails generated in real time. Up to 95% less manual effort.'
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>`,
            title: 'Risk Management',
            description: 'Quantify your actual exposure in dollar terms. Our risk model translates vulnerabilities into financial impact so you can prioritise what matters most to the board.'
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
            title: 'Incident Response',
            description: 'Automated playbooks that contain threats in under 2 minutes. When every second costs money, having pre-approved response actions closes the window attackers need.'
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
            title: 'SIEM Integration',
            description: '150+ pre-built connectors for your existing SIEM, SOAR, EDR, and cloud providers. No rip-and-replace. No 6-month implementation projects.'
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
            title: 'Security Operations',
            description: "Augment your SOC team with AI that never sleeps. Triage alerts, investigate anomalies, and escalate only what requires human judgment — so your analysts focus on what matters."
        }
    ];

    const grid = document.querySelector('.services-grid');
    if (!grid) return;

    grid.innerHTML = services.map(s => `
        <div class="service-card">
            <div class="service-icon" aria-hidden="true">${s.icon}</div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
        </div>
    `).join('');
}

/* =====================================================
   CASE STUDIES
   ===================================================== */
function initCaseStudies() {
    const studies = [
        {
            title: 'Banking Lateral Movement Stopped',
            industry: 'finance',
            description: 'A zero-trust architecture implementation identified and blocked a nation-state lateral movement campaign across 12 internal systems — undetected by the legacy SIEM for 8 hours.',
            roi: 'Breach avoided: ~$4.2M estimated cost',
            metric: '$4.2M saved'
        },
        {
            title: 'Healthcare HIPAA Transformation',
            industry: 'healthcare',
            description: 'HIPAA compliance automation reduced manual audit preparation from 4 weeks to 3 days. SOC 2 Type II certification achieved in 60 days instead of 18 months.',
            roi: '87% reduction in compliance overhead',
            metric: '87% less overhead'
        },
        {
            title: 'Retail Ransomware Contained in 94 Seconds',
            industry: 'retail',
            description: 'Ransomware deployed during peak trading season across 200+ store POS systems. Automated playbooks isolated infected endpoints and restored operations before any data was exfiltrated.',
            roi: 'Estimated $12M+ in prevented losses',
            metric: '$12M+ prevented'
        },
        {
            title: 'Financial Services Compliance Audit',
            industry: 'finance',
            description: 'Automated generation of audit-ready compliance documentation for a $50B AUM asset manager. Reduced regulatory reporting from 6 FTE-months per year to 3 weeks of automated reports.',
            roi: '240% ROI in year one',
            metric: '240% ROI'
        },
        {
            title: 'Healthcare Network SOC Transformation',
            industry: 'healthcare',
            description: 'Reduced false positive alert volume by 94%, allowing a 3-person SOC team to operate at the capacity of a team of 12 without additional headcount.',
            roi: '94% false positive reduction',
            metric: '94% fewer alerts'
        },
        {
            title: 'E-Commerce Fraud Detection',
            industry: 'retail',
            description: 'AI-powered anomaly detection identified a coordinated account takeover campaign targeting 18,000 high-value customer accounts before any transactions were processed fraudulently.',
            roi: 'Prevented $2.8M in fraud losses',
            metric: '$2.8M saved'
        }
    ];

    const grid = document.querySelector('.case-study-grid');
    if (!grid) return;

    const renderStudies = (filter) => {
        const filtered = filter === 'all' ? studies : studies.filter(s => s.industry === filter);
        grid.innerHTML = filtered.map(s => `
            <div class="case-study" data-industry="${s.industry}">
                <div class="case-study-tag">${s.industry.charAt(0).toUpperCase() + s.industry.slice(1)}</div>
                <h3>${s.title}</h3>
                <p>${s.description}</p>
                <p><strong>${s.metric}</strong></p>
            </div>
        `).join('');
        initCardGlowEffects();
    };

    renderStudies('all');

    document.querySelectorAll('.filters button').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderStudies(btn.dataset.filter);
        });
    });
}

/* =====================================================
   APPS SHOWCASE
   ===================================================== */
function initAppsShowcase() {
    const apps = [
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
            title: 'SecureVault Mobile',
            description: 'Military-grade encrypted document storage and secure communication for mobile workforces. FIPS 140-2 compliant.',
            badges: ['Mobile', 'iOS', 'Android', 'FIPS 140-2']
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
            title: 'Network Sentinel',
            description: 'Real-time network traffic analysis and anomaly detection with sub-second alerting. Visualise your attack surface in a live dashboard.',
            badges: ['Enterprise', 'Real-time', 'Dashboard']
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M4.93 4.93a10 10 0 0 0 0 14.14"/><path d="M8.46 8.46a5 5 0 0 0 0 7.07"/></svg>`,
            title: 'Threat Intelligence Hub',
            description: 'Aggregate, correlate, and act on threat intelligence from 200+ global feeds. Contextualise IOCs against your environment automatically.',
            badges: ['Intelligence', 'IOC', 'Automation']
        },
        {
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
            title: 'DataFlow Secure',
            description: 'Enterprise data pipeline monitoring with built-in DLP rules. Detect data exfiltration attempts before sensitive records leave your perimeter.',
            badges: ['DLP', 'Cloud', 'Data Security']
        }
    ];

    const grid = document.querySelector('.apps-grid');
    if (!grid) return;

    grid.innerHTML = apps.map(app => `
        <div class="app-card">
            <div class="app-icon" aria-hidden="true">${app.icon}</div>
            <h3>${app.title}</h3>
            <p>${app.description}</p>
            <div class="app-badges" aria-label="Tags: ${app.badges.join(', ')}">
                ${app.badges.map(b => `<span class="app-badge">${b}</span>`).join('')}
            </div>
        </div>
    `).join('');

    initCardGlowEffects();
}

/* =====================================================
   CONTACT FORM
   ===================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const emailInput = document.getElementById('contactEmail');
    const replyTo = document.getElementById('replyTo');
    if (!form) return;

    emailInput?.addEventListener('input', e => {
        if (replyTo) replyTo.value = e.target.value;
    });

    form.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        const originalHTML = btn.innerHTML;

        btn.disabled = true;
        btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" class="spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Sending...
        `;

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    Demo Booked! Check Your Email
                `;
                btn.style.background = 'var(--success)';
                form.reset();
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 5000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (err) {
            btn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
                Error — Try Again
            `;
            btn.style.background = 'var(--danger)';
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }
    });
}

/* =====================================================
   THREAT TICKER
   ===================================================== */
function initThreatTicker() {
    const threats = [
        'New Zero-Day Exploit Detected in the Wild — CVE-2025-2847',
        'Global Ransomware Campaigns Up 43% YTD — AI-powered variants rising',
        'AI-Generated Phishing Emails Bypassing Legacy SEG Filters',
        'Critical Vulnerability in Apache httpd — Patch Available Now',
        'Nation-State Actors Targeting Critical Infrastructure — CISA Advisory',
        'Supply Chain Attack Campaign Identified Across Financial Sector'
    ];

    const ticker = document.querySelector('#ticker-text');
    if (!ticker) return;

    let idx = 0;

    const update = () => {
        ticker.style.opacity = '0';
        setTimeout(() => {
            ticker.textContent = threats[idx];
            ticker.style.opacity = '1';
            idx = (idx + 1) % threats.length;
        }, 400);
    };

    ticker.style.transition = 'opacity 0.4s ease';
    update();
    setInterval(update, 8000);
}

/* =====================================================
   ROI CALCULATOR (Working)
   ===================================================== */
function initROICalculator() {
    const sizeSelect = document.getElementById('company-size');
    const industrySelect = document.getElementById('industry-select');
    const rangeInput = document.getElementById('employee-count');
    const rangeDisplay = document.getElementById('employee-display');
    const calcBtn = document.getElementById('calculate-risk');
    const placeholder = document.getElementById('roiPlaceholder');
    const results = document.getElementById('roiResults');

    if (!calcBtn) return;

    // IBM Cost of a Data Breach 2024 — base costs by company size
    const BASE_BREACH_COST = {
        small: 3_200_000,
        medium: 5_800_000,
        large: 8_500_000,
        enterprise: 14_000_000
    };

    // Industry multipliers (relative to average)
    const INDUSTRY_MULT = {
        healthcare:    1.58,  // $10.9M average
        financial:     1.28,
        technology:    1.10,
        retail:        0.92,
        manufacturing: 0.95,
        government:    0.85
    };

    // Compliance hours saved per analyst per month by industry
    const COMPLIANCE_HOURS = {
        healthcare:    95,
        financial:     85,
        technology:    60,
        retail:        55,
        manufacturing: 50,
        government:    70
    };

    if (rangeInput && rangeDisplay) {
        rangeInput.addEventListener('input', () => {
            const v = parseInt(rangeInput.value);
            rangeDisplay.textContent = `${v} analyst${v !== 1 ? 's' : ''}`;
            rangeInput.setAttribute('aria-valuenow', v);
        });
    }

    calcBtn.addEventListener('click', () => {
        const size = sizeSelect?.value || 'medium';
        const industry = industrySelect?.value || 'technology';
        const analysts = parseInt(rangeInput?.value || '5');

        const baseCost = BASE_BREACH_COST[size] || BASE_BREACH_COST.medium;
        const mult = INDUSTRY_MULT[industry] || 1;
        const avgBreachCost = baseCost * mult;

        // Conservative 65% breach cost reduction with Kreativa
        const breachReduction = avgBreachCost * 0.65;

        // Compliance hours saved (all analysts × hours per analyst)
        const hoursPerMonth = (COMPLIANCE_HOURS[industry] || 65) * analysts;
        const hourlyRate = 85; // $85/hr average security analyst cost
        const annualComplianceSavings = hoursPerMonth * 12 * hourlyRate;

        // Estimated platform cost (rough Starter/Pro range)
        const annualInvestment = size === 'enterprise' ? 180_000
            : size === 'large' ? 96_000
            : size === 'medium' ? 48_000
            : 18_000;

        const totalBenefit = breachReduction + annualComplianceSavings;
        const roi = Math.round(((totalBenefit - annualInvestment) / annualInvestment) * 100);

        // Animate results in
        if (placeholder) placeholder.style.display = 'none';
        if (results) results.style.display = 'block';

        const breachEl = document.getElementById('breachReduction');
        const compEl = document.getElementById('complianceHours');
        const roiEl = document.getElementById('roi-score');

        if (breachEl) {
            animateValue(breachEl, 0, breachReduction, 1200, v => `$${(v / 1_000_000).toFixed(1)}M`);
        }
        if (compEl) {
            animateValue(compEl, 0, hoursPerMonth, 1000, v => `${Math.round(v)} hrs`);
        }
        if (roiEl) {
            animateValue(roiEl, 0, roi, 1500, v => `${Math.round(v)}%`);
        }

        // Scroll result into view on mobile
        if (window.innerWidth <= 768) {
            document.getElementById('riskResult')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

function animateValue(el, from, to, duration, formatter) {
    const start = performance.now();
    const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = formatter(from + (to - from) * eased);
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

/* =====================================================
   RADAR CHART
   ===================================================== */
function initRadarChart() {
    const ctx = document.getElementById('radarChart');
    if (!ctx || !window.Chart) return;

    const chart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Network', 'Applications', 'Data', 'Endpoints', 'Cloud'],
            datasets: [{
                label: 'Threat Level',
                data: [30, 45, 25, 50, 35],
                backgroundColor: 'rgba(59,130,246,0.1)',
                borderColor: '#3B82F6',
                pointBackgroundColor: '#3B82F6',
                pointBorderColor: '#fff',
                pointHoverRadius: 5,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(148,163,184,0.12)' },
                    grid: { color: 'rgba(148,163,184,0.12)' },
                    pointLabels: {
                        color: '#94A3B8',
                        font: { family: 'Inter', size: 12 }
                    },
                    ticks: { display: false, beginAtZero: true }
                }
            },
            plugins: { legend: { display: false } }
        }
    });

    setupScanButton(chart);
    return chart;
}

function setupScanButton(chart) {
    const btn = document.getElementById('scanBtn');
    if (!btn || !chart) return;

    btn.addEventListener('click', () => {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.innerHTML = `
            <svg class="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Scanning...
        `;

        setTimeout(() => {
            const newData = [
                Math.floor(Math.random() * 60) + 20,
                Math.floor(Math.random() * 60) + 20,
                Math.floor(Math.random() * 60) + 20,
                Math.floor(Math.random() * 60) + 20,
                Math.floor(Math.random() * 60) + 20
            ];
            chart.data.datasets[0].data = newData;
            chart.update();

            btn.disabled = false;
            btn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                Scan Complete
            `;

            setTimeout(() => {
                btn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Run Security Scan
                `;
            }, 2500);
        }, 2000);
    });
}

/* =====================================================
   COUNTER ANIMATION (IntersectionObserver — only when visible)
   ===================================================== */
function initCounterObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target') || el.getAttribute('data-count'));
                if (!target || el.dataset.animated) return;
                el.dataset.animated = '1';
                animateValue(el, 0, target, 2000, v => Math.floor(v).toLocaleString());
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('[data-target], [data-count]').forEach(el => {
        observer.observe(el);
    });
}

/* =====================================================
   THREAT MAP (D3)
   ===================================================== */
function initThreatMap() {
    const container = document.getElementById('threatMap');
    if (!container || !window.d3 || !window.topojson) return;

    const width = container.clientWidth || 800;
    const height = Math.min(480, window.innerWidth < 600 ? 300 : 480);

    const svg = d3.select('#threatMap')
        .append('svg')
        .attr('width', '100%')
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMidYMid meet');

    const projection = d3.geoMercator()
        .scale(width / 6.5)
        .translate([width / 2, height / 1.6]);

    const path = d3.geoPath().projection(projection);

    const threatPoints = [
        { loc: [-74.006, 40.7128], severity: 'critical', label: 'New York' },
        { loc: [-118.244, 34.052], severity: 'warning', label: 'Los Angeles' },
        { loc: [139.692, 35.690], severity: 'critical', label: 'Tokyo' },
        { loc: [-0.128, 51.507], severity: 'warning', label: 'London' },
        { loc: [37.617, 55.756], severity: 'neutral', label: 'Moscow' },
        { loc: [2.349, 48.864], severity: 'neutral', label: 'Paris' },
        { loc: [121.473, 31.230], severity: 'critical', label: 'Shanghai' },
        { loc: [77.209, 28.614], severity: 'warning', label: 'New Delhi' }
    ];

    const colorMap = { critical: '#EF4444', warning: '#EAB308', neutral: '#22C55E' };

    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
        .then(world => {
            const countries = topojson.feature(world, world.objects.countries);

            svg.selectAll('.country')
                .data(countries.features)
                .enter()
                .append('path')
                .attr('class', 'country')
                .attr('d', path)
                .style('fill', 'rgba(30,41,59,0.8)')
                .style('stroke', 'rgba(148,163,184,0.15)');

            threatPoints.forEach(t => {
                const coords = projection(t.loc);
                if (!coords) return;
                const [x, y] = coords;

                // Pulse ring (critical/warning only)
                if (t.severity !== 'neutral') {
                    svg.append('circle')
                        .attr('cx', x).attr('cy', y).attr('r', 8)
                        .style('fill', 'none')
                        .style('stroke', colorMap[t.severity])
                        .style('opacity', 0.5)
                        .call(sel => {
                            if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
                                const animate = () => sel
                                    .attr('r', 4)
                                    .style('opacity', 0.6)
                                    .transition().duration(2000)
                                    .attr('r', 18)
                                    .style('opacity', 0)
                                    .on('end', animate);
                                animate();
                            }
                        });
                }

                svg.append('circle')
                    .attr('cx', x).attr('cy', y).attr('r', 5)
                    .style('fill', colorMap[t.severity])
                    .style('opacity', 0.9)
                    .append('title').text(`${t.label} — ${t.severity}`);
            });

            // Animate the stat counters once map loads
            initCounterObserver();
        })
        .catch(() => {
            container.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:3rem 0;">Map unavailable — threat data feed active.</p>';
        });
}

/* =====================================================
   CARD GLOW EFFECTS (Mouse-follow radial gradient)
   ===================================================== */
function initCardGlowEffects() {
    const cards = document.querySelectorAll('.service-card, .case-study, .chart-container, .app-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
        card.addEventListener('mouseleave', () => {
            card.style.removeProperty('--mouse-x');
            card.style.removeProperty('--mouse-y');
        });
    });
}

/* =====================================================
   THREE.JS PARTICLE BACKGROUND
   ===================================================== */
function initParticles() {
    const canvas = document.getElementById('threeCanvas');
    if (!canvas || !window.THREE) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.style.display = 'none';
        return;
    }

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const count = 1500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 10;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.018,
        color: new THREE.Color(0x3B82F6),
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const mesh = new THREE.Points(geometry, material);
    scene.add(mesh);

    let animId;
    const animate = () => {
        animId = requestAnimationFrame(animate);
        mesh.rotation.x += 0.0003;
        mesh.rotation.y += 0.0008;
        renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Clean up if section leaves view
    const heroObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
            cancelAnimationFrame(animId);
        } else {
            animate();
        }
    }, { threshold: 0 });
    heroObserver.observe(canvas.closest('.hero') || canvas);
}

/* CSS spin utility (injected) */
const style = document.createElement('style');
style.textContent = `
  .spin { animation: spin 1s linear infinite; transform-origin: center; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spin { animation: none; } }
`;
document.head.appendChild(style);
