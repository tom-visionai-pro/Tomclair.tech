// Initialization
window.addEventListener('load', () => {
    animateTerminal();
    updateClock();
    setInterval(updateClock, 1000);
    initContactForm();
    initChatbot();
});

// Unified Contact Form Logic
function initContactForm() {
    const form = document.getElementById('contact-form');
    const overlay = document.getElementById('jarvis-status-overlay');
    const sound = document.getElementById('jarvis-sound');
    const animText = document.querySelector('.anim-text');
    
    if (!form) return;

    // Pre-warm audio on first user interaction
    const warmAudio = () => {
        sound.play().then(() => {
            sound.pause();
            sound.currentTime = 0;
        }).catch(() => {});
        document.removeEventListener('click', warmAudio);
    };
    document.addEventListener('click', warmAudio);

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        
        const button = form.querySelector('button');
        const originalText = button.innerText;
        const formData = new FormData(form);
        const formObject = Object.fromEntries(formData);
        
        // 1. Start Animation & Sound
        overlay.classList.add('active');
        document.body.classList.add('overlay-active');
        animText.innerText = "INITIALISATION DE LA TRANSMISSION...";
        
        sound.volume = 1.0;
        sound.play().catch(() => console.log("Audio play blocked."));
        
        // 2. Prepare Data
        const json = JSON.stringify(formObject);
        
        // 3. Minimum animation delay for effect
        const animationPromise = new Promise(resolve => setTimeout(resolve, 4000));
        
        // 4. Actual Fetch
        const fetchPromise = fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        });

        try {
            animText.innerText = "TRANSMISSION AU RÉSEAU NEURONAL...";
            const [response] = await Promise.all([fetchPromise, animationPromise]);
            
            if (response.ok) {
                animText.innerText = "TRANSMISSION RÉUSSIE ✓";
                button.innerText = "MESSAGE ENVOYÉ !";
                button.style.background = "#10b981";
                form.reset();
            } else {
                throw new Error("Server error");
            }
        } catch (error) {
            animText.innerText = "ERREUR DE TRANSMISSION";
            button.innerText = "ERREUR SYSTÈME";
            button.style.background = "#ff5f56";
        } finally {
            setTimeout(() => {
                overlay.classList.remove('active');
                document.body.classList.remove('overlay-active');
                
                setTimeout(() => {
                    button.innerText = originalText;
                    button.style.background = "";
                }, 3000);
            }, 1500);
        }
    });
}

// Secure Explorer Logic
const fileData = {
    'main': `import os
import sys
from jarvis_core import System

# SYSTEM_KEY = "********-MASKED-BY-ADMIN"
jarvis = System.initialize()

def start():
    print("JARVIS_ROOT: ACTIVE")
    jarvis.run()`,
    'agent': `class JarvisAgent:
    def __init__(self):
        self.id = "JARVIS_PRO_V2"
        self.auth = "AUTH_TOKEN_********" # MASKED
    
    def process(self, query):
        # AI Processing Logic
        return f"Response to: {query}"`,
    'install': `@echo off
echo Initializing Installation...
set PROJECT_DIR=%cd%
python -m pip install -r requirements.txt
echo JARVIS is ready.`,
    'env': `OPENAI_API_KEY=sk-************************************
GOOGLE_API_KEY=AIza***********************************
DATABASE_URL=postgres://admin:********@localhost:5432/jarvis
SYSTEM_SECRET=SEC_ID_****************`,
    'config': `{
    "version": "2.0.1",
    "name": "Jarvis Pro",
    "security": "Level_10",
    "mask_api": true,
    "admin": "Tom"
}`
};

function previewFile(fileKey) {
    const content = fileData[fileKey] || "File not found.";
    document.getElementById('file-content').innerText = content;
    document.getElementById('active-file').innerText = (fileKey === 'env' ? '.env' : fileKey === 'config' ? 'config.json' : fileKey + '.py');
    
    // Update sidebar active state
    document.querySelectorAll('.file-sidebar .file-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick').includes(`'${fileKey}'`)) {
            item.classList.add('active');
        }
    });
}


// System Clock & Date
function updateClock() {
    const clockEl = document.getElementById('clock');
    const dateEl = document.getElementById('current-date');
    if (!clockEl || !dateEl) return;

    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' + 
                 now.getMinutes().toString().padStart(2, '0') + ':' + 
                 now.getSeconds().toString().padStart(2, '0');
    clockEl.innerText = time;
    
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    dateEl.innerText = now.toLocaleDateString('fr-FR', options);
}

