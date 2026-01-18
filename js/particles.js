
// Particle Configuration
const particlesConfig = {
    particles: {
        number: {
            value: 100,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: "#ffffff"
        },
        shape: {
            type: "circle"
        },
        opacity: {
            value: 0.3,
            random: true,
            anim: {
                enable: true,
                speed: 0.5,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 2,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: false
        },
        move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "attract" // Attraction effect as requested
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            attract: {
                distance: 200,
                duration: 0.4,
                speed: 1
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true,
    background: {
        color: "transparent",
        image: "",
        position: "50% 50%",
        repeat: "no-repeat",
        size: "cover"
    }
};

// Initialize particles
export const initParticles = async () => {
    // Check if tsParticles is available globally
    if (window.tsParticles) {
        await window.tsParticles.load("tsparticles", particlesConfig);
        console.log("Particles initialized");
    } else {
        console.error("tsParticles library not found");
    }
};

export const updateParticlesTheme = async (theme) => {
    if (!window.tsParticles) return;

    const color = theme === 'light' ? '#000000' : '#ffffff';
    const opacity = theme === 'light' ? 0.6 : 0.3; // Darker/Bolder for light theme
    const size = theme === 'light' ? 3 : 2; // Slightly larger for light theme

    // Update config
    particlesConfig.particles.color.value = color;
    particlesConfig.particles.opacity.value = opacity;
    particlesConfig.particles.size.value = size;

    // Reload particles
    await window.tsParticles.load("tsparticles", particlesConfig);
};
