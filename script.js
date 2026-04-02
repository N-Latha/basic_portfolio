document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const fadeElems = document.querySelectorAll('.fade-in');
    
    const revealOnScroll = () => {
        fadeElems.forEach(elem => {
            const elemTop = elem.getBoundingClientRect().top;
            const viewHeight = window.innerHeight;
            
            if (elemTop < viewHeight - 100) {
                elem.classList.add('appear');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // --- Theme Toggle Logic ---
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = themeBtn.querySelector('i');
    
    // Check for saved theme
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            theme = 'dark';
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            theme = 'light';
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });

    // Smooth Scrolling for Navbar Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElem = document.querySelector(targetId);
            if (targetElem) {
                window.scrollTo({
                    top: targetElem.offsetTop - 70, // Adjust for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Chatbot Logic
    const chatbotToggle = document.getElementById('chat-toggle');
    const chatbotWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');

    if (chatbotToggle && chatbotWindow && closeChat) {
        const toggleChat = () => {
            chatbotWindow.classList.toggle('active');
        };

        chatbotToggle.addEventListener('click', toggleChat);
        closeChat.addEventListener('click', toggleChat);
    }

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', `${sender}-message`);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const botReply = (userText) => {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
        typingDiv.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Mock bot responses
        /* 
        To connect to a real backend, replace this setTimeout with:
        fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userText })
        })
        .then(res => res.json())
        .then(data => {
            chatMessages.removeChild(typingDiv);
            addMessage(data.reply, 'bot');
        });
        */
        setTimeout(() => {
            chatMessages.removeChild(typingDiv);
            let reply = "I'm not sure about that. Try asking about Latha's skills, projects, or education!";
            
            const input = userText.toLowerCase();
            if (input.includes('skills')) {
                reply = "Latha is skilled in Java, HTML, and CSS. She also has strong leadership and teamwork skills.";
            } else if (input.includes('project')) {
                reply = "Latha has worked on a Student Registration Form, Sentiment Analysis using ML, and this Portfolio Website!";
            } else if (input.includes('education')) {
                reply = "Latha is currently pursuing B.Tech in CSE (AI & ML) at Srinivasa Ramanujan Institute of Technology, Ananthapur (2023-2027) with a 9.2 GPA.";
            } else if (input.includes('achievements')) {
                reply = "Latha was awarded a full educational sponsorship by the Swadha Foundation for her academic excellence and commitment to personal growth!";
            } else if (input.includes('contact')) {
                reply = "You can contact Latha via LinkedIn or GitHub. Her phone number is +91 9392635275.";
            } else if (input.includes('hi') || input.includes('hello')) {
                reply = "Hello! I'm here to help you learn more about Latha's work and background.";
            }

            addMessage(reply, 'bot');
        }, 1500);
    };

    if (sendBtn && chatInput && chatMessages) {
        const handleSend = () => {
            const text = chatInput.value.trim();
            if (text) {
                addMessage(text, 'user');
                chatInput.value = '';
                botReply(text);
            }
        };

        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
});
