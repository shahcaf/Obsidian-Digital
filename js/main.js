document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll) with custom settings
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120,
        easing: 'ease-out-cubic',
        mirror: true
    });
    
    // Initialize VanillaTilt for 3D tilt effects
    const tiltElements = document.querySelectorAll('[data-tilt]');
    if (tiltElements.length > 0) {
        tiltElements.forEach(element => {
            VanillaTilt.init(element, {
                max: 15,
                speed: 400,
                glare: element.getAttribute('data-tilt-glare') === 'true',
                'max-glare': element.getAttribute('data-tilt-max-glare') || 0.2,
                scale: element.getAttribute('data-tilt-scale') || 1.05,
                gyroscope: true
            });
        });
    }

    // Preloader
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1000);
        });
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when clicking on a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Sticky Navigation on Scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to Top Button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Initialize 3D Background Effect
    init3DBackground();
    
    // Initialize 3D elements
    init3DElements();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize floating social icons
    initFloatingIcons();

    // Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
});

// 3D Background Effect with Three.js
function init3DBackground() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Create particles with different sizes and colors
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 3000;
    
    const posArray = new Float32Array(particlesCount * 3);
    const sizeArray = new Float32Array(particlesCount);
    const colorArray = new Float32Array(particlesCount * 3);
    
    // Gold color palette
    const goldPalette = [
        0xD4AF37, // Gold
        0xF4E5C2, // Light gold
        0xB8860B, // Dark goldenrod
        0xFFD700, // Gold
        0xCFB53B  // Old gold
    ];
    
    for (let i = 0; i < particlesCount; i++) {
        // Position
        const i3 = i * 3;
        posArray[i3] = (Math.random() - 0.5) * 20;
        posArray[i3 + 1] = (Math.random() - 0.5) * 20;
        posArray[i3 + 2] = (Math.random() - 0.5) * 20;
        
        // Size
        sizeArray[i] = Math.random() * 0.5 + 0.1;
        
        // Color
        const color = new THREE.Color(goldPalette[Math.floor(Math.random() * goldPalette.length)]);
        colorArray[i3] = color.r;
        colorArray[i3 + 1] = color.g;
        colorArray[i3 + 2] = color.b;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
    
    // Particle material with custom shader for better performance
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });
    
    // Create points
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Camera position
    camera.position.z = 5;
    
    // Mouse movement effect
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    // Smooth mouse movement
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Smoothly interpolate to the target rotation
        targetX = mouseX * 0.5;
        targetY = mouseY * 0.5;
        
        // Apply smooth rotation based on mouse position
        particlesMesh.rotation.y += (targetX - particlesMesh.rotation.y) * 0.02;
        particlesMesh.rotation.x += (targetY - particlesMesh.rotation.x) * 0.02;
        
        // Gentle automatic rotation
        particlesMesh.rotation.z += 0.0005;
        
        // Animate particles
        const positions = particlesGeometry.attributes.position.array;
        const time = Date.now() * 0.001;
        
        for (let i = 0; i < particlesCount; i++) {
            const i3 = i * 3;
            
            // Create a gentle floating animation
            positions[i3] += Math.sin(time * 0.5 + i) * 0.0005;
            positions[i3 + 1] += Math.cos(time * 0.5 + i * 0.5) * 0.0005;
            
            // Reset particles that drift too far
            if (Math.abs(positions[i3]) > 15) {
                positions[i3] = (Math.random() - 0.5) * 20;
            }
            if (Math.abs(positions[i3 + 1]) > 15) {
                positions[i3 + 1] = (Math.random() - 0.5) * 20;
            }
            if (Math.abs(positions[i3 + 2]) > 15) {
                positions[i3 + 2] = (Math.random() - 0.5) * 20;
            }
        }
        
        particlesGeometry.attributes.position.needsUpdate = true;
        
        renderer.render(scene, camera);
    }
    
    // Handle window resize
    function handleResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    window.addEventListener('resize', handleResize);
    
    // Initial render
    handleResize();
    
    // Start animation
    animate();
    
    // Return cleanup function
    return () => {
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
    };
}

// Initialize 3D elements and animations
function init3DElements() {
    // Animate showcase items on scroll
    const showcaseItems = document.querySelectorAll('.showcase-item');
    
    const showcaseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });
    
    showcaseItems.forEach((item, index) => {
        item.style.transition = `transform 0.6s ease-out ${index * 0.1}s, opacity 0.6s ease-out ${index * 0.1}s`;
        item.style.transform = 'translateY(30px)';
        item.style.opacity = '0';
        showcaseObserver.observe(item);
    });
    
    // Add hover effect to 3D cards
    const cards = document.querySelectorAll('.social-3d, .showcase-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleX = (y - centerY) / 20;
            const angleY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`;
            
            // Parallax effect for child elements
            const layers = card.querySelectorAll('[data-depth]');
            layers.forEach(layer => {
                const depth = parseFloat(layer.getAttribute('data-depth') || '0.1');
                const xPos = (x - centerX) * depth;
                const yPos = (y - centerY) * depth;
                layer.style.transform = `translate(${xPos}px, ${yPos}px)`;
            });
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            
            // Reset parallax layers
            const layers = card.querySelectorAll('[data-depth]');
            layers.forEach(layer => {
                layer.style.transform = 'translate(0, 0)';
            });
        });
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    // Animate elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };
    
    // Run once on load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize floating icons with animation
function initFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icon');
    
    // Animate icons with a wave effect
    const animateIcons = () => {
        icons.forEach((icon, index) => {
            const delay = parseFloat(icon.style.getPropertyValue('--delay') || '0');
            
            setTimeout(() => {
                icon.style.animation = 'none';
                void icon.offsetHeight; // Trigger reflow
                icon.style.animation = `float 6s ease-in-out ${delay}s infinite`;
            }, 100);
        });
    };
    
    // Initial animation
    animateIcons();
    
    // Re-animate when window gains focus (in case of tab switching)
    window.addEventListener('focus', animateIcons);
    
    // Add hover effect
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.animation = 'none';
            void icon.offsetHeight; // Trigger reflow
            icon.style.transform = 'translateY(-10px) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.animation = '';
            icon.style.transform = '';
            animateIcons();
        });
    });
}

// Parallax effect for elements
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 20;
        const y = (window.innerHeight / 2 - e.pageY) / 20;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-parallax')) || 0.1;
            element.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
}

// Initialize parallax effect when DOM is loaded
document.addEventListener('DOMContentLoaded', initParallax);

// Add hover 3D effect to elements with hover-3d class
document.addEventListener('DOMContentLoaded', () => {
    const hover3DElements = document.querySelectorAll('.hover-3d');
    
    hover3DElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleX = (y - centerY) / 20;
            const angleY = (centerX - x) / 20;
            
            element.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
});

// Text animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-text');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Initialize with any elements already in view
document.addEventListener('DOMContentLoaded', animateOnScroll);
