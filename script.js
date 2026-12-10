// =====================================
// 1. DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-mode", isLight);
    if (themeToggle) {
        themeToggle.textContent = isLight ? "☾" : "☀";
    }
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
}

if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-mode");
    if (themeToggle) themeToggle.textContent = "☾";
} else if (themeToggle) {
    themeToggle.textContent = "☀";
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("light-mode")
            ? "dark"
            : "light";
        applyTheme(nextTheme);
    });
}


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


// =====================================
// 3. NAVIGATION CARD HIGHLIGHT
// =====================================

const navLinks = document.querySelectorAll("#mainNav a");

navLinks.forEach(link => {

    const targetId = link.getAttribute("href");
    const targetBlock = targetId ? document.querySelector(targetId) : null;

    if (!targetBlock) return;

    // Hover highlight
    link.addEventListener("mouseenter", () => {
        targetBlock.classList.add("nav-hover");
    });

    link.addEventListener("mouseleave", () => {
        targetBlock.classList.remove("nav-hover");
    });

    // Keyboard highlight
    link.addEventListener("focus", () => {
        targetBlock.classList.add("nav-hover");
    });

    link.addEventListener("blur", () => {
        targetBlock.classList.remove("nav-hover");
    });

    // Click highlight
    link.addEventListener("click", () => {

        document.querySelectorAll(".nav-selected")
            .forEach(card => {
                card.classList.remove("nav-selected");
            });

        targetBlock.classList.add("nav-selected");

        // Close mobile navigation
        if (mainNav && menuToggle) {
            mainNav.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

        // Open education popup
        if (targetId === "#education") {
            openEducation();
        }
    });
});


// =====================================
// 4. EDUCATION POPUP
// =====================================

const educationCard = document.getElementById("education");

let educationModal = document.getElementById("educationModal");

if (educationCard && !educationModal) {

    const timeline = educationCard.querySelector(".timeline");

    educationModal = document.createElement("div");
    educationModal.id = "educationModal";
    educationModal.className = "education-modal";
    educationModal.hidden = true;

    educationModal.innerHTML = `
        <div class="education-popup" role="dialog" aria-modal="true" aria-label="Education Journey">
            <button class="education-close"
                    id="educationClose"
                    type="button"
                    aria-label="Close education">
                ✕
            </button>

            <h2>🎓 Education Journey</h2>

            ${timeline ? timeline.outerHTML : ""}
        </div>
    `;

    document.body.appendChild(educationModal);
}

function restorePageScrollIfNoModals() {
    const educationOpen = educationModal && !educationModal.hidden;
    const anotherProjectOpen = [...document.querySelectorAll(".project-modal")]
        .some(item => !item.hidden);

    if (!educationOpen && !anotherProjectOpen) {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        document.body.style.position = "";
        document.body.style.height = "";
    }
}

function openEducation() {
    if (!educationModal) return;

    educationModal.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeEducation() {
    if (!educationModal) return;

    educationModal.hidden = true;
    restorePageScrollIfNoModals();
}

if (educationModal) {

    educationModal.addEventListener("click", event => {
        if (event.target === educationModal) {
            closeEducation();
        }
    });

    document.addEventListener("click", event => {
        if (event.target && event.target.id === "educationClose") {
            closeEducation();
        }
    });
}


// =====================================
// 5. PROJECT POPUPS
// =====================================

function openProjectPopup(popupId, event) {
    if (event) event.preventDefault();

    document.querySelectorAll(".project-modal").forEach(popup => {
        popup.hidden = true;
    });

    const popup = document.getElementById(popupId);

    if (!popup) return;

    popup.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeProjectPopup(popupId) {
    const popup = document.getElementById(popupId);

    if (popup) {
        popup.hidden = true;
    }

    restorePageScrollIfNoModals();
}

function toggleTechcare(event) {
    openProjectPopup("techcare-modal", event);
}

function togglePhishing(event) {
    openProjectPopup("phishing-modal", event);
}

function toggleXOR(event) {
    openProjectPopup("xor-modal", event);
}

// Close project popup when clicking its backdrop
document.querySelectorAll(".project-modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeProjectPopup(modal.id);
        }
    });
});

// Close active popups or chat with Escape key
document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    closeEducation();

    document.querySelectorAll(".project-modal").forEach(modal => {
        if (!modal.hidden) {
            closeProjectPopup(modal.id);
        }
    });

    if (chatWidget && chatWidget.classList.contains("active")) {
        chatWidget.classList.remove("active");
        if (chatToggle) chatToggle.setAttribute("aria-expanded", "false");
    }
});


// =====================================
// 7. FIND ON PAGE
// =====================================

const findToggle = document.getElementById("findToggle");
const findPanel = document.getElementById("findPanel");
const findClose = document.getElementById("findClose");

const pageSearch = document.getElementById("pageSearch");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");

function removeSearchHighlights() {
    document.querySelectorAll(".search-highlight")
        .forEach(section => {
            section.classList.remove("search-highlight");
        });
}

if (findToggle && findPanel && pageSearch) {
    findToggle.addEventListener("click", () => {
        findPanel.hidden = !findPanel.hidden;

        if (!findPanel.hidden) {
            pageSearch.focus();
        }
    });
}

if (findClose && findPanel && pageSearch && searchStatus && searchResults) {
    findClose.addEventListener("click", () => {
        findPanel.hidden = true;

        pageSearch.value = "";
        searchStatus.textContent = "";
        searchResults.innerHTML = "";

        removeSearchHighlights();
    });
}

if (pageSearch && searchStatus && searchResults) {
    pageSearch.addEventListener("input", () => {

        removeSearchHighlights();

        searchResults.innerHTML = "";

        const query = pageSearch.value.trim().toLowerCase();

        if (!query) {
            searchStatus.textContent = "";
            return;
        }

        const sections = document.querySelectorAll(
            "main section, main .card"
        );

        const matches = [];

        sections.forEach(section => {
            if (section.classList.contains("cards")) return;

            const text = (
                section.textContent + " " +
                (section.dataset.search || "")
            ).toLowerCase();

            if (text.includes(query)) {
                matches.push(section);
            }
        });

        if (matches.length === 0) {
            searchStatus.textContent = "No matching results found.";
            return;
        }

        searchStatus.textContent =
            matches.length + " matching result(s) found.";

        matches.forEach(section => {

            const heading = section.querySelector("h1, h2, h3");

            const resultButton = document.createElement("button");

            resultButton.className = "search-result";
            resultButton.type = "button";
            resultButton.textContent =
                heading ? heading.textContent.trim() : "Matching section";

            resultButton.addEventListener("click", () => {
                removeSearchHighlights();

                if (section.id === "education") {
                    openEducation();
                    return;
                }

                section.classList.add("search-highlight");

                section.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            });

            searchResults.appendChild(resultButton);
        });
    });
}


