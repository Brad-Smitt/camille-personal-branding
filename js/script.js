// Configuration du simulateur
const simulatorConfig = {
    sectors: {
        mode: 'Mode & Luxe',
        tech: 'Tech & Innovation',
        food: 'Food & Beverage',
        media: 'Médias & Entertainment',
        finance: 'Finance & Services',
        health: 'Santé & Bien-être'
    },
    objectives: {
        visibility: 'Visibilité & Notoriété',
        engagement: 'Engagement & Communauté',
        loyalty: 'Fidélisation',
        conversion: 'Conversion & Ventes'
    },
    recommendations: {
        'mode-visibility': {
            title: 'Stratégie Storytelling Visuel Premium',
            description: 'Pour le secteur mode & luxe, je recommande une approche storytelling visuel premium avec des campagnes cross-plateforme mettant en avant l\'artisanat et l\'exclusivité. Focus sur Instagram, TikTok et collaborations influenceurs haut de gamme.'
        },
        'mode-engagement': {
            title: 'Communauté Exclusive & Expériences',
            description: 'Création d\'une communauté exclusive avec des expériences immersives : événements privés, contenus behind-the-scenes, et programmes de fidélité premium. Utilisation de l\'UGC et du co-création avec les clients.'
        },
        'mode-loyalty': {
            title: 'Programme VIP & Personnalisation',
            description: 'Développement d\'un programme VIP avec services personnalisés, accès anticipé aux collections, et contenus exclusifs. Stratégie de communication one-to-one et storytelling autour de l\'histoire personnelle du client.'
        },
        'mode-conversion': {
            title: 'Commerce Expérientiel & Urgence',
            description: 'Optimisation du parcours d\'achat avec des expériences immersives (AR, showrooms virtuels) et création d\'urgence via des éditions limitées et des drops exclusifs. Retargeting sophistiqué et storytelling produit.'
        },
        'tech-visibility': {
            title: 'Thought Leadership & Innovation',
            description: 'Positionnement en tant que leader d\'opinion avec du contenu éducatif sur l\'innovation, des webinaires techniques, et des partenariats avec des influenceurs tech. Focus sur LinkedIn et YouTube.'
        },
        'tech-engagement': {
            title: 'Communauté Tech & Co-création',
            description: 'Création d\'une communauté de développeurs et d\'early adopters avec des hackathons, des bêta-tests communautaires, et des contenus techniques approfondis. Plateformes : Discord, GitHub, forums spécialisés.'
        },
        'tech-loyalty': {
            title: 'Écosystème & Intégration',
            description: 'Développement d\'un écosystème intégré avec des APIs, des intégrations tierces, et des programmes partenaires. Communication technique et support communautaire de qualité.'
        },
        'tech-conversion': {
            title: 'Freemium & Démonstrations',
            description: 'Modèle freemium avec démonstrations interactives, essais gratuits, et onboarding personnalisé. Retargeting basé sur l\'usage et le comportement technique.'
        },
        'food-visibility': {
            title: 'Storytelling Culinaire & Authenticité',
            description: 'Mise en avant de l\'histoire, des producteurs et des recettes avec du contenu visuel appétissant. Focus sur Instagram, TikTok et YouTube avec des influenceurs food.'
        },
        'food-engagement': {
            title: 'Communauté Gourmande & Recettes',
            description: 'Création d\'une communauté autour du partage de recettes, des défis culinaires, et des événements dégustation. UGC massif et co-création de contenus avec les clients.'
        },
        'food-loyalty': {
            title: 'Programme Fidélité & Exclusivités',
            description: 'Programme de fidélité avec accès à des produits exclusifs, recettes secrètes, et événements privés. Communication personnalisée et storytelling autour des traditions culinaires.'
        },
        'food-conversion': {
            title: 'Commerce Local & Urgence Saisonnière',
            description: 'Optimisation pour le commerce local avec des promotions saisonnières, des produits limités, et des partenariats avec des restaurants. Retargeting géolocalisé et storytelling saisonnier.'
        },
        'media-visibility': {
            title: 'Contenu Viral & Tendances',
            description: 'Création de contenus viraux qui surfent sur les tendances, avec des formats innovants et des collaborations cross-médias. Focus sur TikTok, Instagram Reels et YouTube Shorts.'
        },
        'media-engagement': {
            title: 'Communauté Créative & Interactivité',
            description: 'Engagement communautaire avec des défis créatifs, des concours, et des contenus interactifs. Utilisation maximale de l\'UGC et des formats participatifs.'
        },
        'media-loyalty': {
            title: 'Contenu Exclusif & Accès Privilégié',
            description: 'Programme premium avec accès anticipé aux contenus, versions étendues, et contenus exclusifs. Communication directe et personnalisée avec les super-fans.'
        },
        'media-conversion': {
            title: 'Monétisation & Abonnements',
            description: 'Optimisation des conversions avec des modèles d\'abonnement, des contenus premium, et des partenariats publicitaires. Retargeting basé sur l\'engagement et les préférences de contenu.'
        },
        'finance-visibility': {
            title: 'Expertise & Crédibilité',
            description: 'Positionnement d\'expert avec du contenu éducatif sur les finances, des analyses de marché, et des témoignages clients. Focus sur LinkedIn, blogs spécialisés et webinaires.'
        },
        'finance-engagement': {
            title: 'Communauté Financière & Éducation',
            description: 'Création d\'une communauté éducative avec des outils financiers, des calculateurs, et des contenus pédagogiques. Plateformes : forums spécialisés, newsletters, et événements virtuels.'
        },
        'finance-loyalty': {
            title: 'Services Personnalisés & Conseil',
            description: 'Programme de conseil personnalisé avec des services premium, des analyses sur mesure, et un accompagnement individuel. Communication professionnelle et confidentielle.'
        },
        'finance-conversion': {
            title: 'Démonstrations & Essais',
            description: 'Démonstrations de produits financiers avec des essais gratuits, des simulateurs, et des consultations personnalisées. Retargeting basé sur le profil de risque et les besoins.'
        },
        'health-visibility': {
            title: 'Bien-être & Témoignages',
            description: 'Mise en avant des bénéfices santé avec des témoignages authentiques, des contenus éducatifs, et des partenariats avec des professionnels de santé. Focus sur Instagram, YouTube et blogs santé.'
        },
        'health-engagement': {
            title: 'Communauté Bien-être & Défis',
            description: 'Création d\'une communauté bien-être avec des défis santé, des groupes de soutien, et des contenus motivationnels. UGC autour des transformations et des réussites.'
        },
        'health-loyalty': {
            title: 'Programme Santé & Suivi',
            description: 'Programme de suivi personnalisé avec des conseils santé, des rappels, et des contenus adaptés au profil utilisateur. Communication bienveillante et professionnelle.'
        },
        'health-conversion': {
            title: 'Essais & Garanties',
            description: 'Optimisation avec des essais gratuits, des garanties satisfait ou remboursé, et des démonstrations d\'efficacité. Retargeting basé sur les objectifs santé et le comportement d\'achat.'
        }
    }
};

