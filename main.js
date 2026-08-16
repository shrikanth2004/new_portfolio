const typingText = document.getElementById('typing-text');
const words = ['Full Stack Developer',  'Problem Solver', 'Creative Thinker'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
});

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        const headerOffset = 80;
        const elementPosition = target.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.about-card, .skill-item, .project-card, .contact-item');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});


function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

const modal = document.getElementById('project-modal');
const modalClose = document.querySelector('.modal-close');

const projectData = {
 1: {
    title: 'Rock Paper Scissors AI',
    image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'An interactive Rock-Paper-Scissors game where players compete against an AI with difficulty levels and a final winner after 3 rounds.',
    features: [
        'Player name input and difficulty selection',
        'Smooth animations for hand gestures',
        'Best-of-3 rounds gameplay',
        'Real-time score tracking',
        'Final winner announcement',
        'Play again option',
        'Game history with last 10 results'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express']
},

   2: {
    title: 'Desktop Calculator',
    image: 'https://images.pexels.com/photos/220301/pexels-photo-220301.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'A simple desktop calculator that performs basic arithmetic operations, letting users input two numbers and select an operation to get the result.',
    features: [
        'Addition, subtraction, multiplication, and division',
        'User-friendly input fields',
        'Instant result display',
    ],
    technologies: ['Java','NetBeans']
},

 3: { 
  title: 'Plant Disease Detection System', 
  image: 'https://images.pexels.com/photos/7654910/pexels-photo-7654910.jpeg?auto=compress&cs=tinysrgb&w=800', 
  description: 'An AI-powered plant disease detection system using CNNs to identify crop diseases from leaf images, enabling early diagnosis and sustainable farming.', 
  features: [ 
    'Real-time disease identification from leaf images', 
    'High-accuracy CNN-based detection', 
    'Early detection for timely intervention', 
    'User-friendly web/mobile interface', 
    'Supports multiple crop types', 
    'Reduces pesticide usage with precision farming' 
  ], 
  technologies: ['Python', 'PyTorch', 'Flask', 'OpenCV', 'Pandas', 'NumPy'] 
}
,
 4: {
  title: 'VibeMarket',
  image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
  description: 'A full-stack Python application showcasing modern web development practices with a rich, premium UI.',
  features: [
    'Clean, responsive web interface',
    'SEO, accessibility, and performance optimizations',
    'Harmonious dark theme with glassmorphism effects',
    'Subtle micro-animations for premium user experience'
  ],
  technologies: ['Python', 'HTML', 'CSS', 'JavaScript']
},
 5: {
  title: 'Message Share',
  image: 'https://images.pexels.com/photos/614117/pexels-photo-614117.jpeg?auto=compress&cs=tinysrgb&w=800',
  description: 'A secure message and file transfer web app built with FastAPI. Supports multi-file uploads and auto-expiry.',
  features: [
    'Send short text messages and/or multiple files (up to 100MB total)',
    'Multiple files are automatically bundled into a ZIP',
    'Generates a unique 3-character transfer code',
    'Automatic expiration after 24 hours',
    'Dark / Light mode toggle',
    'Vercel Blob Storage integration'
  ],
  technologies: ['Python', 'FastAPI', 'HTML', 'CSS']
}
};

function openModal(projectId) {
    const project = projectData[projectId];
    
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-image').src = project.image;
    document.getElementById('modal-description').textContent = project.description;
    
    const featuresList = document.getElementById('modal-features-list');
    featuresList.innerHTML = '';
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    const techTags = document.getElementById('modal-tech-tags');
    techTags.innerHTML = '';
    project.technologies.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tech;
        techTags.appendChild(span);
    });
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Removed hardcoded scroll navbar background to allow CSS to control it

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});


document.addEventListener('DOMContentLoaded', () => {
    
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const applySavedTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.classList.replace('bxs-moon', 'bxs-sun');
        }
    };

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            themeToggle.classList.replace('bxs-moon', 'bxs-sun'); 
            localStorage.setItem('theme', 'dark'); 
        } else {
            themeToggle.classList.replace('bxs-sun', 'bxs-moon'); 
            localStorage.setItem('theme', 'light'); 
        }
    });

    applySavedTheme();

});


document.addEventListener('DOMContentLoaded', () => {
    


    const scrollToTopBtn = document.querySelector('.scroll-to-top');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });
    }

});