// =====================================
// 8. ACTIVE NAVIGATION LINK
// =====================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


/* =================================
   INTERACTIVE DEVELOPER TERMINAL
================================= */

const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");
const terminalBox = document.querySelector(".terminal-box");

const terminalCommands = {
    help: `Available commands:
about          - About me
skills         - My technical skills
projects       - List my projects
project <name> - Details for techcare, phishing, or xor
education      - My education journey
certifications - My certifications
hobbies        - My hobbies & interests
contact        - Contact information & links
open <section> - Jump to a section or open a modal
theme          - Toggle dark / light theme
ls             - List portfolio sections
whoami         - Quick profile summary
date           - Show current date and time
resume         - Resume & certificate info
clear          - Clear terminal`,

    about: "Hello! I am Tanushree K, a 3rd Year (CSE - Data Science) B.Tech student at SJBIT and an aspiring Data Science Engineer interested in Data Structures, Machine Learning, and building innovative solutions.",

    whoami: "Tanushree.K | B.Tech CSE (Data Science) @ SJB Institute of Technology | Aspiring Data Science Engineer",

    skills: `Technical Skills:
• C
• C++
• Python (Intermediate)
• HTML
• CSS
• JavaScript (Basic)
• SQL (Intermediate)`,

    projects: `My Projects:
1. Techcare (C, Data Structures)
2. Phishing Detection (Python)
3. XOR Neural Network (Python, Machine Learning)

Tip: Type 'project techcare', 'project phishing', or 'project xor' for details.`,

    education: `Education Journey:
• B.Tech - CSE (Data Science) — SJB Institute of Technology (Currently 3rd Year)
• Higher Secondary Education — KLE's Nijalingappa PU College (2024)
• Schooling — HOLY ANGEL's HIGH SCHOOL (2022)`,

    certifications: `Certifications:
• C++ Certification — Programming in C++ (Certificate/SKCP088 (1).pdf)`,

    hobbies: `Hobbies & Interests:
• Dancing
• Problem-solving
• Learning new things
• Listening to music`,

    contact: `Contact Information:
• Email: tanushreesjbit@gmail.com
• LinkedIn: https://www.linkedin.com/in/tanushree-k-044864338/
• GitHub: https://github.com/TANUSHREE-K-22`,

    ls: "home/  about/  skills/  projects/  certifications/  hobbies/  education/  contact/  terminal/  resume.html",

    resume: "Opening Tanushree's Resume (resume.html)...",

    clear: "clear"
};

const projectTerminalDetails = {
    techcare: `Techcare — Customer Service Management System
• Tech: C, Binary Search Tree, Stack, Linked List, Priority Queue, Deque
• Features: Customer registration, priority-based ticket handling, device exchange management, resolved ticket history, and feedback system.`,

    phishing: `Phishing Detection — Phishing URL Detection System
• Tech: Python, Regular Expressions, URL Parsing
• Features: HTTPS check, IP address check, suspicious keyword & fake brand detection, domain extension analysis, URL length & special character checks, and risk score classification.`,

    xor: `XOR Neural Network — Machine Learning Mini Project
• Tech: Python, NumPy, Pandas, Matplotlib, Scikit-learn
• Architecture: Input (2) -> Hidden (4) -> Output (1)
• Algorithm: Backpropagation with Gradient Descent and Sigmoid Activation.`
};

function appendTerminalLine(text, isCommand = false) {
    if (!terminalOutput) return;

    const line = document.createElement("p");
    if (isCommand) {
        const promptSpan = document.createElement("span");
        promptSpan.textContent = "visitor@portfolio:~$ ";
        line.appendChild(promptSpan);
        line.appendChild(document.createTextNode(text));
    } else {
        line.style.whiteSpace = "pre-line";
        line.textContent = text;
    }

    terminalOutput.appendChild(line);
}

function handleOpenCommand(target) {
    const map = {
        home: "#home",
        about: "#about",
        skills: "#skills",
        projects: "#projects",
        certifications: "#certifications",
        hobbies: "#hobbies",
        contact: "#contact",
        terminal: "#terminal-section"
    };

    if (target === "resume") {
        window.open("resume.html", "_blank", "noopener,noreferrer");
        return "Opened Tanushree's Resume (resume.html).";
    }
    if (target === "education") {
        openEducation();
        return "Opened Education Journey popup.";
    }
    if (target === "techcare") {
        openProjectPopup("techcare-modal");
        return "Opened Techcare project details.";
    }
    if (target === "phishing") {
        openProjectPopup("phishing-modal");
        return "Opened Phishing Detection project details.";
    }
    if (target === "xor") {
        openProjectPopup("xor-modal");
        return "Opened XOR Neural Network project details.";
    }

    const selector = map[target];
    const el = selector ? document.querySelector(selector) : null;
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        return "Navigated to " + target + ".";
    }

    return "Unknown target '" + target + "'. Try: about, skills, projects, certifications, hobbies, education, contact, resume, techcare, phishing, xor.";
}

const commandHistory = [];
let historyIndex = -1;

if (terminalBox && terminalInput) {
    terminalBox.addEventListener("click", () => {
        terminalInput.focus();
    });
}