// Variables globales
let currentStep = 1;
let selectedSector = null;
let selectedObjective = null;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSimulator();
    initializeAnimations();
    initializeContactForm();
    initializeMobileMenu();
    initializeSidebarAnimations();
    initializePhotoFrames();
});

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Retirer la classe active de tous les éléments
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Ajouter la classe active à l'élément cliqué
            this.classList.add('active');
            
            // Afficher la section correspondante
            const targetSection = this.getAttribute('data-section');
            const section = document.getElementById(targetSection);
            if (section) {
                section.classList.add('active');
                
                // Animation d'entrée
                animateSection(section);
                
                // Scroll vers la section
                section.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Fermer le menu mobile si ouvert
            closeMobileMenu();
        });
    });
    
    // Navigation par clavier
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    // Navigation par liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Retirer la classe active de tous les éléments
                navItems.forEach(nav => nav.classList.remove('active'));
                sections.forEach(section => section.classList.remove('active'));
                
                // Ajouter la classe active à l'élément correspondant
                const targetId = target.getAttribute('id');
                const correspondingNavItem = document.querySelector(`[data-section="${targetId}"]`);
                if (correspondingNavItem) {
                    correspondingNavItem.classList.add('active');
                }
                
                // Afficher la section
                target.classList.add('active');
                
                // Animation d'entrée
                animateSection(target);
                
                // Scroll vers la section
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Simulateur
function initializeSimulator() {
    const optionBtns = document.querySelectorAll('.option-btn');
    const restartBtn = document.getElementById('restart-simulator');
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const step = this.closest('.step');
            const stepNumber = parseInt(step.getAttribute('data-step'));
            
            if (stepNumber === 1) {
                // Sélection du secteur
                optionBtns.forEach(b => b.classList.remove('selected'));
                this.classList.add('selected');
                selectedSector = this.getAttribute('data-sector');
                
                // Passer à l'étape suivante
                setTimeout(() => {
                    showStep(2);
                }, 500);
                
            } else if (stepNumber === 2) {
                // Sélection de l'objectif
                optionBtns.forEach(b => b.classList.remove('selected'));
                this.classList.add('selected');
                selectedObjective = this.getAttribute('data-objective');
                
                // Générer la recommandation
                generateRecommendation();
                
                // Passer à l'étape suivante
                setTimeout(() => {
                    showStep(3);
                }, 500);
            }
        });
    });
    
    // Bouton recommencer
    if (restartBtn) {
        restartBtn.addEventListener('click', function() {
            restartSimulator();
        });
    }
}

