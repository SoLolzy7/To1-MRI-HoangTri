// app.js
// MRI Educational Platform - Main Application

document.addEventListener('DOMContentLoaded', function() {
    // ===== INITIALIZATION =====
    initMobileMenu();
    initPhysicsSimulation();
    initProcessTimeline();
    init3DControls();
    initFooterButtons();
    
    // ===== MOBILE MENU =====
    function initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileMenuToggle && navMenu) {
            mobileMenuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileMenuToggle.innerHTML = navMenu.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });
            
            // Close menu when clicking on a link
            navMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
    }
    
    // ===== PHYSICS SIMULATION =====
    function initPhysicsSimulation() {
        const startBtn = document.getElementById('startSimulation');
        const resetBtn = document.getElementById('resetSimulation');
        const protonsContainer = document.querySelector('.protons-container');
        const rfPulse = document.querySelector('.rf-pulse');
        const simStatus = document.getElementById('simStatus');
        const magnetization = document.getElementById('magnetization');
        
        if (!startBtn || !protonsContainer) return;
        
        let simulationActive = false;
        let protons = [];
        const protonCount = 12;
        
        // Create protons
        function createProtons() {
            protonsContainer.innerHTML = '';
            protons = [];
            
            for (let i = 0; i < protonCount; i++) {
                const proton = document.createElement('div');
                proton.className = 'proton';
                proton.style.cssText = `
                    position: absolute;
                    width: 12px;
                    height: 12px;
                    background: radial-gradient(circle at 30% 30%, var(--secondary), var(--primary));
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    box-shadow: 0 0 10px rgba(0, 180, 216, 0.5);
                    transition: all 2s cubic-bezier(0.4, 0, 0.2, 1);
                `;
                
                // Position proton in a circle
                const angle = (i / protonCount) * Math.PI * 2;
                const radius = 80;
                proton.style.left = `calc(50% + ${Math.cos(angle) * radius}px)`;
                proton.style.top = `calc(50% + ${Math.sin(angle) * radius}px)`;
                
                protonsContainer.appendChild(proton);
                protons.push({
                    element: proton,
                    angle: angle,
                    aligned: true,
                    rotation: 0
                });
            }
        }
        
        // Start simulation
        function startSimulation() {
            if (simulationActive) return;
            
            simulationActive = true;
            startBtn.disabled = true;
            simStatus.textContent = 'Đang cộng hưởng...';
            
            // Activate RF pulse
            rfPulse.style.opacity = '1';
            rfPulse.style.animation = 'pulseRF 1s infinite';
            
            // Animate protons
            protons.forEach((proton, index) => {
                setTimeout(() => {
                    proton.element.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1.5)';
                    proton.element.style.background = 'radial-gradient(circle at 30% 30%, #FF6B6B, #FF5252)';
                    proton.element.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.8)';
                    proton.aligned = false;
                    
                    // Update magnetization
                    const alignedCount = protons.filter(p => p.aligned).length;
                    const magPercent = Math.round((alignedCount / protonCount) * 100);
                    magnetization.textContent = `${magPercent}%`;
                }, index * 100);
            });
            
            // Start relaxation after 3 seconds
            setTimeout(startRelaxation, 3000);
        }
        
        // Start relaxation process
        function startRelaxation() {
            simStatus.textContent = 'Đang hồi giãn...';
            
            // Deactivate RF pulse
            rfPulse.style.opacity = '0';
            rfPulse.style.animation = 'none';
            
            // Animate protons back to alignment
            protons.forEach((proton, index) => {
                setTimeout(() => {
                    proton.element.style.transform = 'translate(-50%, -50%) rotate(0deg) scale(1)';
                    proton.element.style.background = 'radial-gradient(circle at 30% 30%, var(--secondary), var(--primary))';
                    proton.element.style.boxShadow = '0 0 10px rgba(0, 180, 216, 0.5)';
                    proton.aligned = true;
                    
                    // Update magnetization
                    const alignedCount = protons.filter(p => p.aligned).length;
                    const magPercent = Math.round((alignedCount / protonCount) * 100);
                    magnetization.textContent = `${magPercent}%`;
                }, index * 150);
            });
            
            // Complete simulation after 2 seconds
            setTimeout(() => {
                simulationActive = false;
                startBtn.disabled = false;
                simStatus.textContent = 'Hoàn thành';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    simStatus.textContent = 'Đang chờ';
                    magnetization.textContent = '100%';
                }, 2000);
            }, 2000);
        }
        
        // Reset simulation
        function resetSimulation() {
            simulationActive = false;
            startBtn.disabled = false;
            simStatus.textContent = 'Đang chờ';
            magnetization.textContent = '100%';
            
            rfPulse.style.opacity = '0';
            rfPulse.style.animation = 'none';
            
            createProtons();
        }
        
        // Add CSS animation for RF pulse
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulseRF {
                0%, 100% { 
                    opacity: 0.5;
                    transform: translateX(-100%); 
                }
                50% { 
                    opacity: 1; 
                }
                100% { 
                    transform: translateX(100%); 
                }
            }
        `;
        document.head.appendChild(style);
        
        // Event listeners
        startBtn.addEventListener('click', startSimulation);
        resetBtn.addEventListener('click', resetSimulation);
        
        // Initialize
        createProtons();
    }
    
    // ===== PROCESS TIMELINE =====
    function initProcessTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        let currentIndex = 0;
        
        // Function to activate timeline item
        function activateTimelineItem(index) {
            timelineItems.forEach(item => item.classList.remove('active'));
            if (timelineItems[index]) {
                timelineItems[index].classList.add('active');
            }
        }
        
        // Auto-advance timeline
        function autoAdvanceTimeline() {
            currentIndex = (currentIndex + 1) % timelineItems.length;
            activateTimelineItem(currentIndex);
        }
        
        // Click on timeline items
        timelineItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentIndex = index;
                activateTimelineItem(index);
            });
        });
        
        // Start auto-advance
        setInterval(autoAdvanceTimeline, 5000);
        
        // Initial activation
        activateTimelineItem(0);
    }
    
    // ===== 3D CONTROLS INITIALIZATION =====
    function init3DControls() {
        // This will be connected to the Three.js model in three-mri.js
        console.log('3D Controls initialized - Waiting for Three.js model...');
        
        // Setup view mode buttons
        const modeButtons = document.querySelectorAll('.mode-btn');
        modeButtons.forEach(button => {
            button.addEventListener('click', () => {
                modeButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // This will be handled by Three.js model
                const mode = button.dataset.mode;
                console.log('View mode changed to:', mode);
            });
        });
        
        // Setup component checkboxes
        const checkboxes = document.querySelectorAll('.component-item input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const component = checkbox.closest('.component-item').dataset.component;
                const visible = checkbox.checked;
                console.log(`Component ${component} visibility: ${visible}`);
            });
        });
        
        // Setup focus buttons
        const focusButtons = document.querySelectorAll('.focus-btn');
        focusButtons.forEach(button => {
            button.addEventListener('click', () => {
                const component = button.dataset.component;
                console.log(`Focus on component: ${component}`);
            });
        });
        
        // Setup control buttons
        const controlButtons = ['rotateLeft', 'rotateRight', 'resetView', 'fullscreenBtn', 'screenshotBtn', 'resetCameraBtn'];
        controlButtons.forEach(btnId => {
            const button = document.getElementById(btnId);
            if (button) {
                button.addEventListener('click', () => {
                    console.log(`Button clicked: ${btnId}`);
                });
            }
        });
        
        // Setup effect checkboxes
        const effectCheckboxes = ['effectField', 'effectRF', 'effectScan', 'effectLabels'];
        effectCheckboxes.forEach(effectId => {
            const checkbox = document.getElementById(effectId);
            if (checkbox) {
                checkbox.addEventListener('change', () => {
                    console.log(`Effect ${effectId}: ${checkbox.checked}`);
                });
            }
        });
        
        // Setup detail navigation
        const prevDetail = document.getElementById('prevDetail');
        const nextDetail = document.getElementById('nextDetail');
        
        if (prevDetail) prevDetail.addEventListener('click', () => console.log('Previous detail'));
        if (nextDetail) nextDetail.addEventListener('click', () => console.log('Next detail'));
    }
    
    // ===== FOOTER BUTTONS =====
    function initFooterButtons() {
        const printBtn = document.getElementById('printBtn');
        const downloadBtn = document.getElementById('downloadBtn');
        
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }
        
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                alert('Chức năng tải mô hình sẽ được cập nhật trong phiên bản tiếp theo!');
            });
        }
    }
    
    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== PRESENTATION MODE =====
    const presentationBtn = document.getElementById('presentationMode');
    if (presentationBtn) {
        presentationBtn.addEventListener('click', () => {
            alert('Chế độ trình chiếu đang được phát triển!');
        });
    }
    
    console.log('MRI Educational Platform initialized successfully!');
});