if (terminalInput && terminalOutput) {
    terminalInput.addEventListener("keydown", function (event) {

        if (event.key === "ArrowUp") {
            if (commandHistory.length === 0) return;
            event.preventDefault();
            if (historyIndex === -1) {
                historyIndex = commandHistory.length - 1;
            } else if (historyIndex > 0) {
                historyIndex--;
            }
            terminalInput.value = commandHistory[historyIndex];
            return;
        }

        if (event.key === "ArrowDown") {
            if (commandHistory.length === 0 || historyIndex === -1) return;
            event.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = -1;
                terminalInput.value = "";
            }
            return;
        }

        if (event.key === "Tab") {
            event.preventDefault();
            const partial = terminalInput.value.trim().toLowerCase();
            if (!partial) return;
            const allCmds = [...Object.keys(terminalCommands), "project", "open"];
            const match = allCmds.find(cmd => cmd.startsWith(partial));
            if (match) {
                terminalInput.value = match;
            }
            return;
        }

        if (event.key === "Enter") {

            const rawInput = terminalInput.value.trim();
            const command = rawInput.toLowerCase();

            if (!command) return;

            commandHistory.push(rawInput);
            historyIndex = -1;

            appendTerminalLine(rawInput, true);

            if (command === "clear") {
                terminalOutput.innerHTML = "";
            } else if (command === "date") {
                appendTerminalLine(new Date().toString());
            } else if (command === "theme") {
                const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
                applyTheme(nextTheme);
                appendTerminalLine("Switched theme to " + nextTheme + " mode.");
            } else if (command === "theme light" || command === "theme dark") {
                const mode = command.split(" ")[1];
                applyTheme(mode);
                appendTerminalLine("Switched theme to " + mode + " mode.");
            } else if (command === "resume") {
                window.open("resume.html", "_blank", "noopener,noreferrer");
                appendTerminalLine("Opened Tanushree's Resume (resume.html). Use 'Download / Print PDF' on the page to save as PDF.");
            } else if (command.startsWith("project ")) {
                const key = command.replace("project ", "").trim();
                if (projectTerminalDetails[key]) {
                    appendTerminalLine(projectTerminalDetails[key]);
                } else {
                    appendTerminalLine("Project not found. Try: 'project techcare', 'project phishing', or 'project xor'.");
                }
            } else if (command.startsWith("open ")) {
                const target = command.replace("open ", "").trim();
                appendTerminalLine(handleOpenCommand(target));
            } else if (terminalCommands[command]) {
                appendTerminalLine(terminalCommands[command]);
            } else {
                appendTerminalLine(
                    "Command not found: '" + rawInput + "'. Type 'help' to see available commands."
                );
            }

            terminalInput.value = "";
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
    });
}


/* =================================
   ASK MY PORTFOLIO CHAT ASSISTANT
================================= */

const chatToggle = document.getElementById("chat-toggle");
const chatWidget = document.getElementById("chat-widget");
const chatClose = document.getElementById("chat-close");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatVoice = document.getElementById("chat-voice");
const chatCopyEmailBtn = document.getElementById("chat-copy-email");
const chatMessages = document.getElementById("chat-messages");
const PORTFOLIO_EMAIL = "tanushreesjbit@gmail.com";

if (chatToggle && chatWidget) {
    chatToggle.addEventListener("click", () => {
        chatWidget.classList.toggle("active");
        const isOpen = chatWidget.classList.contains("active");
        chatToggle.setAttribute("aria-expanded", String(isOpen));

        if (isOpen && chatInput) {
            chatInput.focus();
        }
    });
}

if (chatClose && chatWidget) {
    chatClose.addEventListener("click", () => {
        chatWidget.classList.remove("active");
        if (chatToggle) chatToggle.setAttribute("aria-expanded", "false");
    });
}


function showToast(message) {
    const toast = document.getElementById("portfolio-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.add("show");

    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            if (!toast.classList.contains("show")) {
                toast.hidden = true;
            }
        }, 250);
    }, 2400);
}

// Copy email helper with fallback for local file:// pages

function copyPortfolioEmail(buttonEl) {
    const finish = () => {
        showToast("📋 Copied " + PORTFOLIO_EMAIL);
        if (buttonEl) {
            const original = buttonEl.textContent;
            buttonEl.textContent = "✓ Copied!";
            setTimeout(() => {
                buttonEl.textContent = original;
            }, 1800);
        }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PORTFOLIO_EMAIL).then(finish).catch(() => {
            fallbackCopyText(PORTFOLIO_EMAIL);
            finish();
        });
    } else {
        fallbackCopyText(PORTFOLIO_EMAIL);
        finish();
    }
}

function fallbackCopyText(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
        document.execCommand("copy");
    } catch (_) {
        // Ignore clipboard errors in restricted contexts
    }
    document.body.removeChild(temp);
}


// Display messages

