// three-mri.js
// Three.js MRI 3D Model Implementation

class MRIModel3D {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.components = {};
        this.labels = {};
        this.effects = {};
        this.currentViewMode = 'solid';
        this.clock = new THREE.Clock();
        this.mixers = [];
        
        // Component colors
        this.componentColors = {
            gantry: 0x4a6572,
            magnet: 0x0B3C5D,
            gradient: 0xFF6B6B,
            rf: 0x9B59B6,
            bore: 0x7f8c8d,
            patientTable: 0xbdc3c7,
            cooling: 0x48CAE4,
            shielding: 0xF1C40F,
            electronics: 0x27AE60
        };
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupControls();
        this.setupLights();
        this.createMRIModel();
        this.setupEventListeners();
        this.animate();
        
        this.hideLoadingScreen();
        this.updatePerformanceStats();
    }
    
    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a1929);
        this.scene.fog = new THREE.Fog(0x0a1929, 10, 50);
    }
    
    setupCamera() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        this.camera.position.set(8, 5, 8);
        this.camera.lookAt(0, 0, 0);
    }
    
    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
        
        this.renderer.setSize(
            this.container.clientWidth,
            this.container.clientHeight
        );
        
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1;
        
        this.container.appendChild(this.renderer.domElement);
    }
    
    setupControls() {
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.screenSpacePanning = false;
        this.controls.minDistance = 3;
        this.controls.maxDistance = 20;
        this.controls.maxPolarAngle = Math.PI;
        
        this.controls.addEventListener('change', () => {
            this.updateCameraInfo();
        });
    }
    
    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);
        
        // Main directional light
        const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
        mainLight.position.set(10, 20, 10);
        mainLight.castShadow = true;
        mainLight.shadow.camera.left = -10;
        mainLight.shadow.camera.right = 10;
        mainLight.shadow.camera.top = 10;
        mainLight.shadow.camera.bottom = -10;
        mainLight.shadow.mapSize.width = 2048;
        mainLight.shadow.mapSize.height = 2048;
        this.scene.add(mainLight);
        
        // Fill light
        const fillLight = new THREE.DirectionalLight(0x48CAE4, 0.3);
        fillLight.position.set(-10, 5, -10);
        this.scene.add(fillLight);
        
        // Rim light
        const rimLight = new THREE.DirectionalLight(0xffffff, 0.2);
        rimLight.position.set(0, -10, 0);
        this.scene.add(rimLight);
    }
    
    createMRIModel() {
        // Create all components
        this.createGantry();
        this.createMagnet();
        this.createGradientCoils();
        this.createRFCoil();
        this.createBore();
        this.createPatientTable();
        this.createCoolingSystem();
        this.createShielding();
        this.createElectronics();
        this.createMagneticField();
        this.createRFWaves();
        this.createScanBeam();
        this.createLabels();
    }
    
    createGantry() {
        const group = new THREE.Group();
        group.name = 'gantry';
        
        // Main frame
        const geometry = new THREE.BoxGeometry(3, 2.5, 2.5);
        const material = new THREE.MeshStandardMaterial({
            color: this.componentColors.gantry,
            metalness: 0.3,
            roughness: 0.7
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        
        // Details
        const detailGeometry = new THREE.BoxGeometry(2.8, 0.1, 0.1);
        const detailMaterial = new THREE.MeshStandardMaterial({ color: 0x344955 });
        
        for (let i = 0; i < 6; i++) {
            const detail = new THREE.Mesh(detailGeometry, detailMaterial);
            detail.position.y = -1 + i * 0.4;
            detail.position.z = 1.2;
            group.add(detail);
        }
        
        this.scene.add(group);
        this.components.gantry = group;
    }
    
    createMagnet() {
        const group = new THREE.Group();
        group.name = 'magnet';
        group.position.y = 0.3;
        
        // Main magnet cylinder
        const geometry = new THREE.CylinderGeometry(0.8, 0.8, 1.8, 32);
        const material = new THREE.MeshStandardMaterial({
            color: this.componentColors.magnet,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0x0B3C5D,
            emissiveIntensity: 0.1
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        
        // Coil windings
        const coilGeometry = new THREE.TorusGeometry(0.85, 0.05, 8, 32);
        const coilMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x00B4D8,
            metalness: 0.8,
            roughness: 0.2
        });
        
        for (let i = 0; i < 8; i++) {
            const coil = new THREE.Mesh(coilGeometry, coilMaterial);
            coil.position.y = -0.8 + i * 0.25;
            coil.rotation.x = Math.PI / 2;
            group.add(coil);
        }
        
        this.scene.add(group);
        this.components.magnet = group;
    }
    
    createGradientCoils() {
        const group = new THREE.Group();
        group.name = 'gradient';
        group.position.y = 0.3;
        
        // X-gradient coil
        const xGeometry = new THREE.TorusGeometry(0.7, 0.03, 8, 32);
        const xMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xFF6B6B,
            emissive: 0xFF6B6B,
            emissiveIntensity: 0.2
        });
        
        const xCoil = new THREE.Mesh(xGeometry, xMaterial);
        xCoil.rotation.z = Math.PI / 2;
        group.add(xCoil);
        
        // Y-gradient coil
        const yGeometry = new THREE.TorusGeometry(0.7, 0.03, 8, 32);
        const yMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4ECDC4,
            emissive: 0x4ECDC4,
            emissiveIntensity: 0.2
        });
        
        const yCoil = new THREE.Mesh(yGeometry, yMaterial);
        yCoil.rotation.x = Math.PI / 2;
        group.add(yCoil);
        
        // Z-gradient coil
        const zGeometry = new THREE.TorusGeometry(0.7, 0.03, 8, 32);
        const zMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xFFD166,
            emissive: 0xFFD166,
            emissiveIntensity: 0.2
        });
        
        const zCoil = new THREE.Mesh(zGeometry, zMaterial);
        zCoil.position.y = 0.1;
        group.add(zCoil);
        
        this.scene.add(group);
        this.components.gradient = group;
    }
    
    createRFCoil() {
        const group = new THREE.Group();
        group.name = 'rf';
        group.position.y = 0.3;
        
        // Main RF coil
        const geometry = new THREE.TorusGeometry(0.6, 0.02, 8, 32);
        const material = new THREE.MeshStandardMaterial({
            color: this.componentColors.rf,
            emissive: 0x9B59B6,
            emissiveIntensity: 0.3,
            transparent: true,
            opacity: 0.8
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = Math.PI / 2;
        group.add(mesh);
        
        // Antenna elements
        const elementGeometry = new THREE.BoxGeometry(0.1, 0.02, 0.5);
        const elementMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x9B59B6,
            metalness: 0.5,
            roughness: 0.3
        });
        
        for (let i = 0; i < 4; i++) {
            const element = new THREE.Mesh(elementGeometry, elementMaterial);
            element.position.x = Math.sin(i * Math.PI / 2) * 0.4;
            element.position.z = Math.cos(i * Math.PI / 2) * 0.4;
            element.lookAt(0, 0, 0);
            group.add(element);
        }
        
        this.scene.add(group);
        this.components.rf = group;
    }
    
    createBore() {
        const group = new THREE.Group();
        group.name = 'bore';
        
        // Outer bore
        const outerGeometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
        const outerMaterial = new THREE.MeshStandardMaterial({
            color: this.componentColors.bore,
            metalness: 0.2,
            roughness: 0.8
        });
        
        const outer = new THREE.Mesh(outerGeometry, outerMaterial);
        outer.position.y = 0.3;
        outer.castShadow = true;
        outer.receiveShadow = true;
        group.add(outer);
        
        // Inner bore
        const innerGeometry = new THREE.CylinderGeometry(0.45, 0.45, 1.95, 32);
        const innerMaterial = new THREE.MeshStandardMaterial({
            color: 0x95a5a6,
            metalness: 0.1,
            roughness: 0.9
        });
        
        const inner = new THREE.Mesh(innerGeometry, innerMaterial);
        inner.position.y = 0.3;
        group.add(inner);
        
        this.scene.add(group);
        this.components.bore = group;
    }
    
    createPatientTable() {
        const group = new THREE.Group();
        group.name = 'patientTable';
        group.position.y = -0.2;
        group.position.z = -1.2;
        
        // Table surface
        const tableGeometry = new THREE.BoxGeometry(0.6, 0.05, 2);
        const tableMaterial = new THREE.MeshStandardMaterial({
            color: this.componentColors.patientTable,
            metalness: 0.1,
            roughness: 0.9
        });
        
        const table = new THREE.Mesh(tableGeometry, tableMaterial);
        table.castShadow = true;
        table.receiveShadow = true;
        group.add(table);
        
        // Table legs
        const legGeometry = new THREE.BoxGeometry(0.05, 0.3, 0.05);
        const legMaterial = new THREE.MeshStandardMaterial({ color: 0xbdc3c7 });
        
        const positions = [
            [-0.25, -0.175, -0.9],
            [0.25, -0.175, -0.9],
            [-0.25, -0.175, 0.9],
            [0.25, -0.175, 0.9]
        ];
        
        positions.forEach(pos => {
            const leg = new THREE.Mesh(legGeometry, legMaterial);
            leg.position.set(...pos);
            group.add(leg);
        });
        
        this.scene.add(group);
        this.components.patientTable = group;
    }
    
    createCoolingSystem() {
        const group = new THREE.Group();
        group.name = 'cooling';
        group.position.y = 1.2;
        
        // Cooling pipes
        const pipeGeometry = new THREE.CylinderGeometry(0.02, 0.02, 1, 8);
        const pipeMaterial = new THREE.MeshStandardMaterial({
            color: this.componentColors.cooling,
            emissive: 0x48CAE4,
            emissiveIntensity: 0.2
        });
        
        for (let i = 0; i < 3; i++) {
            const pipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
            pipe.position.x = -0.6 + i * 0.6;
            pipe.rotation.z = Math.PI / 2;
            group.add(pipe);
        }
        
        // Cooling unit
        const unitGeometry = new THREE.BoxGeometry(0.8, 0.2, 0.4);
        const unitMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x00B4D8,
            metalness: 0.5,
            roughness: 0.3
        });
        
        const unit = new THREE.Mesh(unitGeometry, unitMaterial);
        unit.position.y = -0.1;
        group.add(unit);
        
        this.scene.add(group);
        this.components.cooling = group;
    }
    
    createShielding() {
        const group = new THREE.Group();
        group.name = 'shielding';
        
        // Magnetic shield
        const geometry = new THREE.BoxGeometry(2.2, 1.8, 2.2);
        const material = new THREE.MeshStandardMaterial({
            color: this.componentColors.shielding,
            metalness: 0.7,
            roughness: 0.3,
            transparent: true,
            opacity: 0.6
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.y = 0.3;
        group.add(mesh);
        
        this.scene.add(group);
        this.components.shielding = group;
    }
    
    createElectronics() {
        const group = new THREE.Group();
        group.name = 'electronics';
        group.position.y = -0.8;
        group.position.x = 1.2;
        
        // Main console
        const consoleGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.4);
        const consoleMaterial = new THREE.MeshStandardMaterial({
            color: this.componentColors.electronics,
            metalness: 0.4,
            roughness: 0.6
        });
        
        const consoleMesh = new THREE.Mesh(consoleGeometry, consoleMaterial);
        group.add(consoleMesh);
        
        // Display
        const displayGeometry = new THREE.BoxGeometry(0.6, 0.3, 0.05);
        const displayMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x1a1a2e,
            emissive: 0x1a1a2e,
            emissiveIntensity: 0.5
        });
        
        const display = new THREE.Mesh(displayGeometry, displayMaterial);
        display.position.z = 0.23;
        display.position.y = 0.1;
        group.add(display);
        
        // Buttons
        const buttonGeometry = new THREE.SphereGeometry(0.03, 8, 8);
        const buttonMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x00B4D8,
            emissive: 0x00B4D8,
            emissiveIntensity: 0.3
        });
        
        for (let i = 0; i < 6; i++) {
            const button = new THREE.Mesh(buttonGeometry, buttonMaterial);
            button.position.x = -0.2 + (i % 3) * 0.2;
            button.position.y = -0.15;
            button.position.z = 0.23 + Math.floor(i / 3) * 0.1;
            group.add(button);
        }
        
        this.scene.add(group);
        this.components.electronics = group;
    }
    
    createMagneticField() {
        const group = new THREE.Group();
        group.name = 'magneticField';
        
        // Field lines
        const material = new THREE.LineBasicMaterial({ 
            color: 0x48CAE4,
            transparent: true,
            opacity: 0.3
        });
        
        for (let i = 0; i < 12; i++) {
            const points = [];
            const radius = 0.8;
            const height = 1.5;
            
            for (let j = 0; j <= 20; j++) {
                const t = j / 20;
                const angle = t * Math.PI * 2 + i * Math.PI / 6;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const y = (t - 0.5) * height;
                
                points.push(new THREE.Vector3(x, y, z));
            }
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(geometry, material);
            group.add(line);
        }
        
        this.scene.add(group);
        this.effects.magneticField = group;
    }
    
    createRFWaves() {
        const group = new THREE.Group();
        group.name = 'rfWaves';
        
        // Animated waves
        const geometry = new THREE.SphereGeometry(0.05, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0x9B59B6,
            transparent: true,
            opacity: 0.5
        });
        
        for (let i = 0; i < 8; i++) {
            const wave = new THREE.Mesh(geometry, material);
            wave.position.set(
                Math.sin(i * Math.PI / 4) * 0.6,
                0,
                Math.cos(i * Math.PI / 4) * 0.6
            );
            wave.userData = {
                originalY: 0,
                speed: 0.5 + Math.random() * 0.5,
                phase: Math.random() * Math.PI * 2
            };
            group.add(wave);
        }
        
        this.scene.add(group);
        this.effects.rfWaves = group;
    }
    
    createScanBeam() {
        const group = new THREE.Group();
        group.name = 'scanBeam';
        
        // Scanning plane
        const planeGeometry = new THREE.PlaneGeometry(1, 2);
        const planeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00B4D8,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.2
        });
        
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = Math.PI / 2;
        group.add(plane);
        
        // Scanning beam
        const beamGeometry = new THREE.BoxGeometry(1, 0.02, 0.1);
        const beamMaterial = new THREE.MeshBasicMaterial({
            color: 0x00B4D8,
            transparent: true,
            opacity: 0.6
        });
        
        const beam = new THREE.Mesh(beamGeometry, beamMaterial);
        beam.userData = {
            speed: 0.5,
            direction: 1
        };
        group.add(beam);
        
        this.scene.add(group);
        this.effects.scanBeam = group;
    }
    
    createLabels() {
        // Create HTML labels for components
        this.labels = {};
        
        const components = [
            { id: 'gantry', name: 'Khung máy', position: [0, 1.5, 1.5] },
            { id: 'magnet', name: 'Nam châm siêu dẫn', position: [0, 0.5, 0] },
            { id: 'gradient', name: 'Cuộn dây gradient', position: [0, 0, 0] },
            { id: 'rf', name: 'Cuộn dây RF', position: [0, -0.5, 0] },
            { id: 'bore', name: 'Ống chụp', position: [0, 0.3, -1] },
            { id: 'patientTable', name: 'Bàn bệnh nhân', position: [0, -0.5, -2] }
        ];
        
        components.forEach(comp => {
            this.createHTMLLabel(comp.id, comp.name, comp.position);
        });
    }
    
    createHTMLLabel(componentId, text, position) {
        const label = document.createElement('div');
        label.className = 'three-label';
        label.textContent = text;
        label.style.position = 'absolute';
        label.style.display = 'none';
        
        document.getElementById('threeContainer').appendChild(label);
        this.labels[componentId] = { element: label, position: position };
    }
    
    updateHTMLLabels() {
        Object.entries(this.labels).forEach(([id, label]) => {
            const vector = new THREE.Vector3(...label.position);
            vector.project(this.camera);
            
            const x = (vector.x * 0.5 + 0.5) * this.container.clientWidth;
            const y = (-vector.y * 0.5 + 0.5) * this.container.clientHeight;
            
            label.element.style.left = `${x}px`;
            label.element.style.top = `${y}px`;
            
            // Only show labels that are in front of the camera
            label.element.style.display = vector.z < 1 ? 'block' : 'none';
        });
    }
    
    hideLoadingScreen() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            setTimeout(() => {
                loadingOverlay.style.opacity = '0';
                setTimeout(() => {
                    loadingOverlay.style.display = 'none';
                }, 500);
            }, 1000);
        }
    }
    
    updatePerformanceStats() {
        const polygonCount = document.getElementById('polygonCount');
        const memoryUsage = document.getElementById('memoryUsage');
        const fpsCounter = document.getElementById('fpsCounter');
        
        if (polygonCount) {
            let count = 0;
            this.scene.traverse((object) => {
                if (object.isMesh) {
                    count += object.geometry.index ? object.geometry.index.count / 3 : object.geometry.attributes.position.count / 3;
                }
            });
            polygonCount.textContent = `${Math.round(count / 1000)}k polygons`;
        }
        
        if (memoryUsage) {
            memoryUsage.textContent = `${Math.round(performance.memory.usedJSHeapSize / 1048576)}MB`;
        }
        
        let frameCount = 0;
        let lastTime = performance.now();
        
        const updateFPS = () => {
            frameCount++;
            const currentTime = performance.now();
            if (currentTime >= lastTime + 1000) {
                if (fpsCounter) {
                    fpsCounter.textContent = `${frameCount} FPS`;
                }
                frameCount = 0;
                lastTime = currentTime;
            }
            requestAnimationFrame(updateFPS);
        };
        updateFPS();
    }
    
    updateCameraInfo() {
        const cameraPos = document.getElementById('cameraPos');
        const cameraRot = document.getElementById('cameraRot');
        const cameraZoom = document.getElementById('cameraZoom');
        
        if (cameraPos) {
            cameraPos.textContent = 
                `X: ${this.camera.position.x.toFixed(1)}, 
                 Y: ${this.camera.position.y.toFixed(1)}, 
                 Z: ${this.camera.position.z.toFixed(1)}`;
        }
        
        if (cameraRot) {
            const rotation = this.camera.rotation;
            cameraRot.textContent = 
                `${(rotation.x * 180 / Math.PI).toFixed(0)}°, 
                 ${(rotation.y * 180 / Math.PI).toFixed(0)}°, 
                 ${(rotation.z * 180 / Math.PI).toFixed(0)}°`;
        }
        
        if (cameraZoom) {
            const distance = this.camera.position.length();
            const zoomPercent = Math.max(30, Math.min(150, (10 / distance) * 100));
            cameraZoom.textContent = `${zoomPercent.toFixed(0)}%`;
        }
    }
    
    setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Fullscreen button
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        }
        
        // Screenshot button
        const screenshotBtn = document.getElementById('screenshotBtn');
        if (screenshotBtn) {
            screenshotBtn.addEventListener('click', () => this.takeScreenshot());
        }
        
        // Reset camera button
        const resetCameraBtn = document.getElementById('resetCameraBtn');
        if (resetCameraBtn) {
            resetCameraBtn.addEventListener('click', () => this.resetCamera());
        }
    }
    
    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.container.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    takeScreenshot() {
        this.renderer.render(this.scene, this.camera);
        const dataURL = this.renderer.domElement.toDataURL('image/png');
        
        const link = document.createElement('a');
        link.href = dataURL;
        link.download = `mri-3d-screenshot-${new Date().toISOString().slice(0, 10)}.png`;
        link.click();
    }
    
    resetCamera() {
        this.controls.reset();
        this.camera.position.set(8, 5, 8);
        this.camera.lookAt(0, 0, 0);
    }
    
    setViewMode(mode) {
        this.currentViewMode = mode;
        
        // Update all materials based on view mode
        this.scene.traverse((object) => {
            if (object.isMesh) {
                const material = object.material;
                
                switch(mode) {
                    case 'wireframe':
                        material.wireframe = true;
                        material.transparent = true;
                        material.opacity = 0.7;
                        break;
                    case 'xray':
                        material.wireframe = false;
                        material.transparent = true;
                        material.opacity = 0.3;
                        material.depthWrite = false;
                        break;
                    case 'cutaway':
                        material.wireframe = false;
                        material.transparent = true;
                        material.opacity = 0.6;
                        material.side = THREE.DoubleSide;
                        break;
                    default: // solid
                        material.wireframe = false;
                        material.transparent = false;
                        material.opacity = 1;
                        material.side = THREE.FrontSide;
                        break;
                }
            }
        });
    }
    
    setComponentVisibility(componentId, visible) {
        if (componentId === 'all') {
            Object.values(this.components).forEach(comp => {
                if (comp) comp.visible = visible;
            });
            Object.values(this.effects).forEach(effect => {
                if (effect) effect.visible = visible;
            });
        } else if (this.components[componentId]) {
            this.components[componentId].visible = visible;
        }
    }
    
    focusOnComponent(componentId) {
        const component = this.components[componentId];
        if (component) {
            const box = new THREE.Box3().setFromObject(component);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            // Calculate camera distance to fit the component
            const maxDim = Math.max(size.x, size.y, size.z);
            const fov = this.camera.fov * (Math.PI / 180);
            let cameraDistance = Math.abs(maxDim / Math.sin(fov / 2));
            
            // Add some margin
            cameraDistance *= 1.5;
            
            // Position camera
            this.camera.position.copy(center);
            this.camera.position.x += cameraDistance;
            this.camera.position.y += cameraDistance * 0.5;
            this.camera.position.z += cameraDistance;
            this.camera.lookAt(center);
            
            // Update controls target
            this.controls.target.copy(center);
        }
    }
    
    setEffectVisibility(effectId, visible) {
        if (this.effects[effectId]) {
            this.effects[effectId].visible = visible;
        }
    }
    
    setLabelsVisibility(visible) {
        Object.values(this.labels).forEach(label => {
            label.element.style.display = visible ? 'block' : 'none';
        });
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        
        // Update animations
        this.mixers.forEach(mixer => mixer.update(delta));
        
        // Animate RF waves
        if (this.effects.rfWaves) {
            this.effects.rfWaves.children.forEach((wave, i) => {
                const time = Date.now() * 0.001;
                const data = wave.userData;
                wave.position.y = Math.sin(time * data.speed + data.phase) * 0.2;
                wave.material.opacity = 0.3 + Math.sin(time * data.speed * 2 + data.phase) * 0.2;
            });
        }
        
        // Animate scan beam
        if (this.effects.scanBeam) {
            const beam = this.effects.scanBeam.children[1];
            if (beam) {
                const data = beam.userData;
                beam.position.y += data.speed * data.direction * delta;
                
                // Reverse direction at bounds
                if (beam.position.y > 1 || beam.position.y < -1) {
                    data.direction *= -1;
                }
            }
        }
        
        // Update controls
        this.controls.update();
        
        // Update HTML labels
        this.updateHTMLLabels();
        
        // Render scene
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize Three.js MRI Model when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if Three.js is available
    if (typeof THREE === 'undefined') {
        console.error('Three.js is not loaded. Please check the CDN link.');
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.innerHTML = `
                <div class="loading-content">
                    <div style="color: #ff6b6b; font-size: 48px; margin-bottom: 20px;">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <div class="loading-text" style="color: #ff6b6b;">
                        Lỗi: Three.js không được tải!
                    </div>
                    <p style="color: #ccc; font-size: 14px; margin-top: 10px;">
                        Vui lòng kiểm tra kết nối internet và tải lại trang.
                    </p>
                </div>
            `;
        }
        return;
    }
    
    // Initialize MRI 3D Model
    let mriModel = null;
    try {
        mriModel = new MRIModel3D('threeContainer');
        console.log('MRI 3D Model initialized successfully');
        
        // Connect UI controls to 3D model
        connectUIControls(mriModel);
    } catch (error) {
        console.error('Failed to initialize MRI 3D Model:', error);
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.innerHTML = `
                <div class="loading-content">
                    <div style="color: #ff6b6b; font-size: 48px; margin-bottom: 20px;">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <div class="loading-text" style="color: #ff6b6b;">
                        Lỗi khởi tạo mô hình 3D!
                    </div>
                    <p style="color: #ccc; font-size: 14px; margin-top: 10px;">
                        ${error.message}
                    </p>
                    <button onclick="window.location.reload()" style="
                        margin-top: 20px;
                        padding: 10px 20px;
                        background: var(--secondary);
                        color: white;
                        border: none;
                        border-radius: var(--radius-md);
                        cursor: pointer;
                    ">
                        <i class="fas fa-redo"></i> Tải lại trang
                    </button>
                </div>
            `;
        }
    }
});

