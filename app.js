document.addEventListener('DOMContentLoaded', () => {

    // Initialize Lucide Icons safely
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ----------------------------------------------------
    // 1. Mouse-following Gradient Spotlight Effect
    // ----------------------------------------------------
    const cursorGlow = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
        if (cursorGlow) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }
    });

    // ----------------------------------------------------
    // 2. Canvas-based Floating Particle Engine
    // ----------------------------------------------------
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.3 - 0.4; // float upwards slowly
                this.opacity = Math.random() * 0.25 + 0.08;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.y < 0) {
                    this.y = canvas.height;
                    this.x = Math.random() * canvas.width;
                }
                if (this.x < 0 || this.x > canvas.width) {
                    this.speedX = -this.speedX;
                }
            }
            draw() {
                ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        const initParticles = () => {
            const count = Math.min(50, Math.floor(window.innerWidth / 24));
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };
        initParticles();
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    // ----------------------------------------------------
    // 3. Statistics Counter Ticker Animation
    // ----------------------------------------------------
    const animateStat = (card) => {
        const target = parseFloat(card.getAttribute('data-stat-target'));
        const suffix = card.getAttribute('data-stat-suffix') || '';
        const numberElement = card.querySelector('.stat-number');
        
        let start = 0;
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        
        const updateNumber = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const ease = progress * (2 - progress); // easeOutQuad
            const current = start + ease * (target - start);
            
            if (target % 1 === 0) {
                numberElement.textContent = `${Math.floor(current)}${suffix}`;
            } else {
                numberElement.textContent = `${current.toFixed(2)}${suffix}`;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                if (target % 1 === 0) {
                    numberElement.textContent = `${target}${suffix}`;
                } else {
                    numberElement.textContent = `${target.toFixed(2)}${suffix}`;
                }
            }
        };
        requestAnimationFrame(updateNumber);
    };

    // ----------------------------------------------------
    // 4. Scroll Reveal & Intersection Observers
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-slide-up, .reveal-fade');
    const skillBars = document.querySelectorAll('.skill-bar-wrapper');
    const statsContainer = document.querySelector('.stats-grid');
    const skillsLevels = document.querySelector('.skills-levels');
    let statsAnimated = false;
    let skillsAnimated = false;

    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const fill = bar.querySelector('.skill-bar-fill');
            const percent = bar.getAttribute('data-skill-percent');
            if (fill) fill.style.width = `${percent}%`;
        });
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                
                // If it is the stats counter grid, trigger counters once
                if (entry.target.classList.contains('stats-grid') && !statsAnimated) {
                    document.querySelectorAll('.stat-card').forEach(card => animateStat(card));
                    statsAnimated = true;
                }

                // If it is the skills list, trigger skill bar increments once
                if (entry.target.classList.contains('skills-levels') && !skillsAnimated) {
                    animateSkillBars();
                    skillsAnimated = true;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
    if (statsContainer) revealObserver.observe(statsContainer);
    if (skillsLevels) revealObserver.observe(skillsLevels);

    // ----------------------------------------------------
    // 5. Typewriter Animation Script
    // ----------------------------------------------------
    const typewriterElement = document.getElementById('typewriter-text');
    const phrases = [
        "AI/ML Engineer",
        "Information Science Graduate",
        "Full Stack Developer",
        "Explainable AI (XAI) Developer"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 100;

    const performTypewriter = () => {
        if (!typewriterElement) return;
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            delay = 40;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            delay = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            delay = 2200; // Hold full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = 400; // Hold empty space
        }

        setTimeout(performTypewriter, delay);
    };
    performTypewriter();

    // ----------------------------------------------------
    // 6. Interactive Skill Explorer dictionary
    // ----------------------------------------------------
    const skillDetails = {
        python: {
            title: "Python Programming",
            desc: "Primary language for data arrays, ML pipeline training, and explainability scripts. Extensively utilized in SoilIQ and EchoEats using NumPy, Pandas, Scikit-Learn, and Flask."
        },
        javascript: {
            title: "JavaScript ES6+",
            desc: "Constructed frontend event managers, canvas animation renderers, spotlight mouse trackers, and acknowledgement layouts to build premium browser portfolios."
        },
        sql: {
            title: "SQL & Relational Databases",
            desc: "Knowledge of relational design, database structures, normalization queries, indexing optimization, and transactional statements. Applied in OracleSQL and MySQL."
        },
        ml: {
            title: "Machine Learning (ML)",
            desc: "Proficient in supervised/unsupervised pipelines, Random Forests, Support Vector Machines, and regression diagnostics. Formulated predictive model algorithms."
        },
        xai: {
            title: "Explainable AI (XAI)",
            desc: "Highly competent in interpreting opaque model arrays using SHAP and LIME frameworks. Visualized feature importance configurations to assure user transparency in SoilIQ."
        },
        nlp: {
            title: "Natural Language Processing",
            desc: "Configured speech-to-text integration pipelines utilizing Web Speech APIs (EchoEats) and designed prompt structures for model interfaces."
        },
        node: {
            title: "Node.js & Express.js",
            desc: "Built scalable REST API web controller layers, managed environment variables, CORS parameters, and established secure database connection pools."
        },
        mongodb: {
            title: "MongoDB & MySQL Operations",
            desc: "Configured document collections in MongoDB and tabular systems in MySQL. Managed query pipelines, indexing logs, and CRUD routines."
        },
        cloud: {
            title: "Cloud & Virtualization",
            desc: "Familiar with basic AWS cloud services, virtual machine environments, hypervisor configurations, and Docker virtualization models."
        },
        git: {
            title: "Git & GitHub DevOps",
            desc: "Coordinated version branch integrations, structural commits, push requests, and coordinated deployment operations across Vercel and DevOps tools."
        },
        testing: {
            title: "QA testing & Postman",
            desc: "Formulated API route verification parameters inside Postman validation sheets and coordinated software QA testing schedules across the developer lifecycle."
        }
    };

    const skillTags = document.querySelectorAll('.skill-tag');
    const expTitle = document.getElementById('exp-title');
    const expText = document.getElementById('exp-text');
    const expBox = document.getElementById('explorer-detail-box');

    if (skillTags.length > 0 && expBox) {
        skillTags.forEach(tag => {
            const exploreSkill = () => {
                skillTags.forEach(t => t.classList.remove('active'));
                tag.classList.add('active');
                
                const key = tag.getAttribute('data-skill');
                const detail = skillDetails[key];
                
                if (detail) {
                    expBox.style.opacity = '0.3';
                    expBox.style.transform = 'scale(0.98)';
                    
                    setTimeout(() => {
                        expTitle.innerHTML = `<i data-lucide="cpu"></i> ${detail.title}`;
                        expText.textContent = detail.desc;
                        if (typeof lucide !== 'undefined') {
                            lucide.createIcons(); // refresh icon markup safely
                        }
                        
                        expBox.style.opacity = '1';
                        expBox.style.transform = 'scale(1)';
                    }, 150);
                }
            };
            tag.addEventListener('click', exploreSkill);
            tag.addEventListener('mouseenter', exploreSkill);
        });
    }

    // ----------------------------------------------------
    // 7. Secure Form Gateway Submission
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const consoleLogs = document.getElementById('console-logs');
    const consoleBadge = document.querySelector('.console-badge');
    const inboxPreviewContainer = document.getElementById('inbox-preview-container');
    const btnCloseInbox = document.querySelector('.btn-close-inbox');

    // Close receipt modal triggers (both by ID and class)
    const closeButtons = document.querySelectorAll('#btn-close-preview, .btn-close-inbox');
    if (closeButtons.length > 0 && inboxPreviewContainer) {
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                inboxPreviewContainer.classList.add('hidden');
            });
        });
    }

    if (contactForm && consoleLogs) {
        contactForm.addEventListener('submit', (e) => {

            // Extract input values
            const name = document.getElementById('sender-name').value;
            const email = document.getElementById('sender-email').value;
            const message = document.getElementById('sender-message').value;

            // Lock console state to ACTIVE
            consoleLogs.innerHTML = '';
            if (consoleBadge) {
                consoleBadge.textContent = 'ACTIVE';
                consoleBadge.style.color = '#3b82f6';
                consoleBadge.style.background = 'rgba(59, 130, 246, 0.1)';
                consoleBadge.style.borderColor = 'rgba(59, 130, 246, 0.25)';
            }

            inboxPreviewContainer.classList.add('hidden');
            const secureId = `mx-${Math.random().toString(36).substr(2, 9)}`;

            const logs = [
                { text: `[SYSTEM] Initializing secure transfer handshake...`, type: 'text-muted' },
                { text: `[RESOLVE] Resolving MX credentials for: ${email}...`, type: 'info' },
                { text: `[CONNECT] Tunnel established on SSL/TLS port 443.`, type: 'info' },
                { text: `[CONNECT] SSL/TLSv1.3 cryptographic handshake validated.`, type: 'success' },
                { text: `[AUTH] Recruiter token authority confirmed.`, type: 'success' },
                { text: `[TRANSMIT] Dispatching query payloads...`, type: 'info' },
                { text: `[TRANSMIT] Payload packet hashes verified (ID: ${secureId}).`, type: 'success' },
                { text: `[GATEWAY] Spawning transaction copy to user mailbox...`, type: 'info' },
                { text: `[SUCCESS] Gateway transaction completed. Connection terminated.`, type: 'success' }
            ];

            let index = 0;
            const printNextLog = () => {
                if (index < logs.length) {
                    const log = logs[index];
                    const div = document.createElement('div');
                    div.className = `log-line ${log.type || ''}`;
                    div.textContent = log.text;
                    consoleLogs.appendChild(div);
                    consoleLogs.scrollTop = consoleLogs.scrollHeight;
                    
                    index++;
                    setTimeout(printNextLog, 220);
                } else {
                    // Update badge to COMPLETED
                    if (consoleBadge) {
                        consoleBadge.textContent = 'COMPLETED';
                        consoleBadge.style.color = '#10b981';
                        consoleBadge.style.background = 'rgba(16, 185, 129, 0.1)';
                        consoleBadge.style.borderColor = 'rgba(16, 185, 129, 0.25)';
                    }
                    
                    const cursor = document.createElement('div');
                    cursor.className = 'log-line blink-cursor';
                    cursor.textContent = '> _';
                    consoleLogs.appendChild(cursor);

                    // Update Receipt card details
                    document.getElementById('inbox-visitor-name').textContent = name;
                    document.getElementById('inbox-visitor-email').textContent = email;
                    document.getElementById('inbox-visitor-email-display').value = email;
                    document.getElementById('inbox-visitor-msg').value = message;

                    // Show receipt card overlay
                    inboxPreviewContainer.classList.remove('hidden');

                    // Reset form fields
                    contactForm.reset();
                }
            };

            // Trigger log sequence
            setTimeout(printNextLog, 150);
        });
    }

});