function addMessage(message, type, options = {}) {
    if (!chatMessages) return;

    const messageDiv = document.createElement("div");

    messageDiv.className =
        type === "user" ? "user-message" : "bot-message";

    messageDiv.textContent = message;

    if (type === "bot" && options.includeCopyEmail) {
        const br = document.createElement("br");
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "chat-action-btn";
        copyBtn.textContent = "📋 Copy " + PORTFOLIO_EMAIL;
        copyBtn.addEventListener("click", () => copyPortfolioEmail(copyBtn));
        messageDiv.appendChild(br);
        messageDiv.appendChild(copyBtn);
    }

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Portfolio knowledge base (ordered and weighted for accurate intent matching)

const portfolioAnswers = [
    {
        id: "summary",
        keywords: ["summarize", "summary", "overview", "profile", "everything"],
        weight: 3,
        answer: "Tanushree K is a 3rd Year B.Tech CSE (Data Science) student at SJB Institute of Technology and an aspiring Data Science Engineer.\n\n• Skills: C, C++, Python (Intermediate), HTML, CSS, JavaScript (Basic), SQL (Intermediate)\n• Projects: Techcare (C & Data Structures), Phishing Detection (Python), XOR Neural Network (ML)\n• Certification: Programming in C++\n• Contact: tanushreesjbit@gmail.com"
    },
    {
        id: "greeting",
        keywords: ["hello", "hi", "hey", "greetings", "good morning", "good evening"],
        weight: 1,
        answer: "Hi there! 👋 I'm Tanushree's AI assistant. Ask me about her skills, projects (Techcare, Phishing Detection, XOR Neural Network), education, certifications, hobbies, or contact details."
    },
    {
        id: "thanks",
        keywords: ["thank", "thanks", "helpful", "awesome", "nice"],
        weight: 1,
        answer: "You're welcome! 😊 Let me know if you'd like to know more about Tanushree's work or how to contact her."
    },
    {
        id: "techcare",
        keywords: ["techcare", "customer service", "ticket", "device exchange", "bst", "binary search tree", "priority queue", "deque"],
        weight: 3,
        answer: "Techcare is a C-based Customer Service Management System built with Data Structures (Binary Search Tree, Stack, Linked List, Priority Queue, and Deque). It supports customer registration, priority-based ticket handling, device exchange management, resolved ticket history, and customer feedback."
    },
    {
        id: "phishing",
        keywords: ["phishing", "url detection", "url parsing", "fake brand", "https"],
        weight: 3,
        answer: "Phishing Detection is a Python-based Phishing URL Detection System using Regular Expressions and URL Parsing. It checks HTTPS security, IP addresses, suspicious keywords, fake brand usage, suspicious domain extensions, and URL length/special characters for risk-score classification."
    },
    {
        id: "xor",
        keywords: ["xor", "backpropagation", "neural network", "sigmoid", "gradient descent", "machine learning", "numpy", "pandas", "scikit"],
        weight: 3,
        answer: "XOR Neural Network is a Machine Learning mini project in Python (NumPy, Pandas, Matplotlib, Scikit-learn) that learns the XOR logic function via Backpropagation with Gradient Descent and Sigmoid Activation (Architecture: 2 input, 4 hidden, 1 output neuron)."
    },
    {
        id: "projects",
        keywords: ["project", "projects", "built", "portfolio work", "mini project"],
        weight: 2,
        answer: "Tanushree has built 3 featured projects:\n1. Techcare (C, Data Structures)\n2. Phishing Detection (Python)\n3. XOR Neural Network (Python, Machine Learning)\n\nAsk about any of them by name (or say 'open techcare') for full details!"
    },
    {
        id: "certifications",
        keywords: ["certificate", "certification", "award", "cpp cert", "c++ cert"],
        weight: 3,
        answer: "Tanushree has earned a C++ Certification (Programming in C++). You can view it directly from the Certifications card on her portfolio."
    },
    {
        id: "skills",
        keywords: ["skill", "skills", "programming", "language", "technology", "technologies", "python", "sql", "html", "css", "javascript", "c++", "data structures"],
        weight: 2,
        answer: "Tanushree's technical skills include:\n• C & C++\n• Python (Intermediate)\n• HTML, CSS & JavaScript (Basic)\n• SQL (Intermediate)\nShe also works with Data Structures and Machine Learning."
    },
    {
        id: "education",
        keywords: ["education", "college", "sjbit", "sjb", "school", "holy angel", "kle", "nijalingappa", "btech", "b.tech", "degree", "study", "studying"],
        weight: 2,
        answer: "Tanushree's Education Journey:\n• B.Tech – CSE (Data Science) at SJB Institute of Technology (Currently 3rd year)\n• Higher Secondary at KLE's Nijalingappa PU College (2024)\n• Schooling at HOLY ANGEL's HIGH SCHOOL (2022)"
    },
    {
        id: "hobbies",
        keywords: ["hobby", "hobbies", "interest", "interests", "free time", "dancing", "music", "problem-solving"],
        weight: 2,
        answer: "Outside academics, Tanushree enjoys Dancing 💃, Problem-solving 🧩, Learning new things 📚, and Listening to music 🎵."
    },
    {
        id: "contact",
        keywords: ["contact", "email", "mail", "linkedin", "github", "reach", "connect", "social"],
        weight: 2,
        answer: "You can reach Tanushree via:\n• Email: tanushreesjbit@gmail.com\n• LinkedIn: linkedin.com/in/tanushree-k-044864338\n• GitHub: github.com/TANUSHREE-K-22"
    },
    {
        id: "about",
        keywords: ["who are you", "about", "introduce", "tanushree", "yourself", "bio", "aspiring"],
        weight: 2,
        answer: "Tanushree K is a 3rd Year (CSE – Data Science) B.Tech student at SJBIT and an aspiring Data Science Engineer passionate about Data Structures, Machine Learning, and building innovative solutions."
    },
    {
        id: "resume",
        keywords: ["resume", "cv", "curriculum vitae"],
        weight: 3,
        answer: "Tanushree's Resume is available at resume.html (you can click '📄 Resume →' in the hero section or 'View / Download Resume' in Contact, and use the 'Download / Print PDF' button to save it as a PDF!). Say 'open resume' if you'd like me to open it now."
    },
    {
        id: "terminal",
        keywords: ["terminal", "command", "cli"],
        weight: 2,
        answer: "Scroll to the Developer Terminal section (or click Terminal in the menu) and type 'help' to explore the portfolio using interactive commands!"
    }
];


// Handle quick UI actions requested inside the AI bot

function tryBotAction(text) {
    if (text.includes("light mode")) {
        applyTheme("light");
        return "Switched portfolio to Light Mode ☀";
    }
    if (text.includes("dark mode")) {
        applyTheme("dark");
        return "Switched portfolio to Dark Mode ☾";
    }
    if (text.includes("open techcare") || text.includes("show techcare")) {
        openProjectPopup("techcare-modal");
        return "Opened the Techcare project details popup!";
    }
    if (text.includes("open phishing") || text.includes("show phishing")) {
        openProjectPopup("phishing-modal");
        return "Opened the Phishing Detection project details popup!";
    }
    if (text.includes("open xor") || text.includes("show xor")) {
        openProjectPopup("xor-modal");
        return "Opened the XOR Neural Network project details popup!";
    }
    if (text.includes("open education") || text.includes("show education")) {
        openEducation();
        return "Opened Tanushree's Education Journey popup!";
    }
    if (text.includes("copy email") || text.includes("copy her email") || text.includes("copy mail")) {
        copyPortfolioEmail();
        return "Copied " + PORTFOLIO_EMAIL + " to your clipboard! 📋";
    }
    if (text.includes("open resume") || text.includes("show me your resume") || text.includes("download resume") || text.includes("view resume")) {
        window.open("resume.html", "_blank", "noopener,noreferrer");
        return "Opened Tanushree's Resume (resume.html)! Click 'Download / Print PDF' on the page to save it as a PDF.";
    }
    if (text.includes("open terminal") || text.includes("go to terminal")) {
        const term = document.getElementById("terminal-section");
        if (term) term.scrollIntoView({ behavior: "smooth", block: "center" });
        if (terminalInput) terminalInput.focus();
        return "Scrolled to the Developer Terminal!";
    }
    if (text.includes("open contact") || text.includes("go to contact")) {
        const contactEl = document.getElementById("contact");
        if (contactEl) contactEl.scrollIntoView({ behavior: "smooth", block: "center" });
        return "Scrolled to the Contact section!";
    }
    if (text.includes("feedback") || text.includes("rate") || text.includes("review")) {
        const fbEl = document.getElementById("feedback");
        if (fbEl) fbEl.scrollIntoView({ behavior: "smooth", block: "center" });
        return "Scrolled to the Portfolio Feedback section! Feel free to leave a star rating and comment.";
    }
    return null;
}


// Find the best matching answer(s) using weighted keyword scoring

function getPortfolioAnswer(question) {
    const text = question.toLowerCase();

    const actionReply = tryBotAction(text);
    if (actionReply) {
        return actionReply;
    }

    const scored = [];

    for (const item of portfolioAnswers) {
        let matchCount = 0;

        for (const keyword of item.keywords) {
            const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const isShortAlnum = keyword.length <= 3 && /^[a-z0-9]+$/i.test(keyword);
            const matched = isShortAlnum
                ? new RegExp("\\b" + escaped + "\\b", "i").test(text)
                : text.includes(keyword);

            if (matched) {
                matchCount++;
            }
        }

        if (matchCount > 0) {
            scored.push({
                item,
                score: matchCount * item.weight
            });
        }
    }

    scored.sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
        const top = scored[0];
        const second = scored[1];

        // Combine two distinct strong topics when the user asks a multi-part question
        if (
            second &&
            second.score >= 2 &&
            top.item.id !== "greeting" &&
            top.item.id !== "thanks" &&
            second.item.id !== "greeting" &&
            second.item.id !== "thanks" &&
            !(top.item.id === "techcare" || top.item.id === "phishing" || top.item.id === "xor" ? second.item.id === "projects" : false)
        ) {
            return top.item.answer + "\n\n" + second.item.answer;
        }

        return top.item.answer;
    }

    return "I'm still learning! You can ask me about Tanushree's skills, projects (Techcare, Phishing Detection, XOR Neural Network), education, certifications, hobbies, or contact details — or say 'open techcare' or 'light mode'.";
}


