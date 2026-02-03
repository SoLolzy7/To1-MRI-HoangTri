// components-3d.js
// Three.js Individual Components Viewer

class ComponentViewer3D {
    constructor(containerId, componentType) {
        this.container = document.getElementById(containerId);
        this.componentType = componentType;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.model = null;
        this.autoRotate = true;
        this.animationFrameId = null;
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupControls();
        this.setupLights();
        this.loadComponent();
        this.animate();
    }
    
    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a1929);
    }
    
    setupCamera() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        this.camera.position.set(5, 3, 5);
    }
    
    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true
        });
        
        this.renderer.setSize(
            this.container.clientWidth,
            this.container.clientHeight
        );
        
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        this.container.appendChild(this.renderer.domElement);
    }
    
    setupControls() {
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.autoRotate = this.autoRotate;
        this.controls.autoRotateSpeed = 2;
        this.controls.minDistance = 2;
        this.controls.maxDistance = 20;
    }
    
    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);
        
        // Main directional light
        const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
        mainLight.position.set(5, 10, 5);
        mainLight.castShadow = true;
        this.scene.add(mainLight);
        
        // Fill light
        const fillLight = new THREE.DirectionalLight(0x48CAE4, 0.3);
        fillLight.position.set(-5, 3, -5);
        this.scene.add(fillLight);
    }
    
    loadComponent() {
        // Clear previous model
        this.disposeCurrentModel();
        
        // Create component based on type
        this.model = this.createComponentModel(this.componentType);
        
        if (this.model) {
            this.scene.add(this.model);
            
            // Center and scale model
            const box = new THREE.Box3().setFromObject(this.model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            this.model.position.x -= center.x;
            this.model.position.y -= center.y;
            this.model.position.z -= center.z;
            
            // Scale to fit
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim;
            this.model.scale.setScalar(scale);
            
            // Set camera to look at model
            this.controls.target.set(0, 0, 0);
            this.controls.update();
        }
    }
    
    disposeCurrentModel() {
        if (this.model) {
            // Remove from scene
            this.scene.remove(this.model);
            
            // Dispose all geometries and materials
            this.disposeObject(this.model);
            
            // Clear userData
            if (this.model.userData.waves) {
                this.model.userData.waves = null;
            }
            
            this.model = null;
        }
    }
    
    disposeObject(object) {
        if (!object) return;
        
        object.traverse((child) => {
            // Dispose geometry
            if (child.geometry) {
                child.geometry.dispose();
            }
            
            // Dispose material
            if (child.material) {
                if (Array.isArray(child.material)) {
                    child.material.forEach(material => {
                        if (material) {
                            material.dispose();
                            // Dispose textures
                            ['map', 'emissiveMap', 'normalMap', 'specularMap', 'alphaMap', 'envMap'].forEach(textureType => {
                                if (material[textureType]) {
                                    material[textureType].dispose();
                                }
                            });
                        }
                    });
                } else {
                    child.material.dispose();
                    // Dispose textures
                    ['map', 'emissiveMap', 'normalMap', 'specularMap', 'alphaMap', 'envMap'].forEach(textureType => {
                        if (child.material[textureType]) {
                            child.material[textureType].dispose();
                        }
                    });
                }
            }
        });
    }
    
    createComponentModel(type) {
        const group = new THREE.Group();
        
        switch(type) {
            case 'magnet':
                return this.createMagnet();
            case 'gradient':
                return this.createGradientCoil();
            case 'rf':
                return this.createRFCoil();
            case 'gantry':
                return this.createGantry();
            case 'bore':
                return this.createBore();
            default:
                return this.createMagnet();
        }
    }
    
    createMagnet() {
        const group = new THREE.Group();
        
        // Main magnet cylinder
        const geometry = new THREE.CylinderGeometry(1, 1, 2, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x0B3C5D,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0x0B3C5D,
            emissiveIntensity: 0.2
        });
        
        const magnet = new THREE.Mesh(geometry, material);
        magnet.castShadow = true;
        magnet.receiveShadow = true;
        group.add(magnet);
        
        // Coil windings
        const coilGeometry = new THREE.TorusGeometry(1.05, 0.08, 8, 32);
        const coilMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x00B4D8,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0x00B4D8,
            emissiveIntensity: 0.1
        });
        
        for (let i = 0; i < 12; i++) {
            const coil = new THREE.Mesh(coilGeometry, coilMaterial);
            coil.position.y = -1 + i * 0.18;
            coil.rotation.x = Math.PI / 2;
            group.add(coil);
        }
        
        // Field lines
        const fieldMaterial = new THREE.LineBasicMaterial({ 
            color: 0x48CAE4,
            transparent: true,
            opacity: 0.3
        });
        
        for (let i = 0; i < 8; i++) {
            const points = [];
            const radius = 1.2;
            const height = 2.2;
            
            for (let j = 0; j <= 20; j++) {
                const t = j / 20;
                const angle = t * Math.PI * 2 + i * Math.PI / 4;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const y = (t - 0.5) * height;
                
                points.push(new THREE.Vector3(x, y, z));
            }
            
            const fieldGeometry = new THREE.BufferGeometry().setFromPoints(points);
            const fieldLine = new THREE.Line(fieldGeometry, fieldMaterial);
            group.add(fieldLine);
        }
        
        return group;
    }
    
    createGradientCoil() {
        const group = new THREE.Group();
        
        // X-gradient coil (red)
        const xGeometry = new THREE.TorusGeometry(0.8, 0.04, 8, 32);
        const xMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xFF6B6B,
            emissive: 0xFF6B6B,
            emissiveIntensity: 0.3,
            metalness: 0.7,
            roughness: 0.3
        });
        
        const xCoil = new THREE.Mesh(xGeometry, xMaterial);
        xCoil.rotation.z = Math.PI / 2;
        group.add(xCoil);
        
        // Y-gradient coil (green)
        const yGeometry = new THREE.TorusGeometry(0.8, 0.04, 8, 32);
        const yMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4ECDC4,
            emissive: 0x4ECDC4,
            emissiveIntensity: 0.3,
            metalness: 0.7,
            roughness: 0.3
        });
        
        const yCoil = new THREE.Mesh(yGeometry, yMaterial);
        yCoil.rotation.x = Math.PI / 2;
        group.add(yCoil);
        
        // Z-gradient coil (blue - cylinder)
        const zGeometry = new THREE.CylinderGeometry(0.75, 0.75, 1.5, 32, 1, true);
        const zMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x48CAE4,
            emissive: 0x48CAE4,
            emissiveIntensity: 0.2,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide
        });
        
        const zCoil = new THREE.Mesh(zGeometry, zMaterial);
        group.add(zCoil);
        
        return group;
    }
    
    createRFCoil() {
        const group = new THREE.Group();
        
        // Main RF coil (purple)
        const geometry = new THREE.TorusGeometry(0.7, 0.03, 8, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0x9B59B6,
            emissive: 0x9B59B6,
            emissiveIntensity: 0.4,
            transparent: true,
            opacity: 0.8,
            metalness: 0.6,
            roughness: 0.4
        });
        
        const mainCoil = new THREE.Mesh(geometry, material);
        mainCoil.rotation.x = Math.PI / 2;
        group.add(mainCoil);
        
        // Antenna elements
        const elementGeometry = new THREE.BoxGeometry(0.08, 0.02, 0.6);
        const elementMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x9B59B6,
            metalness: 0.5,
            roughness: 0.3
        });
        
        for (let i = 0; i < 8; i++) {
            const element = new THREE.Mesh(elementGeometry, elementMaterial);
            const angle = (i / 8) * Math.PI * 2;
            element.position.x = Math.sin(angle) * 0.65;
            element.position.z = Math.cos(angle) * 0.65;
            element.lookAt(0, 0, 0);
            group.add(element);
        }
        
        // RF waves animation
        const waveGeometry = new THREE.SphereGeometry(0.04, 8, 8);
        const waveMaterial = new THREE.MeshBasicMaterial({
            color: 0x9B59B6,
            transparent: true,
            opacity: 0.5
        });
        
        const waves = [];
        for (let i = 0; i < 16; i++) {
            const wave = new THREE.Mesh(waveGeometry, waveMaterial);
            const angle = (i / 16) * Math.PI * 2;
            wave.position.set(
                Math.sin(angle) * 0.8,
                Math.random() * 0.5 - 0.25,
                Math.cos(angle) * 0.8
            );
            wave.userData = {
                speed: 1 + Math.random(),
                phase: Math.random() * Math.PI * 2,
                radius: 0.8
            };
            group.add(wave);
            waves.push(wave);
        }
        
        group.userData.waves = waves;
        
        return group;
    }
    
    createGantry() {
        const group = new THREE.Group();
        
        // Main frame
        const frameGeometry = new THREE.BoxGeometry(2, 2.5, 2.5);
        const frameMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a6572,
            metalness: 0.3,
            roughness: 0.7
        });
        
        const frame = new THREE.Mesh(frameGeometry, frameMaterial);
        frame.castShadow = true;
        frame.receiveShadow = true;
        group.add(frame);
        
        // Structural beams
        const beamGeometry = new THREE.BoxGeometry(2.4, 0.1, 0.1);
        const beamMaterial = new THREE.MeshStandardMaterial({ color: 0x344955 });
        
        for (let i = 0; i < 8; i++) {
            const beam = new THREE.Mesh(beamGeometry, beamMaterial);
            beam.position.y = -1.1 + i * 0.3;
            beam.position.z = 1.2;
            group.add(beam);
            
            const beam2 = beam.clone();
            beam2.position.z = -1.2;
            group.add(beam2);
        }
        
        // Vertical supports
        const supportGeometry = new THREE.BoxGeometry(0.1, 2.5, 0.1);
        const supportMaterial = new THREE.MeshStandardMaterial({ color: 0x5D6D7E });
        
        for (let i = 0; i < 4; i++) {
            const support = new THREE.Mesh(supportGeometry, supportMaterial);
            const x = i % 2 === 0 ? 0.95 : -0.95;
            const z = i < 2 ? 1.2 : -1.2;
            support.position.set(x, 0, z);
            group.add(support);
        }
        
        return group;
    }
    
    createBore() {
        const group = new THREE.Group();
        
        // Outer bore
        const outerGeometry = new THREE.CylinderGeometry(0.6, 0.6, 2.5, 32);
        const outerMaterial = new THREE.MeshStandardMaterial({
            color: 0x7f8c8d,
            metalness: 0.2,
            roughness: 0.8
        });
        
        const outer = new THREE.Mesh(outerGeometry, outerMaterial);
        outer.castShadow = true;
        outer.receiveShadow = true;
        group.add(outer);
        
        // Inner bore
        const innerGeometry = new THREE.CylinderGeometry(0.55, 0.55, 2.45, 32);
        const innerMaterial = new THREE.MeshStandardMaterial({
            color: 0x95a5a6,
            metalness: 0.1,
            roughness: 0.9,
            transparent: true,
            opacity: 0.8
        });
        
        const inner = new THREE.Mesh(innerGeometry, innerMaterial);
        group.add(inner);
        
        // Patient opening
        const openingGeometry = new THREE.CylinderGeometry(0.5, 0.5, 2.6, 32);
        const openingMaterial = new THREE.MeshStandardMaterial({
            color: 0x344955,
            metalness: 0.3,
            roughness: 0.6,
            side: THREE.BackSide
        });
        
        const opening = new THREE.Mesh(openingGeometry, openingMaterial);
        group.add(opening);
        
        return group;
    }
    
    toggleAutoRotate() {
        this.autoRotate = !this.autoRotate;
        this.controls.autoRotate = this.autoRotate;
    }
    
    resetView() {
        this.controls.reset();
        this.camera.position.set(5, 3, 5);
        this.controls.target.set(0, 0, 0);
    }
    
    zoomIn() {
        this.camera.position.multiplyScalar(0.8);
    }
    
    zoomOut() {
        this.camera.position.multiplyScalar(1.2);
    }
    
    animate() {
        this.animationFrameId = requestAnimationFrame(() => this.animate());
        
        // Update controls
        if (this.controls) {
            this.controls.update();
        }
        
        // Animate RF waves if present
        if (this.model && this.model.userData && this.model.userData.waves) {
            const time = Date.now() * 0.001;
            this.model.userData.waves.forEach((wave, i) => {
                if (wave && wave.userData) {
                    const data = wave.userData;
                    const angle = (i / this.model.userData.waves.length) * Math.PI * 2;
                    wave.position.x = Math.sin(angle + time * data.speed) * data.radius;
                    wave.position.z = Math.cos(angle + time * data.speed) * data.radius;
                    wave.position.y = Math.sin(time * data.speed * 2 + data.phase) * 0.3;
                    if (wave.material) {
                        wave.material.opacity = 0.3 + Math.sin(time * data.speed * 3) * 0.2;
                    }
                }
            });
        }
        
        // Render scene
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }
    
    cleanup() {
        // Stop animation loop
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        
        // Dispose current model
        this.disposeCurrentModel();
        
        // Dispose controls
        if (this.controls) {
            this.controls.dispose();
            this.controls = null;
        }
        
        // Dispose scene
        if (this.scene) {
            this.disposeScene(this.scene);
            this.scene = null;
        }
        
        // Dispose renderer
        if (this.renderer) {
            // Remove canvas from DOM
            if (this.renderer.domElement && this.renderer.domElement.parentNode) {
                this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
            }
            
            this.renderer.dispose();
            this.renderer.forceContextLoss();
            this.renderer = null;
        }
        
        // Clear other references
        this.camera = null;
        this.container = null;
        this.model = null;
    }
    
    disposeScene(scene) {
        if (!scene) return;
        
        scene.traverse((object) => {
            // Dispose geometry
            if (object.geometry) {
                object.geometry.dispose();
            }
            
            // Dispose material
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => {
                        if (material) {
                            material.dispose();
                            // Dispose textures
                            ['map', 'emissiveMap', 'normalMap', 'specularMap', 'alphaMap', 'envMap'].forEach(textureType => {
                                if (material[textureType]) {
                                    material[textureType].dispose();
                                }
                            });
                        }
                    });
                } else {
                    object.material.dispose();
                    // Dispose textures
                    ['map', 'emissiveMap', 'normalMap', 'specularMap', 'alphaMap', 'envMap'].forEach(textureType => {
                        if (object.material[textureType]) {
                            object.material[textureType].dispose();
                        }
                    });
                }
            }
        });
    }
}