// Connect UI controls to Three.js model
function connectUIControls(mriModel) {
    if (!mriModel) return;
    
    // View mode buttons
    const modeButtons = document.querySelectorAll('.mode-btn');
    modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const mode = button.dataset.mode;
            mriModel.setViewMode(mode);
        });
    });
    
    // Component visibility checkboxes
    const checkboxes = document.querySelectorAll('.component-item input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const componentItem = checkbox.closest('.component-item');
            const componentId = componentItem.dataset.component;
            const visible = checkbox.checked;
            mriModel.setComponentVisibility(componentId, visible);
        });
    });
    
    // Focus buttons
    const focusButtons = document.querySelectorAll('.focus-btn');
    focusButtons.forEach(button => {
        button.addEventListener('click', () => {
            const componentId = button.dataset.component;
            mriModel.focusOnComponent(componentId);
        });
    });
    
    // Control buttons
    const rotateLeftBtn = document.getElementById('rotateLeft');
    const rotateRightBtn = document.getElementById('rotateRight');
    const resetViewBtn = document.getElementById('resetView');
    
    if (rotateLeftBtn) {
        rotateLeftBtn.addEventListener('click', () => {
            mriModel.controls.rotateLeft(Math.PI / 8);
        });
    }
    
    if (rotateRightBtn) {
        rotateRightBtn.addEventListener('click', () => {
            mriModel.controls.rotateRight(Math.PI / 8);
        });
    }
    
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', () => {
            mriModel.resetCamera();
            mriModel.controls.reset();
        });
    }
    
    // Effect checkboxes
    const effects = ['effectField', 'effectRF', 'effectScan', 'effectLabels'];
    effects.forEach(effectId => {
        const checkbox = document.getElementById(effectId);
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                const visible = checkbox.checked;
                switch(effectId) {
                    case 'effectField':
                        mriModel.setEffectVisibility('magneticField', visible);
                        break;
                    case 'effectRF':
                        mriModel.setEffectVisibility('rfWaves', visible);
                        break;
                    case 'effectScan':
                        mriModel.setEffectVisibility('scanBeam', visible);
                        break;
                    case 'effectLabels':
                        mriModel.setLabelsVisibility(visible);
                        break;
                }
            });
        }
    });
    
    // Update loading progress (simulated)
    const progressFill = document.getElementById('loadingProgress');
    const progressText = document.getElementById('progressText');
    
    if (progressFill && progressText) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${Math.round(progress)}%`;
        }, 100);
    }
}