// Typing indicator & send chat message

function showTypingIndicator() {
    if (!chatMessages) return null;

    const typingDiv = document.createElement("div");
    typingDiv.className = "bot-message typing";
    typingDiv.setAttribute("aria-label", "Assistant is typing");
    typingDiv.innerHTML =
        '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';

    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return typingDiv;
}

function sendChatMessage() {
    if (!chatInput) return;

    const question = chatInput.value.trim();

    if (!question) return;

    addMessage(question, "user");
    chatInput.value = "";

    const answer = getPortfolioAnswer(question);
    const shouldOfferCopy = answer.includes(PORTFOLIO_EMAIL);
    const typingEl = showTypingIndicator();

    setTimeout(() => {
        if (typingEl && typingEl.parentNode) {
            typingEl.parentNode.removeChild(typingEl);
        }
        addMessage(answer, "bot", { includeCopyEmail: shouldOfferCopy });
    }, 240);
}


// Send button

if (chatSend) {
    chatSend.addEventListener("click", sendChatMessage);
}


// Voice input (Web Speech API)

if (chatVoice && chatInput) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    chatVoice.addEventListener("click", () => {
        if (!SpeechRecognition) {
            addMessage(
                "Voice input is not supported in this browser. Please type your question or try Chrome/Edge!",
                "bot"
            );
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        chatVoice.classList.add("listening");
        const prevPlaceholder = chatInput.placeholder;
        chatInput.placeholder = "Listening...";

        recognition.onresult = event => {
            const transcript = event.results[0] && event.results[0][0]
                ? event.results[0][0].transcript
                : "";
            if (transcript) {
                chatInput.value = transcript;
                sendChatMessage();
            }
        };

        recognition.onerror = () => {
            addMessage(
                "Couldn't capture voice input. Please check microphone permission or type your question.",
                "bot"
            );
        };

        recognition.onend = () => {
            chatVoice.classList.remove("listening");
            chatInput.placeholder = prevPlaceholder;
        };

        try {
            recognition.start();
        } catch (_) {
            chatVoice.classList.remove("listening");
            chatInput.placeholder = prevPlaceholder;
        }
    });
}


// Enter key

if (chatInput) {
    chatInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendChatMessage();
        }
    });
}


// Suggested question & quick-action buttons

document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", function () {
        if (this.dataset.action === "copy-email") {
            copyPortfolioEmail(this);
            addMessage("Copied " + PORTFOLIO_EMAIL + " to your clipboard! 📋", "bot");
            return;
        }
        if (!chatInput) return;
        chatInput.value = this.dataset.question || "";
        sendChatMessage();
    });
});


/* =================================
   LIVE INTERACTIVE PROJECT DEMOS
================================= */

