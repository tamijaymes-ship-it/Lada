// AI Assistant "ADI"
class AdiAI {
    constructor() {
        this.messages = [];
        this.isOpen = true;
        this.isListening = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadResponses();
        this.setupVoiceRecognition();
        
        // Greet user
        setTimeout(() => {
            this.addMessage('ai', "Hello! I'm ADI AI, your personal assistant for ADI CHACKER. I can help you with all checker tools, provide tips, and answer your questions about account validation!");
            this.addMessage('ai', "Try asking me about specific checkers, proxy settings, or how to improve your success rates!");
        }, 1000);
    }

    setupEventListeners() {
        // AI controls
        document.getElementById('minimizeAI')?.addEventListener('click', () => this.toggleMinimize());
        document.getElementById('closeAI')?.addEventListener('click', () => this.toggleClose());
        
        // Send message
        document.getElementById('sendAI')?.addEventListener('click', () => this.sendMessage());
        document.getElementById('aiInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Voice control
        document.getElementById('aiVoice')?.addEventListener('click', () => this.toggleVoice());
        
        // Quick actions
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.textContent.toLowerCase();
                this.handleQuickAction(action);
            });
        });
        
        // Suggestions
        document.querySelectorAll('.suggestion').forEach(suggestion => {
            suggestion.addEventListener('click', (e) => {
                const text = e.target.textContent;
                document.getElementById('aiInput').value = text;
                this.sendMessage();
            });
        });
    }

    loadResponses() {
        this.responses = {
            greetings: [
                "Hello! I'm ADI AI, ready to help you with ADI CHACKER.",
                "Hey there! Need assistance with the checkers?",
                "Welcome back! How can I assist you today?",
                "Hi! I'm here to help you get the most out of ADI CHACKER."
            ],
            
            help: {
                paypal: {
                    title: "PayPal Checker Help",
                    content: "The PayPal Checker validates PayPal accounts using advanced algorithms. Features include:\n• Multi-threading (1-20 threads)\n• Proxy support and rotation\n• Real-time result tracking\n• Auto-save hits to file\n• Telegram notifications\n\n**Usage**: Upload a file with emails (one per line) or paste directly in the text area."
                },
                primevideo: {
                    title: "PrimeVideo Checker Help",
                    content: "PrimeVideo Checker validates Amazon Prime Video accounts with these features:\n• Bulk account checking\n• Telegram notifications for hits\n• Tier detection (Premium, Standard)\n• Region detection\n• Auto-export valid accounts\n\n**Tip**: Enable Telegram notifications for instant alerts on hits."
                },
                crunchyroll: {
                    title: "Crunchyroll Checker Help",
                    content: "Crunchyroll Checker detects premium accounts with:\n• Tier detection (Premium, Fan, Mega)\n• Expiration date checking\n• Region identification\n• Profile information extraction\n• Batch processing\n\n**Note**: Works best with Crunchyroll accounts created in the last 2 years."
                },
                novelclass: {
                    title: "Account Generator Help",
                    content: "The Account Generator creates NovelClass accounts automatically:\n• Custom email generation\n• Password customization\n• Multi-threaded creation\n• Auto-save to file\n• Rate limit bypass\n\n**Settings**: Configure thread count, password pattern, and output format."
                },
                general: {
                    title: "General Help",
                    content: "ADI CHACKER includes 4 main tools:\n1. **PayPal Checker** - Validate PayPal accounts\n2. **PrimeVideo Checker** - Check Prime Video accounts\n3. **Crunchyroll Checker** - Detect premium Crunchyroll\n4. **Account Generator** - Create NovelClass accounts\n\nUse the control panel to adjust global settings like proxy usage and thread count."
                }
            },
            
            tips: {
                proxy: "**Proxy Tips**:\n• Use rotating residential proxies for best results\n• Keep proxy timeout at 30 seconds\n• Test proxies before large checks\n• Maintain proxy list in proxy.txt",
                threads: "**Thread Optimization**:\n• Start with 5-10 threads\n• Increase gradually if system handles it\n• Monitor CPU usage\n• Too many threads may trigger rate limits",
                success: "**Success Rate Tips**:\n• Use fresh account lists\n• Enable proxy rotation\n• Set appropriate timeouts\n• Update checker regularly\n• Check during off-peak hours"
            },
            
            errors: {
                connection: "Check your internet connection and try again.",
                proxy: "Proxy connection failed. Try different proxies or check proxy format.",
                rate_limit: "Rate limit detected. Wait 5-10 minutes or change IP/proxy.",
                invalid: "Invalid input format. Make sure accounts are in email:password format.",
                file: "File not found or invalid format. Use .txt files with one account per line."
            },
            
            commands: {
                clear: "Results cleared successfully.",
                stats: "Check the statistics panel for live results.",
                theme: "Toggle between dark and light mode using the theme button.",
                sound: "Enable/disable sound effects with the volume button.",
                export: "Click the export button in results panel to save all hits."
            }
        };
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            this.recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('aiInput').value = transcript;
                this.sendMessage();
            };
            
            this.recognition.onerror = (event) => {
                console.log('Voice recognition error:', event.error);
                this.addMessage('ai', "Sorry, I couldn't understand that. Please type your message.");
            };
        }
    }

    toggleMinimize() {
        const aiAssistant = document.getElementById('aiAssistant');
        const aiBody = document.getElementById('aiBody');
        const icon = document.querySelector('#minimizeAI i');
        
        if (this.isOpen) {
            aiBody.style.display = 'none';
            icon.className = 'fas fa-chevron-up';
            aiAssistant.classList.add('minimized');
        } else {
            aiBody.style.display = 'block';
            icon.className = 'fas fa-chevron-down';
            aiAssistant.classList.remove('minimized');
        }
        
        this.isOpen = !this.isOpen;
    }

    toggleClose() {
        const aiAssistant = document.getElementById('aiAssistant');
        aiAssistant.style.display = 'none';
        
        // Show notification that AI is closed
        if (window.app) {
            window.app.showNotification('AI Assistant closed. Click any help icon to reopen.', 'info');
        }
    }

    toggleVoice() {
        if (!this.recognition) {
            this.addMessage('ai', "Voice recognition is not supported in your browser.");
            return;
        }
        
        const voiceBtn = document.getElementById('aiVoice');
        
        if (this.isListening) {
            this.recognition.stop();
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            voiceBtn.style.background = 'var(--gradient-primary)';
            this.isListening = false;
        } else {
            this.recognition.start();
            voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
            voiceBtn.style.background = 'var(--error)';
            this.isListening = true;
            
            this.addMessage('ai', "Listening... Speak clearly into your microphone.");
        }
    }

    sendMessage() {
        const input = document.getElementById('aiInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addMessage('user', message);
        
        // Clear input
        input.value = '';
        
        // Process message
        setTimeout(() => {
            this.processMessage(message.toLowerCase());
        }, 500);
    }

    processMessage(message) {
        let response = this.generateResponse(message);
        
        // Add typing indicator
        this.showTypingIndicator();
        
        // Simulate typing delay
        setTimeout(() => {
            this.hideTypingIndicator();
            this.addMessage('ai', response);
        }, Math.random() * 1000 + 500);
    }

    generateResponse(message) {
        // Convert message to lowercase for matching
        const msg = message.toLowerCase();
        
        // Greetings
        if (msg.match(/\b(hello|hi|hey|greetings)\b/)) {
            return this.getRandomResponse('greetings');
        }
        
        // Help requests
        if (msg.includes('help')) {
            if (msg.includes('paypal')) return this.responses.help.paypal.content;
            if (msg.includes('prime')) return this.responses.help.primevideo.content;
            if (msg.includes('crunchyroll')) return this.responses.help.crunchyroll.content;
            if (msg.includes('novel') || msg.includes('generator')) return this.responses.help.novelclass.content;
            return this.responses.help.general.content;
        }
        
        // Tips
        if (msg.includes('tip') || msg.includes('advice')) {
            if (msg.includes('proxy')) return this.responses.tips.proxy;
            if (msg.includes('thread')) return this.responses.tips.threads;
            if (msg.includes('success') || msg.includes('rate')) return this.responses.tips.success;
            return "Here are some general tips:\n" + Object.values(this.responses.tips).join('\n\n');
        }
        
        // Errors
        if (msg.includes('error') || msg.includes('problem') || msg.includes('issue')) {
            if (msg.includes('connect')) return this.responses.errors.connection;
            if (msg.includes('proxy')) return this.responses.errors.proxy;
            if (msg.includes('rate') || msg.includes('limit')) return this.responses.errors.rate_limit;
            if (msg.includes('file')) return this.responses.errors.file;
            if (msg.includes('invalid')) return this.responses.errors.invalid;
            return "Describe the error you're encountering for specific help.";
        }
        
        // Commands
        if (msg.includes('clear')) return this.responses.commands.clear;
        if (msg.includes('stat')) return this.responses.commands.stats;
        if (msg.includes('theme') || msg.includes('mode')) return this.responses.commands.theme;
        if (msg.includes('sound') || msg.includes('volume')) return this.responses.commands.sound;
        if (msg.includes('export') || msg.includes('save')) return this.responses.commands.export;
        
        // Checker-specific questions
        if (msg.includes('paypal')) return this.responses.help.paypal.content;
        if (msg.includes('prime video') || msg.includes('primevideo')) return this.responses.help.primevideo.content;
        if (msg.includes('crunchyroll')) return this.responses.help.crunchyroll.content;
        if (msg.includes('novelclass')) return this.responses.help.novelclass.content;
        
        // General questions
        if (msg.match(/\b(what|how|where|when|why)\b/)) {
            if (msg.includes('work') || msg.includes('does')) {
                return "ADI CHACKER works by connecting to service APIs to validate account credentials. Each checker uses specific algorithms for the target service while maintaining security and efficiency.";
            }
            if (msg.includes('best') || msg.includes('optimize')) {
                return "For best results:\n1. Use quality proxies\n2. Start with 5-10 threads\n3. Check during off-peak hours\n4. Keep your account lists fresh\n5. Enable auto-save hits";
            }
        }
        
        // Default response
        const defaults = [
            "I'm not sure I understand. Could you rephrase your question?",
            "I'm here to help with ADI CHACKER specifically. Try asking about checkers, proxies, or settings.",
            "That's an interesting question! Could you ask about something related to ADI CHACKER?",
            "I'm designed to help with account checking tools. What specific aspect would you like to know about?"
        ];
        
        return defaults[Math.floor(Math.random() * defaults.length)];
    }

    getRandomResponse(type) {
        if (Array.isArray(this.responses[type])) {
            return this.responses[type][Math.floor(Math.random() * this.responses[type].length)];
        }
        return "How can I help you with ADI CHACKER today?";
    }

    addMessage(sender, text) {
        const messagesContainer = document.getElementById('aiMessages');
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        if (sender === 'ai') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${text.replace(/\n/g, '<br>')}</p>
                    <span class="message-time">${time}</span>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${text}</p>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Play notification sound
        if (sender === 'ai' && window.app) {
            window.app.playSound('notification');
        }
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('aiMessages');
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message typing';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    handleQuickAction(action) {
        let message = '';
        
        switch(action.toLowerCase()) {
            case 'paypal help':
                message = 'help paypal';
                break;
            case 'proxy check':
                message = 'proxy tips';
                break;
            case 'show stats':
                message = 'stats';
                break;
            case 'tutorial':
                message = 'how does adi chacker work';
                break;
            default:
                message = action;
        }
        
        document.getElementById('aiInput').value = message;
        this.sendMessage();
    }
}

// Global AI functions
function aiQuickAction(action) {
    if (window.ai) {
        window.ai.handleQuickAction(action);
    }
}

function aiSuggestion(text) {
    const input = document.getElementById('aiInput');
    if (input) {
        input.value = text;
        if (window.ai) {
            window.ai.sendMessage();
        }
    }
}

// Initialize AI when DOM is loaded
let ai;
document.addEventListener('DOMContentLoaded', () => {
    ai = new AdiAI();
    window.ai = ai;
    
    // Add AI styles
    const style = document.createElement('style');
    style.textContent = `
        .typing .message-content {
            padding: 8px 15px;
        }
        
        .typing-dots {
            display: flex;
            gap: 4px;
            padding: 5px 0;
        }
        
        .typing-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--primary-red);
            animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
        .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
        .typing-dots span:nth-child(3) { animation-delay: 0s; }
        
        @keyframes typing {
            0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
            40% { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});