function showStep(stepNumber) {
    const steps = document.querySelectorAll('.step');
    
    steps.forEach(step => {
        step.classList.remove('active');
    });
    
    const targetStep = document.querySelector(`[data-step="${stepNumber}"]`);
    if (targetStep) {
        targetStep.classList.add('active');
        currentStep = stepNumber;
        
        // Animation d'entrée
        animateStep(targetStep);
    }
}

function generateRecommendation() {
    const key = `${selectedSector}-${selectedObjective}`;
    const recommendation = simulatorConfig.recommendations[key];
    const resultContainer = document.getElementById('recommendation-result');
    
    if (recommendation && resultContainer) {
        resultContainer.innerHTML = `
            <h4>${recommendation.title}</h4>
            <p>${recommendation.description}</p>
        `;
    }
}

function restartSimulator() {
    currentStep = 1;
    selectedSector = null;
    selectedObjective = null;
    
    // Réinitialiser les sélections
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => btn.classList.remove('selected'));
    
    // Retourner à l'étape 1
    showStep(1);
}

// Animations
function initializeAnimations() {
    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animateElements = document.querySelectorAll('.timeline-item, .portfolio-item, .service-card, .stat-item');
    animateElements.forEach(el => observer.observe(el));
}

function animateSection(section) {
    const elements = section.querySelectorAll('.section-title, .hero-content, .about-content, .timeline, .portfolio-grid, .services-grid, .simulator, .contact-content');
    
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('animate-fadeInUp');
        }, index * 100);
    });
}

function animateStep(step) {
    const elements = step.querySelectorAll('h3, .options-grid, .recommendation-result');
    
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Formulaire de contact
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            // Validation
            if (validateForm(data)) {
                // Simuler l'envoi (remplacer par une vraie API)
                sendMessage(data);
            }
        });
    }
}