// 1. TECHCARE PRIORITY QUEUE & STACK SIMULATOR
(function initTechcareDemo() {
    const issueInput = document.getElementById("tc-issue");
    const prioritySelect = document.getElementById("tc-priority");
    const addBtn = document.getElementById("tc-add");
    const resolveBtn = document.getElementById("tc-resolve");
    const queueList = document.getElementById("tc-queue-list");
    const queueCount = document.getElementById("tc-queue-count");
    const resolvedCount = document.getElementById("tc-resolved-count");
    const lastResolved = document.getElementById("tc-last-resolved");
    const tcFeedbackBar = document.getElementById("tc-feedback-bar");
    const tcFeedbackStatus = document.getElementById("tc-feedback-status");
    const tcStarButtons = document.querySelectorAll("#tc-feedback-bar .tc-stars button");

    if (!queueList || !addBtn || !resolveBtn) return;

    let ticketId = 103;
    const queue = [
        { id: 101, issue: "Laptop motherboard failure", priority: 1 },
        { id: 102, issue: "Battery replacement request", priority: 2 }
    ];
    const resolvedStack = [];
    let lastResolvedTicket = null;

    function resetTcStars() {
        tcStarButtons.forEach(btn => btn.classList.remove("active"));
        if (tcFeedbackStatus) tcFeedbackStatus.textContent = "";
    }

    tcStarButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const rating = Number(btn.dataset.tcStar);
            tcStarButtons.forEach(b => {
                b.classList.toggle("active", Number(b.dataset.tcStar) <= rating);
            });
            if (tcFeedbackStatus && lastResolvedTicket) {
                tcFeedbackStatus.textContent =
                    "Rated " + rating + "/5 ★ for #" + lastResolvedTicket.id;
            }
        });
    });

    function render() {
        queue.sort((a, b) => a.priority - b.priority || a.id - b.id);
        queueList.innerHTML = "";

        if (queue.length === 0) {
            const empty = document.createElement("div");
            empty.className = "demo-ticket";
            empty.textContent = "Queue is empty. Add a support ticket above!";
            queueList.appendChild(empty);
        } else {
            queue.forEach(ticket => {
                const row = document.createElement("div");
                row.className = "demo-ticket";

                const text = document.createElement("span");
                text.textContent = "#" + ticket.id + " — " + ticket.issue;

                const badge = document.createElement("span");
                badge.className = "demo-priority p" + ticket.priority;
                badge.textContent = ticket.priority === 1 ? "High (P1)" : ticket.priority === 2 ? "Medium (P2)" : "Low (P3)";

                row.appendChild(text);
                row.appendChild(badge);
                queueList.appendChild(row);
            });
        }

        if (queueCount) queueCount.textContent = "Active Queue: " + queue.length;
        if (resolvedCount) resolvedCount.textContent = "Resolved Stack: " + resolvedStack.length;
    }

    
addBtn.addEventListener("click", () => {

    const priority = prioritySelect
        ? Number(prioritySelect.value)
        : 2;

    // Different default issue for each priority
    const defaultIssues = {
        1: "Laptop motherboard failure",
        2: "Battery replacement request",
        3: "Software update request"
    };

    // Use typed issue if provided; otherwise use priority-based issue
    const typedIssue = issueInput
        ? issueInput.value.trim()
        : "";

    const issue = typedIssue || defaultIssues[priority];

    queue.push({
        id: ticketId++,
        issue: issue,
        priority: priority
    });

    if (issueInput) {
        issueInput.value = "";
    }

    render();
});


    if (issueInput) {
        issueInput.addEventListener("keydown", e => {
            if (e.key === "Enter") addBtn.click();
        });
    }

    resolveBtn.addEventListener("click", () => {
        if (queue.length === 0) {
            if (lastResolved) lastResolved.textContent = "No active tickets to resolve.";
            return;
        }
        queue.sort((a, b) => a.priority - b.priority || a.id - b.id);
        const top = queue.shift();
        resolvedStack.push(top);
        lastResolvedTicket = top;
        if (lastResolved) {
            lastResolved.textContent = "Resolved #" + top.id + " (" + top.issue + ") → pushed to Resolved Stack.";
        }
        if (tcFeedbackBar) tcFeedbackBar.hidden = false;
        resetTcStars();
        render();
    });

    render();
})();


// 2. PHISHING URL RISK ANALYZER
(function initPhishingDemo() {
    const urlInput = document.getElementById("phish-url-input");
    const analyzeBtn = document.getElementById("phish-analyze-btn");
    const riskFill = document.getElementById("phish-risk-fill");
    const riskLabel = document.getElementById("phish-risk-label");
    const checksList = document.getElementById("phish-checks-list");
    const presets = document.querySelectorAll("#phishing-modal .demo-preset");

    if (!urlInput || !analyzeBtn || !riskFill || !riskLabel || !checksList) return;

    function analyzeUrl() {
        const raw = urlInput.value.trim();
        if (!raw) return;

        const normalized = /^https?:\/\//i.test(raw) ? raw : "http://" + raw;
        let parsed;
        try {
            parsed = new URL(normalized);
        } catch (_) {
            riskFill.style.width = "100%";
            riskFill.style.background = "#ef4444";
            riskLabel.textContent = "Invalid URL Format";
            checksList.innerHTML = "<li>⚠ Could not parse URL structure.</li>";
            return;
        }

        const host = parsed.hostname.toLowerCase();
        const full = normalized.toLowerCase();

        const checks = [
            {
                label: "HTTPS Security",
                risk: parsed.protocol !== "https:" ? 20 : 0,
                detail: parsed.protocol === "https:" ? "✓ Uses HTTPS" : "⚠ Missing HTTPS (insecure HTTP)"
            },
            {
                label: "IP Address Host",
                risk: /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ? 30 : 0,
                detail: /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ? "⚠ Raw IP address used instead of domain" : "✓ Standard domain hostname"
            },
            {
                label: "Suspicious Keywords",
                risk: /(login|verify|update|secure|bank|account|signin|confirm|bonus)/i.test(full) ? 20 : 0,
                detail: /(login|verify|update|secure|bank|account|signin|confirm|bonus)/i.test(full)
                    ? "⚠ Contains phishing-associated keyword(s)"
                    : "✓ No suspicious action keywords"
            },
            {
                label: "Brand Spoofing Check",
                risk: /(paypal|paypa1|g00gle|amaz0n|micros0ft|apple-id|netflix)/i.test(host) &&
                      !/(^|\.)(paypal\.com|google\.com|amazon\.com|microsoft\.com|apple\.com|netflix\.com)$/.test(host)
                    ? 25 : 0,
                detail: /(paypal|paypa1|g00gle|amaz0n|micros0ft|apple-id|netflix)/i.test(host) &&
                        !/(^|\.)(paypal\.com|google\.com|amazon\.com|microsoft\.com|apple\.com|netflix\.com)$/.test(host)
                    ? "⚠ Possible fake brand / lookalike domain"
                    : "✓ No brand spoofing detected"
            },
            {
                label: "Domain Extension & Special Chars",
                risk: /\.(xyz|top|tk|ml|ga|cf|gq|zip)$/i.test(host) || raw.includes("@") || raw.length > 75 ? 20 : 0,
                detail: /\.(xyz|top|tk|ml|ga|cf|gq|zip)$/i.test(host) || raw.includes("@") || raw.length > 75
                    ? "⚠ High-risk TLD, '@' symbol, or excessive URL length"
                    : "✓ Clean domain extension and length"
            }
        ];

        const totalScore = Math.min(100, checks.reduce((sum, c) => sum + c.risk, 0));
        riskFill.style.width = totalScore + "%";

        if (totalScore >= 55) {
            riskFill.style.background = "#ef4444";
            riskLabel.textContent = totalScore + "% — High Phishing Risk";
        } else if (totalScore >= 25) {
            riskFill.style.background = "#f59e0b";
            riskLabel.textContent = totalScore + "% — Suspicious";
        } else {
            riskFill.style.background = "#22c55e";
            riskLabel.textContent = totalScore + "% — Safe";
        }

        checksList.innerHTML = "";
        checks.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.detail;
            checksList.appendChild(li);
        });
    }

    analyzeBtn.addEventListener("click", analyzeUrl);
    urlInput.addEventListener("keydown", e => {
        if (e.key === "Enter") analyzeUrl();
    });
    presets.forEach(btn => {
        btn.addEventListener("click", () => {
            urlInput.value = btn.dataset.url || "";
            analyzeUrl();
        });
    });

    analyzeUrl();
})();