// Initialize component viewer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    let componentViewer = null;
    
    // Initialize viewer
    function initComponentViewer(componentType = 'magnet') {
        // Clean up previous viewer
        if (componentViewer) {
            componentViewer.cleanup();
            componentViewer = null;
        }
        
        // Clear container
        const container = document.getElementById('detail3DContainer');
        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }
        
        // Create new viewer
        componentViewer = new ComponentViewer3D('detail3DContainer', componentType);
        
        // Hide loading indicator
        const loading = document.querySelector('.detail-loading');
        if (loading) {
            loading.style.display = 'none';
        }
    }
    
    // Tab click handlers
    const compTabs = document.querySelectorAll('.comp-tab');
    compTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            compTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Get component type
            const componentType = tab.dataset.component;
            
            // Show loading indicator
            const loading = document.querySelector('.detail-loading');
            if (loading) {
                loading.style.display = 'flex';
            }
            
            // Small delay to show loading
            setTimeout(() => {
                // Update 3D viewer
                initComponentViewer(componentType);
                
                // Update info content
                updateComponentInfo(componentType);
            }, 50);
        });
    });
    
    // Control button handlers
    const rotateBtn = document.querySelector('.rotate-btn');
    const resetBtn = document.querySelector('.reset-btn');
    const zoomInBtn = document.querySelector('.zoom-in-btn');
    const zoomOutBtn = document.querySelector('.zoom-out-btn');
    
    if (rotateBtn) {
        rotateBtn.addEventListener('click', () => {
            if (componentViewer) {
                componentViewer.toggleAutoRotate();
                rotateBtn.classList.toggle('active');
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (componentViewer) {
                componentViewer.resetView();
            }
        });
    }
    
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            if (componentViewer) {
                componentViewer.zoomIn();
            }
        });
    }
    
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            if (componentViewer) {
                componentViewer.zoomOut();
            }
        });
    }
    
    // Initialize with magnet component
    setTimeout(() => {
        initComponentViewer('magnet');
    }, 100);
    
    // Function to update component info
    function updateComponentInfo(componentType) {
        // Hide all info sections
        const infoSections = document.querySelectorAll('.component-info .info-content');
        infoSections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Show relevant info section
        const targetSection = document.getElementById(`${componentType}-info`);
        if (targetSection) {
            targetSection.style.display = 'block';
        } else {
            // Fallback to magnet info
            const fallbackSection = document.getElementById('magnet-info');
            if (fallbackSection) {
                fallbackSection.style.display = 'block';
            }
        }
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (componentViewer && componentViewer.renderer) {
            const container = document.getElementById('detail3DContainer');
            if (container) {
                const width = container.clientWidth;
                const height = container.clientHeight;
                
                componentViewer.camera.aspect = width / height;
                componentViewer.camera.updateProjectionMatrix();
                componentViewer.renderer.setSize(width, height);
            }
        }
    });
    
    // Clean up on page unload
    window.addEventListener('beforeunload', () => {
        if (componentViewer) {
            componentViewer.cleanup();
        }
    });
});