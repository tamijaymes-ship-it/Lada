// ADI CHACKER - Main Application Controller
class AdiChacker {
    constructor() {
        this.soundEnabled = true;
        this.currentTheme = 'dark';
        this.animationsEnabled = true;
        this.results = [];
        this.activeChecks = 0;
        this.stats = {
            hits: 0,
            checking: 0,
            failed: 0,
            total: 0,
            startTime: Date.now()
        };
        this.clickSounds = [];
        this.isAIOpen = true;
        this.autoScroll = true;
        
        this.init();
    }

    init() {
        console.log('🚀 ADI CHACKER v2.5 Initializing...');
        
        // Initialize components
        this.initParticles();
        this.initMatrixRain();
        this.initAOS();
        this.loadClickSounds();
        this.setupEventListeners();
        this.loadFromStorage();
        this.updateStatsDisplay();
        
        // Play startup animation
        setTimeout(() => this.playStartupSequence(), 500);
        
        // Initialize AI
        this.initAI();
        
        console.log('✅ ADI CHACKER Ready!');
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 80, density: { enable: true, value_area: 800 } },
                    color: { value: ["#ff0055", "#00ccff", "#9d00ff"] },
                    shape: { type: "circle" },
                    opacity: { value: 0.5, random: true },
                    size: { value: 3, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#ff0055",
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: "canvas",
                    events: {
                        onhover: { enable: true, mode: "repulse" },
                        onclick: { enable: true, mode: "push" }
                    }
                },
                retina_detect: true
            });
        }
    }

    initMatrixRain() {
        const canvas = document.getElementById('matrixRain');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = "01";
        const charSize = 14;
        const columns = canvas.width / charSize;
        const drops = [];
        
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100;
        }
        
        function draw() {
            ctx.fillStyle = 'rgba(10, 10, 20, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff88';
            ctx.font = `${charSize}px monospace`;
            
            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillStyle = i % 3 === 0 ? '#ff0055' : i % 3 === 1 ? '#00ccff' : '#00ff88';
                ctx.fillText(text, i * charSize, drops[i] * charSize);
                
                if (drops[i] * charSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        
        setInterval(draw, 50);
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
    }

    loadClickSounds() {
        this.clickSounds = [
            document.getElementById('clickSound1'),
            document.getElementById('clickSound2'),
            document.getElementById('clickSound3'),
            document.getElementById('clickSound4'),
            document.getElementById('clickSound5')
        ];
    }

    setupEventListeners() {
        // Sound toggle
        document.getElementById('soundToggle').addEventListener('click', () => {
            this.toggleSound();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Animation toggle
        document.getElementById('animationToggle').addEventListener('click', () => {
            this.toggleAnimations();
        });

        // Settings toggle
        document.getElementById('settingsToggle').addEventListener('click', () => {
            this.openSettings();
        });

        // Control panel buttons
        document.getElementById('startAll').addEventListener('click', () => {
            this.startAllCheckers();
        });

        document.getElementById('stopAll').addEventListener('click', () => {
            this.stopAllCheckers();
        });

        document.getElementById('clearAll').addEventListener('click', () => {
            this.clearAllResults();
        });

        // Auto scroll toggle
        document.getElementById('autoScrollToggle').addEventListener('click', () => {
            this.toggleAutoScroll();
        });

        // Sliders
        document.getElementById('threadSlider').addEventListener('input', (e) => {
            document.getElementById('threadValue').textContent = e.target.value;
            this.playRandomClickSound();
        });

        document.getElementById('timeoutSlider').addEventListener('input', (e) => {
            document.getElementById('timeoutValue').textContent = e.target.value;
            this.playRandomClickSound();
        });

        // Global toggles
        document.getElementById('proxyToggle').addEventListener('change', () => {
            this.playRandomClickSound();
        });

        document.getElementById('telegramToggle').addEventListener('change', () => {
            this.playRandomClickSound();
        });

        document.getElementById('autoSaveToggle').addEventListener('change', () => {
            this.playRandomClickSound();
        });

        document.getElementById('soundEffectsToggle').addEventListener('change', () => {
            this.playRandomClickSound();
            this.soundEnabled = document.getElementById('soundEffectsToggle').checked;
        });

        // Add click sounds to all buttons
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                this.playRandomClickSound();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Handle beforeunload
        window.addEventListener('beforeunload', () => {
            this.saveToStorage();
        });
    }

    playRandomClickSound() {
        if (!this.soundEnabled || this.clickSounds.length === 0) return;
        
        const sound = this.clickSounds[Math.floor(Math.random() * this.clickSounds.length)];
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Audio play failed:', e));
    }

    playSound(type) {
        if (!this.soundEnabled) return;
        
        const sound = document.getElementById(`${type}Sound`);
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Audio play failed:', e));
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const icon = document.querySelector('#soundToggle i');
        icon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        
        this.showNotification(
            this.soundEnabled ? 'Sound Enabled 🔊' : 'Sound Disabled 🔇',
            this.soundEnabled ? 'success' : 'warning'
        );
        
        this.playSound('click');
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        const icon = document.querySelector('#themeToggle i');
        icon.className = this.currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        
        this.showNotification(
            `${this.currentTheme.charAt(0).toUpperCase() + this.currentTheme.slice(1)} Mode Activated`,
            'info'
        );
        
        this.saveToStorage();
    }

    toggleAnimations() {
        this.animationsEnabled = !this.animationsEnabled;
        const icon = document.querySelector('#animationToggle i');
        
        if (this.animationsEnabled) {
            icon.className = 'fas fa-magic';
            document.body.classList.remove('no-animations');
            this.showNotification('Animations Enabled ✨', 'success');
        } else {
            icon.className = 'fas fa-ban';
            document.body.classList.add('no-animations');
            this.showNotification('Animations Disabled', 'warning');
        }
        
        this.saveToStorage();
    }

    playStartupSequence() {
        // Logo animation
        const logo = document.querySelector('.logo');
        logo.style.animation = 'none';
        setTimeout(() => {
            logo.style.animation = 'glow-pulse 2s ease';
        }, 100);
        
        // Show welcome notification
        setTimeout(() => {
            this.showNotification('Welcome to ADI CHACKER v2.5!', 'success');
            this.playSound('success');
        }, 1000);
        
        // Update monitor stats
        setTimeout(() => {
            this.updateMonitorStats();
        }, 1500);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(n => n.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-times-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        notification.innerHTML = `
            <i class="${icons[type]}"></i>
            <span>${message}</span>
            <div class="notification-progress"></div>
        `;
        
        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: var(--card-bg);
                    backdrop-filter: blur(20px);
                    padding: 15px 20px;
                    border-radius: 15px;
                    border-left: 4px solid;
                    box-shadow: var(--shadow-glow);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transform: translateX(150%);
                    transition: transform 0.3s ease;
                    z-index: 9999;
                    min-width: 300px;
                    max-width: 400px;
                    border: 1px solid var(--card-border);
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification-success {
                    border-left-color: var(--success);
                }
                
                .notification-error {
                    border-left-color: var(--error);
                }
                
                .notification-warning {
                    border-left-color: var(--warning);
                }
                
                .notification-info {
                    border-left-color: var(--info);
                }
                
                .notification i {
                    font-size: 1.2rem;
                }
                
                .notification-success i {
                    color: var(--success);
                }
                
                .notification-error i {
                    color: var(--error);
                }
                
                .notification-warning i {
                    color: var(--warning);
                }
                
                .notification-info i {
                    color: var(--info);
                }
                
                .notification-progress {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    height: 3px;
                    background: currentColor;
                    width: 100%;
                    transform: scaleX(1);
                    transform-origin: left;
                    animation: notification-progress 3s linear;
                }
                
                @keyframes notification-progress {
                    from { transform: scaleX(1); }
                    to { transform: scaleX(0); }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    addResult(checker, account, status, details = '') {
        const result = {
            id: Date.now(),
            checker: checker.toUpperCase(),
            account: account.length > 30 ? account.substring(0, 27) + '...' : account,
            status,
            details,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        this.results.unshift(result);
        
        // Update stats
        if (status === 'success') {
            this.stats.hits++;
            this.playSound('success');
        } else if (status === 'error') {
            this.stats.failed++;
            this.playSound('error');
        }
        
        this.stats.total++;
        this.updateResultsDisplay();
        this.updateStatsDisplay();
        this.saveToStorage();
        
        // Add activity log
        this.addActivity(`Checked ${checker} account: ${status === 'success' ? 'HIT' : 'FAIL'}`, status);
    }

    updateResultsDisplay() {
        const container = document.getElementById('resultsTable');
        const empty = document.querySelector('.empty-results');
        
        if (this.results.length === 0) {
            if (!empty) {
                container.innerHTML = `
                    <div class="empty-results">
                        <i class="fas fa-inbox"></i>
                        <h4>No Results Yet</h4>
                        <p>Run a checker to see live results here</p>
                    </div>
                `;
            }
            return;
        }
        
        // Remove empty message if present
        if (empty) empty.remove();
        
        // Update table
        container.innerHTML = this.results.slice(0, 50).map(result => `
            <div class="result-row ${result.status}">
                <div class="table-col">
                    <span class="status-indicator ${result.status}">
                        <i class="fas fa-${result.status === 'success' ? 'check' : result.status === 'error' ? 'times' : 'exclamation'}"></i>
                    </span>
                </div>
                <div class="table-col">${result.checker}</div>
                <div class="table-col">${result.account}</div>
                <div class="table-col">${result.details || '—'}</div>
                <div class="table-col">${result.timestamp}</div>
            </div>
        `).join('');
        
        // Auto scroll to top
        if (this.autoScroll) {
            container.scrollTop = 0;
        }
    }

    updateStatsDisplay() {
        document.getElementById('hitsCount').textContent = this.stats.hits;
        document.getElementById('checkingCount').textContent = this.activeChecks;
        document.getElementById('failedCount').textContent = this.stats.failed;
        document.getElementById('totalCount').textContent = this.stats.total;
        
        // Update performance metrics
        const elapsed = (Date.now() - this.stats.startTime) / 1000;
        const speed = elapsed > 0 ? (this.stats.total / elapsed).toFixed(1) : 0;
        const successRate = this.stats.total > 0 ? ((this.stats.hits / this.stats.total) * 100).toFixed(1) : 0;
        
        document.querySelectorAll('.metric-value')[0].textContent = speed;
        document.querySelectorAll('.metric-value')[1].textContent = successRate + '%';
        document.querySelectorAll('.metric-value')[2].textContent = (elapsed / Math.max(this.stats.total, 1)).toFixed(1) + 's';
    }

    updateMonitorStats() {
        const monitorValues = document.querySelectorAll('.monitor-value');
        if (monitorValues.length >= 3) {
            monitorValues[0].textContent = this.activeChecks;
            monitorValues[1].textContent = this.stats.hits;
            // monitorValues[2] already shows 4 (tools ready)
        }
    }

    addActivity(message, type = 'info') {
        const activityList = document.getElementById('activityList');
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        activityItem.innerHTML = `
            <i class="fas ${icons[type] || 'fa-info-circle'} ${type}"></i>
            <span>${message}</span>
            <span class="activity-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        
        activityList.insertBefore(activityItem, activityList.firstChild);
        
        // Keep only last 10 activities
        while (activityList.children.length > 10) {
            activityList.removeChild(activityList.lastChild);
        }
    }

    startAllCheckers() {
        this.showNotification('Starting all checkers...', 'info');
        this.activeChecks = 4;
        this.updateMonitorStats();
        
        // Simulate starting checkers
        setTimeout(() => {
            this.addActivity('All checkers started successfully', 'success');
            this.showNotification('All checkers started!', 'success');
        }, 1000);
    }

    stopAllCheckers() {
        this.showNotification('Stopping all checkers...', 'warning');
        this.activeChecks = 0;
        this.updateMonitorStats();
        
        setTimeout(() => {
            this.addActivity('All checkers stopped', 'info');
            this.showNotification('All checkers stopped', 'success');
        }, 500);
    }

    clearAllResults() {
        if (this.results.length === 0) return;
        
        if (confirm('Are you sure you want to clear all results?')) {
            this.results = [];
            this.stats = {
                hits: 0,
                checking: 0,
                failed: 0,
                total: 0,
                startTime: Date.now()
            };
            
            this.updateResultsDisplay();
            this.updateStatsDisplay();
            this.showNotification('All results cleared', 'info');
            this.addActivity('Cleared all results', 'info');
        }
    }

    toggleAutoScroll() {
        this.autoScroll = !this.autoScroll;
        const btn = document.getElementById('autoScrollToggle');
        btn.classList.toggle('active', this.autoScroll);
        
        this.showNotification(
            this.autoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled',
            this.autoScroll ? 'success' : 'warning'
        );
    }

    openSettings() {
        this.showModal('settingsModal', 'Settings');
    }

    showModal(modalId, title = '') {
        const overlay = document.getElementById('modalOverlay');
        const modal = document.getElementById(modalId);
        
        if (!modal || !overlay) return;
        
        // Set title if provided
        if (title && modal.querySelector('.modal-title h3')) {
            modal.querySelector('.modal-title h3').textContent = title;
        }
        
        // Show overlay and modal
        overlay.style.display = 'block';
        modal.style.display = 'block';
        
        // Animate in
        setTimeout(() => {
            overlay.style.opacity = '1';
            modal.classList.add('active');
            modal.style.opacity = '1';
        }, 10);
        
        // Close on overlay click
        overlay.onclick = () => this.closeModal();
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });
    }

    closeModal() {
        const overlay = document.getElementById('modalOverlay');
        const modals = document.querySelectorAll('.modal');
        
        overlay.style.opacity = '0';
        modals.forEach(modal => {
            modal.classList.remove('active');
            modal.style.opacity = '0';
        });
        
        setTimeout(() => {
            overlay.style.display = 'none';
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        }, 300);
    }

    saveToStorage() {
        try {
            const data = {
                soundEnabled: this.soundEnabled,
                theme: this.currentTheme,
                animationsEnabled: this.animationsEnabled,
                autoScroll: this.autoScroll,
                results: this.results.slice(0, 100), // Save last 100 results
                stats: this.stats
            };
            localStorage.setItem('adiChacker', JSON.stringify(data));
        } catch (e) {
            console.log('LocalStorage error:', e);
        }
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('adiChacker');
            if (saved) {
                const data = JSON.parse(saved);
                
                this.soundEnabled = data.soundEnabled !== undefined ? data.soundEnabled : true;
                this.currentTheme = data.theme || 'dark';
                this.animationsEnabled = data.animationsEnabled !== undefined ? data.animationsEnabled : true;
                this.autoScroll = data.autoScroll !== undefined ? data.autoScroll : true;
                this.results = data.results || [];
                this.stats = data.stats || this.stats;
                
                // Apply loaded settings
                document.documentElement.setAttribute('data-theme', this.currentTheme);
                
                const soundIcon = document.querySelector('#soundToggle i');
                const themeIcon = document.querySelector('#themeToggle i');
                const animationIcon = document.querySelector('#animationToggle i');
                const autoScrollBtn = document.getElementById('autoScrollToggle');
                
                if (soundIcon) soundIcon.className = this.soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
                if (themeIcon) themeIcon.className = this.currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
                if (animationIcon) animationIcon.className = this.animationsEnabled ? 'fas fa-magic' : 'fas fa-ban';
                if (autoScrollBtn) autoScrollBtn.classList.toggle('active', this.autoScroll);
                
                // Update displays
                this.updateResultsDisplay();
                this.updateStatsDisplay();
                this.updateMonitorStats();
                
                this.addActivity('Loaded saved data from storage', 'info');
            }
        } catch (e) {
            console.log('Load from storage error:', e);
        }
    }

    handleResize() {
        // Update matrix rain canvas
        const canvas = document.getElementById('matrixRain');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        // Update particles if needed
        if (window.pJSDom && window.pJSDom.length > 0) {
            window.pJSDom[0].pJS.fn.vendors.destroypJS();
            this.initParticles();
        }
    }

    initAI() {
        // AI initialization will be in ai-bot.js
        console.log('🤖 AI Assistant initializing...');
    }

    exportResults() {
        if (this.results.length === 0) {
            this.showNotification('No results to export', 'warning');
            return;
        }
        
        let content = `ADI CHACKER - Results Export\n`;
        content += `Generated: ${new Date().toLocaleString()}\n`;
        content += `Total Results: ${this.results.length}\n`;
        content += `Hits: ${this.stats.hits} | Failed: ${this.stats.failed}\n\n`;
        
        this.results.forEach((result, index) => {
            content += `${index + 1}. [${result.checker}] ${result.account} - ${result.status.toUpperCase()} - ${result.details || 'No details'}\n`;
        });
        
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `adi_chacker_results_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification(`Exported ${this.results.length} results`, 'success');
        this.addActivity('Exported results to file', 'success');
    }
}

// Global functions for HTML onclick handlers
function openCheckerModal(checkerType) {
    const modalId = `${checkerType}Modal`;
    const titles = {
        paypal: 'PayPal Checker',
        primevideo: 'PrimeVideo Checker',
        crunchyroll: 'Crunchyroll Checker',
        novelclass: 'Account Generator'
    };
    
    app.showModal(modalId, titles[checkerType] || 'Checker');
}

function uploadComboFile(checkerType) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,.csv,.lst';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            const lines = content.split('\n').filter(l => l.trim()).length;
            
            app.showNotification(`Loaded ${lines} accounts for ${checkerType}`, 'success');
            app.addActivity(`Uploaded ${checkerType} file: ${file.name} (${lines} accounts)`, 'success');
            
            // Simulate processing
            simulateFileProcessing(checkerType, lines);
        };
        reader.readAsText(file);
    };
    
    input.click();
}

function simulateFileProcessing(checkerType, count) {
    app.activeChecks = Math.min(count, 10);
    app.updateMonitorStats();
    
    app.showNotification(`Processing ${count} ${checkerType} accounts...`, 'info');
    
    // Simulate processing with random results
    let processed = 0;
    const processNext = () => {
        if (processed >= Math.min(count, 20)) { // Limit demo to 20
            app.activeChecks = 0;
            app.updateMonitorStats();
            app.showNotification(`${checkerType} processing complete!`, 'success');
            return;
        }
        
        const account = `user${processed + 1}@example.com:password${processed + 1}`;
        const status = Math.random() > 0.7 ? 'success' : Math.random() > 0.5 ? 'error' : 'warning';
        const details = status === 'success' ? 'Valid account' :
                      status === 'error' ? 'Invalid credentials' : 'Requires verification';
        
        app.addResult(checkerType, account, status, details);
        
        processed++;
        setTimeout(processNext, Math.random() * 500 + 200);
    };
    
    processNext();
}

function exportResults() {
    app.exportResults();
}

function clearResults() {
    app.clearAllResults();
}

function openSettings(settingsType) {
    app.openSettings();
}

// Initialize application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new AdiChacker();
});

// Make app globally available
window.app = app;