// 3. XOR NEURAL NETWORK (2-4-1 BACKPROPAGATION IN BROWSER)
(function initXorDemo() {
    const btnA = document.getElementById("xor-a");
    const btnB = document.getElementById("xor-b");
    const retrainBtn = document.getElementById("xor-retrain");
    const rawEl = document.getElementById("xor-raw");
    const predEl = document.getElementById("xor-pred");
    const expectedEl = document.getElementById("xor-expected");
    const lossEl = document.getElementById("xor-loss");
    const tableEl = document.getElementById("xor-truth-table");

    if (!btnA || !btnB || !retrainBtn || !rawEl || !predEl || !expectedEl || !lossEl || !tableEl) return;

    const dataset = [
        { x: [0, 0], y: 0 },
        { x: [0, 1], y: 1 },
        { x: [1, 0], y: 1 },
        { x: [1, 1], y: 0 }
    ];

    const sigmoid = z => 1 / (1 + Math.exp(-z));
    let w1, b1, w2, b2, lastLoss = 0;

    function initWeights() {
        w1 = Array.from({ length: 4 }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1]);
        b1 = Array.from({ length: 4 }, () => Math.random() * 2 - 1);
        w2 = Array.from({ length: 4 }, () => Math.random() * 2 - 1);
        b2 = Math.random() * 2 - 1;
    }

    function forward(x) {
        const h = w1.map((weights, i) => sigmoid(weights[0] * x[0] + weights[1] * x[1] + b1[i]));
        const out = sigmoid(h.reduce((sum, val, i) => sum + val * w2[i], b2));
        return { h, out };
    }

    function train(epochs = 5000, lr = 0.7) {
        let attempts = 0;
        do {
            attempts++;
            initWeights();
            for (let epoch = 0; epoch < epochs; epoch++) {
                let mse = 0;
                for (const sample of dataset) {
                    const { h, out } = forward(sample.x);
                    const err = sample.y - out;
                    mse += err * err;

                    const dOut = err * out * (1 - out);
                    const dH = h.map((hv, i) => dOut * w2[i] * hv * (1 - hv));

                    for (let i = 0; i < 4; i++) {
                        w2[i] += lr * dOut * h[i];
                        w1[i][0] += lr * dH[i] * sample.x[0];
                        w1[i][1] += lr * dH[i] * sample.x[1];
                        b1[i] += lr * dH[i];
                    }
                    b2 += lr * dOut;
                }
                lastLoss = mse / dataset.length;
            }
        } while (lastLoss > 0.03 && attempts < 4);
    }

    function updateUI() {
        const a = Number(btnA.dataset.bit);
        const b = Number(btnB.dataset.bit);
        const expected = a ^ b;
        const { out } = forward([a, b]);
        const predicted = out >= 0.5 ? 1 : 0;

        rawEl.textContent = out.toFixed(4);
        predEl.textContent = String(predicted);
        expectedEl.textContent = String(expected);
        lossEl.textContent = lastLoss.toFixed(5);

        tableEl.innerHTML = "";
        dataset.forEach(sample => {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "xor-cell" + (sample.x[0] === a && sample.x[1] === b ? " active" : "");
            const sampleOut = forward(sample.x).out;
            cell.innerHTML = sample.x[0] + " ⊕ " + sample.x[1] + "<br><strong>" + (sampleOut >= 0.5 ? 1 : 0) + "</strong> (" + sampleOut.toFixed(2) + ")";
            cell.addEventListener("click", () => {
                btnA.dataset.bit = String(sample.x[0]);
                btnA.textContent = String(sample.x[0]);
                btnB.dataset.bit = String(sample.x[1]);
                btnB.textContent = String(sample.x[1]);
                updateUI();
            });
            tableEl.appendChild(cell);
        });
    }

    function toggleBit(btn) {
        const next = btn.dataset.bit === "1" ? "0" : "1";
        btn.dataset.bit = next;
        btn.textContent = next;
        updateUI();
    }

    btnA.addEventListener("click", () => toggleBit(btnA));
    btnB.addEventListener("click", () => toggleBit(btnB));
    retrainBtn.addEventListener("click", () => {
        train(5000, 0.7);
        updateUI();
    });

    train(5000, 0.7);
    updateUI();
})();



/* =================================
   INTERACTIVE PORTFOLIO FEEDBACK WALL
   SUPABASE DATABASE CONNECTION
================================= */