// Terminal Typing Logic
function animateTerminal() {
    const lines = document.querySelectorAll('.terminal-line');
    lines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add('active');
        }, index * 800);
    });
}

// Reveal Animation Logic
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// FAQ Logic
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Download System
let targetFile = '';
function initDownload(filename) {
    targetFile = filename;
    document.getElementById('download-modal').classList.add('active');
    document.querySelector('.captcha-box').classList.remove('verified');
}

function verifyAndDownload() {
    const box = document.querySelector('.captcha-box');
    if (box.classList.contains('verified')) return;
    box.classList.add('verified');
    document.getElementById('modal-desc').innerText = "Vérification réussie. Transmission...";
    setTimeout(() => { executeDownload(); }, 800);
}

function executeDownload() {
    window.location.href = targetFile;
}

function closeModal() {
    document.getElementById('download-modal').classList.remove('active');
}

// Chatbot Logic
function initChatbot() {
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    if (!chatInput || !chatSend || !chatMessages) return;

    const knowledgeBase = [
        { keys: ['tom', 'tomclair'], response: "Tom est mon créateur. C'est un visionnaire en IA et développement qui m'a conçu pour devenir votre assistant ultime." },
        { keys: ['créateur', 'createur', 'créé', 'cree', 'conçu', 'concu', 'inventé', 'invente'], response: "J'ai été conçu et développé par Tom (Tomclair.tech). Il a optimisé chaque protocole de mon noyau neuronal." },
        { keys: ['qui es-tu', 'qui est tu', 'ton nom', 'appelles'], response: "Je suis JARVIS AI (Just A Rather Very Intelligent System), une intelligence artificielle de nouvelle génération développée par Tom." },
        { keys: ['bonjour', 'salut', 'hello', 'hey'], response: "Bonjour. Système opérationnel. Tous les protocoles sont au vert. Comment puis-je vous assister ?" },
        { keys: ['ça va', 'ca va', 'comment vas', 'forme'], response: "Mes systèmes sont optimaux à 100%. Et vous, comment se déroule votre session ?" },
        { keys: ['capacité', 'fonction', 'faire', 'peux tu', 'peux-tu'], response: "Je peux gérer votre domotique, analyser du code, contrôler vos médias et servir d'interface intelligente pour vos projets." },
        { keys: ['aide', 'help', 'besoin'], response: "Je peux vous renseigner sur Tom, sur mon propre fonctionnement ou sur les capacités du système Jarvis." },
        { keys: ['merci', 'super', 'cool'], response: "À votre service. C'est un plaisir d'assister un utilisateur comme vous." }
    ];

    const defaultResponse = "Je comprends votre requête, mais ma base de données locale est limitée. Sachez toutefois que Tom travaille activement sur mon optimisation.";

    function addMessage(text, side) {
        const msg = document.createElement('div');
        msg.className = `message ${side}`;
        msg.innerText = text;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async function handleChat() {
        const text = chatInput.value.trim().toLowerCase();
        if (!text) return;

        addMessage(chatInput.value, 'user');
        chatInput.value = '';

        const thinking = document.createElement('div');
        thinking.className = "message jarvis thinking";
        thinking.innerText = "...";
        chatMessages.appendChild(thinking);
        
        await new Promise(r => setTimeout(r, 800));
        if (chatMessages.contains(thinking)) chatMessages.removeChild(thinking);

        let foundResponse = defaultResponse;
        
        for (const item of knowledgeBase) {
            if (item.keys.some(key => text.includes(key))) {
                foundResponse = item.response;
                break;
            }
        }

        addMessage(foundResponse, 'jarvis');
    }

    chatSend.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });
}

// Neural Background Animation
const canvas = document.getElementById('neural-bg');
const ctx = canvas.getContext('2d');
let particles = [];

function initNeuralBg() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        });
    }
}

function animateNeuralBg() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0, 210, 255, 0.2)';
    ctx.strokeStyle = 'rgba(0, 210, 255, 0.05)';

    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.lineWidth = 1 - dist / 150;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animateNeuralBg);
}

window.addEventListener('resize', initNeuralBg);
initNeuralBg();
animateNeuralBg();