function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Veuillez entrer une adresse email valide');
    }
    
    if (!data.subject || data.subject.trim().length < 5) {
        errors.push('Le sujet doit contenir au moins 5 caractères');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Le message doit contenir au moins 10 caractères');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function sendMessage(data) {
    const submitBtn = document.querySelector('#contact-form button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Afficher l'état de chargement
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simuler l'envoi (remplacer par une vraie API)
    setTimeout(() => {
        // Réinitialiser le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Afficher le message de succès
        showNotification('Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
        
        // Réinitialiser le formulaire
        document.getElementById('contact-form').reset();
    }, 2000);
}

// Menu mobile
function initializeMobileMenu() {
    // Créer le bouton menu mobile
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    menuBtn.style.cssText = `
        position: fixed;
        top: 1rem;
        left: 1rem;
        z-index: 1001;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 0.75rem;
        border-radius: 8px;
        cursor: pointer;
        display: none;
        box-shadow: var(--shadow-medium);
    `;
    
    document.body.appendChild(menuBtn);
    
    // Afficher le bouton sur mobile
    function checkMobile() {
        if (window.innerWidth <= 1024) {
            menuBtn.style.display = 'block';
        } else {
            menuBtn.style.display = 'none';
            closeMobileMenu();
        }
    }
    
    window.addEventListener('resize', checkMobile);
    checkMobile();
    
    // Gestion du clic
    menuBtn.addEventListener('click', function() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
}

function openMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.add('open');
    
    // Ajouter un overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 999;
    `;
    
    overlay.addEventListener('click', closeMobileMenu);
    document.body.appendChild(overlay);
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
    
    const overlay = document.querySelector('.mobile-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        z-index: 1002;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-medium);
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Gestion de la fermeture
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Fermeture automatique
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Utilitaires
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Gestion du scroll pour la navigation
let lastScrollTop = 0;
const sidebar = document.getElementById('sidebar');

window.addEventListener('scroll', debounce(function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Ajouter une classe pour indiquer le scroll
    if (scrollTop > 100) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
}, 10));

// Préchargement des images (si ajoutées plus tard)
function preloadImages() {
    const images = [
        // Ajouter les URLs des images à précharger
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialiser le préchargement
preloadImages();

// Gestion des erreurs JavaScript
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    // Optionnel : envoyer l'erreur à un service de monitoring
});

// Animations de la sidebar
function initializeSidebarAnimations() {
    const sidebar = document.getElementById('sidebar');
    const navItems = document.querySelectorAll('.nav-item');
    
    // Animation d'entrée des éléments de navigation
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
    
    // Effet de parallaxe léger au scroll
    let ticking = false;
    
    function updateSidebar() {
        const scrollTop = window.pageYOffset;
        const sidebar = document.getElementById('sidebar');
        
        if (scrollTop > 100) {
            sidebar.style.transform = 'translateY(-5px)';
        } else {
            sidebar.style.transform = 'translateY(0)';
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateSidebar);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    // Animation des icônes au hover
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const icon = link.querySelector('i');
        
        link.addEventListener('mouseenter', function() {
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.color = 'var(--primary-color)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.color = '';
            }
        });
    });
}

// Gestion des cadres de photos
function initializePhotoFrames() {
    const photoFrames = document.querySelectorAll('.photo-frame');
    
    photoFrames.forEach(frame => {
        const img = frame.querySelector('img');
        const placeholder = frame.querySelector('.image-placeholder');
        
        if (img && placeholder) {
            // Vérifier si l'image existe
            img.onload = function() {
                placeholder.style.display = 'none';
                img.style.display = 'block';
                frame.classList.add('loaded');
            };
            
            img.onerror = function() {
                // L'image n'existe pas, garder le placeholder
                placeholder.style.display = 'flex';
                img.style.display = 'none';
            };
            
            // Déclencher la vérification
            img.src = img.src;
        }
        
        // Animation au hover
        frame.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        frame.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animation des cadres circulaires
    const circularFrames = document.querySelectorAll('.photo-frame-circular');
    circularFrames.forEach(frame => {
        frame.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
        });
        
        frame.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Temps de chargement:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}