(function initPortfolioFeedback() {

    const SUPABASE_URL = "https://fbyrkusdqauyxcaigxau.supabase.co";
    const SUPABASE_KEY = "sb_publishable_pqVFNoLOUo8jnIdNmsrDDA_vxS435SD";

    const portfolioSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    const form = document.getElementById("feedbackForm");
    const starBtns = document.querySelectorAll("#feedbackStars .star-btn");
    const moodLabel = document.getElementById("starMoodLabel");
    const tagBtns = document.querySelectorAll("#feedbackTags .fb-tag");
    const nameInput = document.getElementById("fbName");
    const roleInput = document.getElementById("fbRole");
    const msgInput = document.getElementById("fbMessage");
    const formMsg = document.getElementById("fbFormMsg");
    const wallEl = document.getElementById("feedbackWall");
    const avgText = document.getElementById("feedbackAvgText");
    const countText = document.getElementById("feedbackCountText");

    if (!form || !wallEl || !nameInput || !msgInput) return;

    const moods = {
        1: "Needs improvement",
        2: "Fair",
        3: "Good work!",
        4: "Really impressive! ✨",
        5: "Outstanding! 🌟"
    };

    let selectedRating = 5;
    const selectedTags = new Set();

    function paintStars(rating, isHover = false) {
        starBtns.forEach(btn => {
            const val = Number(btn.dataset.value);

            if (isHover) {
                btn.classList.toggle("hover", val <= rating);
            } else {
                btn.classList.remove("hover");
                btn.classList.toggle("active", val <= rating);
            }
        });

        if (moodLabel) {
            moodLabel.textContent = moods[rating] || "";
        }
    }

    starBtns.forEach(btn => {
        const val = Number(btn.dataset.value);

        btn.addEventListener("mouseenter", () => {
            paintStars(val, true);
        });

        btn.addEventListener("mouseleave", () => {
            paintStars(selectedRating, false);
        });

        btn.addEventListener("click", () => {
            selectedRating = val;
            paintStars(selectedRating, false);
        });
    });

    tagBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tag = btn.dataset.tag;
            if (!tag) return;

            if (selectedTags.has(tag)) {
                selectedTags.delete(tag);
                btn.classList.remove("selected");
            } else {
                selectedTags.add(tag);
                btn.classList.add("selected");
            }
        });
    });

    async function loadFeedback() {
        const { data, error } = await portfolioSupabase
            .from("feedback")
            .select("name, role, rating, message, tags, created_at")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Feedback loading error:", error);
            if (formMsg) {
                formMsg.textContent = "Unable to load feedback. Please refresh.";
            }
            return;
        }

        renderWall(data || []);
    }

    function renderWall(items) {
        wallEl.innerHTML = "";

        if (countText) {
            countText.textContent = "(" + items.length + ")";
        }

        if (avgText) {
            if (items.length === 0) {
                avgText.textContent = "Rate Me";
            } else {
                const avg = items.reduce(
                    (sum, item) => sum + Number(item.rating || 5), 0
                ) / items.length;

                avgText.textContent = avg.toFixed(1) + " / 5";
            }
        }

        if (items.length === 0) {
            const empty = document.createElement("p");
            empty.className = "fb-empty";
            empty.textContent =
                "No feedback yet — be the first to rate and share your thoughts! ✨";

            wallEl.appendChild(empty);
            return;
        }

        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "fb-item";

            const top = document.createElement("div");
            top.className = "fb-item-top";

            const author = document.createElement("div");
            author.className = "fb-author";

            const avatar = document.createElement("span");
            avatar.className = "fb-avatar";
            avatar.textContent = (item.name || "V").charAt(0).toUpperCase();

            const meta = document.createElement("div");
            meta.className = "fb-author-meta";

            const strong = document.createElement("strong");
            strong.textContent = item.name || "Visitor";

            const small = document.createElement("small");
            const date = item.created_at
                ? new Date(item.created_at).toLocaleDateString()
                : "";

            small.textContent = item.role
                ? item.role + " · " + date
                : date;

            meta.appendChild(strong);
            meta.appendChild(small);

            author.appendChild(avatar);
            author.appendChild(meta);

            const stars = document.createElement("span");
            stars.className = "fb-stars-display";

            const rating = Math.max(
                1, Math.min(5, Number(item.rating || 5))
            );

            stars.textContent =
                "★".repeat(rating) + "☆".repeat(5 - rating);

            top.appendChild(author);
            top.appendChild(stars);

            const body = document.createElement("p");
            body.className = "fb-item-text";
            body.textContent = item.message || "";

            card.appendChild(top);
            card.appendChild(body);

            if (Array.isArray(item.tags) && item.tags.length > 0) {
                const tagRow = document.createElement("div");
                tagRow.className = "fb-item-tags";

                item.tags.forEach(tag => {
                    const pill = document.createElement("span");
                    pill.textContent = tag;
                    tagRow.appendChild(pill);
                });

                card.appendChild(tagRow);
            }

            wallEl.appendChild(card);
        });
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const role = roleInput ? roleInput.value.trim() : "";
        const message = msgInput.value.trim();

        if (!name || !message) {
            if (formMsg) {
                formMsg.textContent =
                    "Please enter your name and feedback message.";
            }
            return;
        }

        const submitBtn = form.querySelector('[type="submit"]');

        if (submitBtn) submitBtn.disabled = true;

        if (formMsg) formMsg.textContent = "Submitting your feedback...";

        const entry = {
            name: name,
            role: role,
            message: message,
            rating: selectedRating,
            tags: Array.from(selectedTags)
        };

        try {
            const { error } = await portfolioSupabase
                .from("feedback")
                .insert([entry]);

            if (error) throw error;

            nameInput.value = "";
            if (roleInput) roleInput.value = "";
            msgInput.value = "";

            selectedTags.clear();
            tagBtns.forEach(btn => btn.classList.remove("selected"));

            selectedRating = 5;
            paintStars(5, false);

            if (formMsg) {
                formMsg.textContent = "Thank you for your feedback! ✨";

                setTimeout(() => {
                    formMsg.textContent = "";
                }, 3000);
            }

            if (typeof showToast === "function") {
                showToast("✨ Thank you, " + name + "! Feedback added.");
            }

            await loadFeedback();

        } catch (error) {
            console.error("Feedback submission error:", error);

            if (formMsg) {
                formMsg.textContent =
                    "Could not submit feedback. Please try again.";
            }

        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    paintStars(5, false);
    loadFeedback();

})();

