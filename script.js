
/* =================================
   TANUSHREE K - PORTFOLIO
   Lavender Theme + Dark/Light Mode
================================= */

/* RESET */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 25px;
}

/* THEME COLORS */
:root {
    color-scheme: dark;

    --page-text: #F5F0FA;
    --muted-text: #C9C0D2;
    --heading: #D8BAF5;
    --accent: #C9A5F5;
    --accent-strong: #C69AF4;
    --border: rgba(190, 145, 230, 0.28);

    --card-bg: linear-gradient(
        135deg,
        rgba(35, 23, 49, 0.96),
        rgba(13, 9, 19, 0.96)
    );

    --detail-bg: linear-gradient(135deg, #231731, #0d0913);
    --header-bg: rgba(10, 6, 17, 0.72);
    --chip-bg: rgba(170, 125, 210, 0.10);
    --chip-text: #E2D2F5;
    --button-text: #160D20;
    --shadow: 0 8px 25px rgba(0, 0, 0, 0.22);
}

/* LIGHT MODE */
body.light-mode {
    color-scheme: light;

    --page-text: #241832;
    --muted-text: #5D5268;
    --heading: #68418D;
    --accent: #8654B5;
    --accent-strong: #7545A6;
    --border: rgba(113, 72, 151, 0.25);

    --card-bg: linear-gradient(135deg, #FFFFFF, #F5EFFB);
    --detail-bg: linear-gradient(135deg, #FFFFFF, #F3EAFB);
    --header-bg: rgba(255, 255, 255, 0.88);
    --chip-bg: rgba(134, 84, 181, 0.09);
    --chip-text: #543477;
    --button-text: #FFFFFF;
    --shadow: 0 8px 25px rgba(62, 35, 82, 0.09);
}

/* BODY */
body {
    font-family: 'Segoe UI', Arial, sans-serif;
    color: var(--page-text);

    background:
        radial-gradient(
            ellipse 85% 25% at 50% 0%,
            rgba(91, 0, 150, 0.72),
            transparent 75%
        ),
        radial-gradient(
            ellipse 42% 48% at 100% 100%,
            rgba(105, 0, 190, 0.82),
            transparent 75%
        ),
        #05030A;

    min-height: 100vh;
    padding: 0 4%;
    overflow-x: hidden;
    transition: background 0.3s ease, color 0.3s ease;
}

body.light-mode {
    background:
        radial-gradient(
            ellipse 85% 25% at 50% 0%,
            rgba(206, 174, 235, 0.55),
            transparent 75%
        ),
        radial-gradient(
            ellipse 42% 48% at 100% 100%,
            rgba(222, 196, 245, 0.65),
            transparent 75%
        ),
        #FBF8FF;
}

/* =================================
   HEADER AND NAVIGATION
================================= */

header {
    min-height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 0 6%;

    border-bottom: 1px solid var(--border);
    background: var(--header-bg);

    position: sticky;
    top: 0;
    z-index: 50;

    backdrop-filter: blur(14px);
}

.logo {
    font-size: 34px;
    font-weight: 700;
    color: var(--accent);
    text-decoration: none;
    white-space: nowrap;
}

.logo span {
    color: var(--page-text);
    font-size: 24px;
    margin-left: 10px;
}

nav {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 5px;
}

nav a {
    color: var(--page-text);
    text-decoration: none;
    font-size: 14px;
    padding: 9px 12px;
    border-radius: 25px;
    transition: 0.3s ease;
}

nav a:hover,
nav a.active {
    color: var(--accent);
    background: var(--chip-bg);
    border: 1px solid var(--border);
}

.header-tools {
    display: flex;
    align-items: center;
    gap: 8px;
}

.icon-btn,
.menu-toggle {
    width: 40px;
    height: 40px;

    border: 1px solid var(--border);
    border-radius: 50%;

    background: var(--chip-bg);
    color: var(--page-text);

    font-size: 22px;
    cursor: pointer;
    transition: 0.25s ease;
}

.icon-btn:hover,
.menu-toggle:hover {
    background: var(--accent);
    color: var(--button-text);
}

.menu-toggle {
    display: none;
}

/* =================================
   FIND ON PAGE
================================= */

.find-panel {
    position: fixed;
    z-index: 100;
    top: 88px;
    right: 5%;

    width: min(420px, 90vw);
    padding: 18px;

    border: 1px solid var(--border);
    border-radius: 15px;

    background: var(--card-bg);
    box-shadow: var(--shadow);
}

.find-panel[hidden] {
    display: none;
}

.find-panel label {
    display: block;
    color: var(--heading);
    font-weight: 650;
    margin-bottom: 10px;
}

.find-row {
    display: flex;
    gap: 8px;
}

.find-row input {
    width: 100%;
    min-width: 0;

    padding: 11px 12px;

    border: 1px solid var(--border);
    border-radius: 8px;

    outline: none;
    background: var(--chip-bg);
    color: var(--page-text);
}

.find-row input:focus {
    border-color: var(--accent);
}

.small-btn {
    padding: 9px 12px;

    border: 1px solid var(--border);
    border-radius: 8px;

    background: var(--chip-bg);
    color: var(--page-text);
    cursor: pointer;
}

#searchStatus {
    color: var(--muted-text);
    font-size: 13px;
    margin-top: 10px;
}

.search-results {
    display: grid;
    gap: 6px;
    margin-top: 8px;

    max-height: 220px;
    overflow-y: auto;
}

.search-result {
    width: 100%;
    padding: 9px 11px;
    text-align: left;

    border: 1px solid var(--border);
    border-radius: 8px;

    color: var(--page-text);
    background: var(--chip-bg);
    cursor: pointer;
}

.search-result:hover {
    border-color: var(--accent);
}

.search-highlight {
    outline: 3px solid var(--accent) !important;
    outline-offset: 5px;
    border-radius: 12px;
}

/* =================================
   HERO SECTION
================================= */

.hero {
    min-height: 430px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 40px;
    padding: 45px 8%;

    position: relative;
}

.intro {
    width: 60%;
}

.intro h2 {
    font-size: 32px;
    color: var(--accent);
    font-weight: 500;
    margin-bottom: 5px;
}

.intro h1 {
    font-size: clamp(42px, 5.5vw, 68px);
    line-height: 1.15;
    font-weight: 750;
    margin-bottom: 10px;
}

.intro h1 span {
    color: var(--accent-strong);
}

.intro h3 {
    font-size: 23px;
    font-weight: 500;
    color: var(--page-text);
    margin-bottom: 20px;
}

.intro h3 span {
    color: var(--accent-strong);
}

.line {
    width: 65px;
    height: 3px;
    background: var(--accent-strong);
    border-radius: 10px;
    margin-bottom: 20px;
}

.intro p {
    max-width: 540px;
    color: var(--muted-text);
    font-size: 17px;
    line-height: 1.8;
    margin-bottom: 25px;
}

/* BUTTON */

.about-btn {
    display: inline-block;
    text-decoration: none;

    color: var(--button-text);
    background: var(--accent);

    padding: 12px 27px;
    border-radius: 30px;

    font-size: 15px;
    font-weight: 650;

    border: 1px solid var(--accent);
    transition: 0.3s ease;
}

.about-btn:hover {
    filter: brightness(1.12);
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(190, 145, 230, 0.25);
}

/* =================================
   PROFILE PHOTO
================================= */

.photo {
    width: 250px !important;
    height: 250px !important;
    min-width: 250px;
    min-height: 250px;
    flex: 0 0 250px;
    box-sizing: border-box;
    padding: 7px;
    border: 3px solid var(--accent-strong);
    border-radius: 50%;
    overflow: hidden;
}

.photo img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center;
    border-radius: 50%;
}

/* =================================
   PORTFOLIO CARDS
================================= */

.cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 22px;
    padding: 10px 1% 35px;
}

.card {
    min-width: 0;
    min-height: 185px;

    padding: 27px 30px;

    border: 1px solid var(--border);
    border-radius: 17px;

    background: var(--card-bg);
    box-shadow: var(--shadow);

    transition: 0.3s ease;
    scroll-margin-top: 100px;
}

.card:hover {
    transform: translateY(-5px);
    border-color: var(--accent-strong);

    box-shadow: 0 10px 30px rgba(130, 70, 180, 0.13);
}

.card h2 {
    color: var(--heading);
    font-size: 24px;
    margin-bottom: 16px;
    font-weight: 650;
}

.card p {
    color: var(--muted-text);
    font-size: 16px;
    line-height: 1.7;
}

.muted {
    color: var(--muted-text) !important;
    font-size: 14px !important;
}

/* =================================
   SKILLS AND HOBBIES
================================= */

.skills,
.hobby-list {
    display: flex;
    flex-wrap: wrap;
    gap: 11px;
}

.skills span,
.hobby-list span {
    display: inline-block;

    padding: 8px 16px;
    font-size: 14px;

    color: var(--chip-text);
    background: var(--chip-bg);

    border: 1px solid var(--border);
    border-radius: 25px;

    transition: 0.3s ease;
}

.skills span:hover,
.hobby-list span:hover {
    color: var(--button-text);
    background: var(--accent);
}

/* =================================
   PROJECTS
================================= */

.project {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 15px;
    padding: 12px 5px;
    margin-bottom: 5px;

    border-bottom: 1px solid var(--border);
}

.project:last-child {
    border-bottom: none;
}

.project b {
    color: var(--page-text);
    font-size: 17px;
}

.project p {
    color: var(--muted-text);
    font-size: 14px;
}

.arrow {
    width: 36px;
    height: 36px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    color: var(--accent);
    text-decoration: none;

    border: 1px solid var(--accent-strong);
    border-radius: 50%;

    transition: 0.3s ease;
}

.arrow:hover {
    color: var(--button-text);
    background: var(--accent);
}

/* =================================
   CERTIFICATIONS
================================= */

.certificate {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 15px;
    padding: 13px;

    border: 1px solid var(--border);
    border-radius: 12px;

    background: var(--chip-bg);
}

.certificate b {
    color: var(--page-text);
    font-size: 17px;
}

.certificate p {
    font-size: 14px;
}

.certificate-icon {
    display: grid;
    place-items: center;

    width: 62px;
    height: 62px;
    flex-shrink: 0;

    border-radius: 12px;

    color: var(--button-text);
    background: var(--accent);

    font-weight: 800;
}

/* =================================
   EDUCATION TIMELINE
================================= */

.timeline {
    margin: 5px 0 0 7px;
    padding-left: 22px;

    border-left: 2px solid var(--accent-strong);
}

.timeline-item {
    position: relative;
    padding: 0 0 22px 10px;
}

.timeline-item:last-child {
    padding-bottom: 0;
}

.timeline-dot {
    position: absolute;
    left: -29px;
    top: 5px;

    width: 13px;
    height: 13px;

    border-radius: 50%;

    background: var(--accent);
    border: 2px solid var(--accent-strong);
}

.timeline-item h3 {
    color: var(--heading);
    font-size: 17px;
    margin-bottom: 6px;
}

.timeline-item p {
    font-size: 14px;
}

/* =================================
   CONTACT
================================= */

#contact a {
    color: var(--accent);
    text-decoration: none;
    transition: 0.3s;
}

#contact a:hover {
    text-decoration: underline;
}

/* =================================
   PROJECT DETAILS
================================= */

.project-details {
    display: none;

    width: 90%;
    max-width: 1000px;

    margin: 30px auto;
    scroll-margin-top: 100px;
}

.project-details.show {
    display: block;
}

.details-card {
    background: var(--detail-bg);

    border: 1px solid var(--border);
    border-radius: 17px;

    padding: 30px;
    box-shadow: var(--shadow);
}

.details-card h2 {
    color: var(--heading);
    margin-bottom: 10px;
}

.details-card h3 {
    color: var(--accent-strong);
    margin-top: 20px;
}

.details-card p,
.details-card li {
    color: var(--muted-text);
    line-height: 1.8;
}

.details-card ul {
    padding-left: 22px;
}

.close-details {
    margin-top: 25px;
    padding: 10px 22px;

    background: transparent;

    border: 1px solid var(--accent-strong);
    border-radius: 8px;

    color: var(--page-text);
    cursor: pointer;
}

.close-details:hover {
    background: var(--accent-strong);
    color: var(--button-text);
}

/* =================================
   FOOTER
================================= */

footer {
    display: flex;
    align-items: center;
    justify-content: center;

    gap: 20px;
    padding: 25px 5%;

    color: var(--muted-text);
    font-size: 14px;

    border-top: 1px solid var(--border);
}

footer span {
    height: 1px;
    flex: 1;
    background: var(--border);
}

/* =================================
   TABLET
================================= */

@media (max-width: 1000px) {

    header {
        padding: 0 3%;
    }

    nav {
        gap: 2px;
    }

    nav a {
        padding: 8px;
        font-size: 13px;
    }

    .hero {
        padding: 40px 4%;
    }

    .intro {
        width: 65%;
    }

    .photo {
        width: 280px;
        height: 280px;
        margin-right: 2%;
    }

    .card {
        padding: 23px;
    }
}

/* =================================
   MOBILE
================================= */

@media (max-width: 760px) {

    body {
        padding: 0 4%;
    }

    header {
        min-height: 70px;
        padding: 12px 0;

        display: flex;
        flex-wrap: wrap;
        gap: 10px;
    }

    .logo {
        font-size: 29px;
    }

    .logo span {
        font-size: 21px;
    }

    .menu-toggle {
        display: block;
        margin-left: auto;
    }

    .header-tools {
        order: 2;
    }

    nav {
        display: none;
        order: 3;

        width: 100%;
        padding: 8px 0 3px;

        flex-direction: column;
        align-items: stretch;
    }

    nav.open {
        display: flex;
    }

    nav a {
        text-align: center;
        font-size: 14px;
        padding: 10px;
    }

    .hero {
        min-height: auto;
        padding: 40px 2%;

        flex-direction: column-reverse;
        text-align: center;

        gap: 25px;
    }

    .intro {
        width: 100%;
    }

    .intro h2 {
        font-size: 26px;
    }

    .intro h1 {
        font-size: 39px;
        white-space: normal;
    }

    .intro h3 {
        font-size: 19px;
    }

    .intro p {
        font-size: 15px;
        margin-left: auto;
        margin-right: auto;
    }

    .line {
        margin: 12px auto 18px;
    }

    .photo {
        width: 190px;
        height: 190px;
        margin: 0;
    }

    .cards {
        grid-template-columns: 1fr;
        gap: 16px;
        padding: 5px 0 25px;
    }

    .card {
        min-height: auto;
        padding: 23px;
    }

    .card h2 {
        font-size: 21px;
    }

    .card p {
        font-size: 15px;
    }

    .skills span,
    .hobby-list span {
        font-size: 13px;
        padding: 7px 13px;
    }

    .project-details {
        width: 100%;
    }

    .details-card {
        padding: 22px;
    }

    footer {
        gap: 9px;
        padding: 20px 0;
        font-size: 11px;
    }

    .find-panel {
        top: 78px;
        right: 3%;
        width: 94%;
    }
}

/* =================================
   SMALL PHONES
================================= */

@media (max-width: 380px) {

    .intro h1 {
        font-size: 33px;
    }

    .photo {
        width: 165px;
        height: 165px;
    }

    .card {
        padding: 18px;
    }

    .logo {
        font-size: 25px;
    }

    .logo span {
        font-size: 19px;
    }
}
/* Highlight navigation link on hover */
.nav a {
    transition: all 0.25s ease;
    padding: 7px 10px;
    border-radius: 7px;
}

.nav a:hover {
    color: var(--accent);
    background: var(--card-hover);
}

/* Highlight corresponding section on navigation hover */
section.nav-hover {
    outline: 2px solid var(--accent);
    outline-offset: 8px;
    border-radius: 12px;
    transition: outline 0.2s ease;
}

/* Education stays hidden until clicked */
#educationContent[hidden] {
    display: none !important;
}
/* Highlight the matching block when hovering over a header link */
.nav a {
    transition: 0.2s ease;
}

.nav a:hover {
    color: var(--accent);
}

.nav-hover {
    outline: 2px solid var(--accent) !important;
    outline-offset: 5px;
    border-radius: 12px;
    transition: outline 0.2s ease;
}

/* Keep education hidden until opened */
#educationContent[hidden] {
    display: none !important;
}
.nav-click-highlight {
    outline: 3px solid var(--accent) !important;
    box-shadow: 0 0 18px var(--accent);
    border-radius: 15px;
    transition: all 0.3s ease;
}
/* Highlight the complete card selected from navigation */
.card.nav-selected {
    border: 3px solid var(--accent-strong) !important;
    box-shadow:
        0 0 0 4px rgba(198, 154, 244, 0.15),
        0 0 25px rgba(198, 154, 244, 0.45) !important;
    transform: translateY(-5px);
}
/* EDUCATION POPUP */

.education-modal[hidden] {
    display: none !important;
}

.education-modal {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(0, 0, 0, 0.75);

    display: flex;
    justify-content: center;
    align-items: center;

    padding: 20px;
    backdrop-filter: blur(7px);
}

.education-popup {
    position: relative;
    width: min(600px, 100%);
    max-height: 85vh;
    overflow-y: auto;

    padding: 35px;
    border: 1px solid var(--border);
    border-radius: 18px;

    background: var(--card-bg);
    box-shadow: var(--shadow);

    animation: educationOpen 0.25s ease;
}

.education-popup h2 {
    color: var(--heading);
    margin-bottom: 28px;
    padding-right: 30px;
}

.education-close {
    position: absolute;
    top: 15px;
    right: 18px;

    width: 35px;
    height: 35px;

    border: 1px solid var(--border);
    border-radius: 50%;

    background: var(--chip-bg);
    color: var(--page-text);

    cursor: pointer;
    font-size: 17px;
}

.education-popup .timeline {
    border-left: 2px solid var(--accent);
    padding-left: 25px;
    margin-left: 8px;
}

.education-popup .timeline-item {
    position: relative;
    margin-bottom: 28px;
}

.education-popup .timeline-item:last-child {
    margin-bottom: 0;
}

.education-popup .timeline-dot {
    position: absolute;
    left: -32px;
    top: 7px;

    width: 12px;
    height: 12px;

    background: var(--accent);
    border-radius: 50%;
}

.education-popup .timeline-item h3 {
    color: var(--heading);
    margin-bottom: 8px;
}

.education-popup .timeline-item p {
    color: var(--muted-text);
    line-height: 1.7;
}

@keyframes educationOpen {
    from {
        opacity: 0;
        transform: translateY(15px) scale(0.97);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@media (max-width: 500px) {
    .education-popup {
        padding: 25px 20px;
    }
}

/* NAVIGATION HIGHLIGHT */

#mainNav a {
    transition: 0.3s ease;
}

#mainNav a:hover {
    color: var(--accent);
}

/* Hover over complete matching card */

.nav-hover {
    outline: 2px solid var(--accent) !important;
    outline-offset: 5px;
}

/* Clicked card */

.card.nav-selected {
    border: 3px solid var(--accent-strong) !important;
    box-shadow: 0 0 25px rgba(198, 154, 244, 0.45);
    transform: translateY(-5px);
}

/* Search result highlight */

.search-highlight {
    outline: 3px solid var(--accent) !important;
    outline-offset: 5px;
}

/* Education popup */

.education-modal[hidden] {
    display: none !important;
}

.certificate-link {
    display: inline-block;
    margin-top: 12px;
    color: var(--accent);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}

.certificate-link:hover {
    color: var(--accent-strong);
    text-decoration: underline;
}
/* REDUCE EXTRA SPACE IN HOBBIES CARD */
#hobbies {
    align-self: start;
    height: fit-content;
    min-height: 0;
}
/* HIDE EDUCATION CARD FROM MAIN DASHBOARD */
#education {
    display: none !important;
}

/* KEEP HOBBIES CARD COMPACT */
#hobbies {
    align-self: start;
    height: fit-content;
    min-height: 0;
}

/* ===== CLEAN, MODERN PORTFOLIO LAYOUT ===== */

.cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 55px;
    padding: 30px 3% 50px;
    align-items: start;
}

.card {
    min-width: 0;
    min-height: 0;
    height: auto;
    padding: 25px 12px;

    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(190, 145, 230, 0.25);
    border-radius: 0;
    box-shadow: none;

    transition: 0.3s ease;
}

.card:hover {
    transform: none;
    background: rgba(160, 100, 210, 0.035);
    border-color: var(--accent-strong);
    box-shadow: none;
}

.card h2 {
    margin-bottom: 20px;
    font-size: 25px;
}

.card p {
    line-height: 1.8;
}

/* Let important sections use the full width */
#about,
#projects {
    grid-column: span 2;
}

/* Keep hobbies compact */
#hobbies {
    align-self: start;
    min-height: 0;
    height: fit-content;
}

/* Hide education from the main layout */
#education {
    display: none !important;
}

/* Responsive layout */
@media (max-width: 768px) {
    .cards {
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 20px 4%;
    }

    #about,
    #projects {
        grid-column: span 1;
    }

    .card {
        padding: 22px 8px;
    }
}

/* =====================================
   PORTFOLIO LAYOUT AND SPACING REFINEMENT
   Keep existing purple/lavender theme
===================================== */

/* Main page width */
main {
    max-width: 1250px;
    margin: 0 auto;
}

/* Hero section */
.hero {
    min-height: 380px;
    padding: 40px 6%;
    gap: 35px;
}

.intro {
    max-width: 620px;
}

.intro p {
    max-width: 510px;
}

.photo {
    width: 235px;
    height: 235px;
    margin-right: 3%;
}

/* Portfolio grid */
.cards {
    max-width: 1120px;
    margin: 0 auto;
    padding: 10px 2% 45px;

    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));

    column-gap: 26px;
    row-gap: 24px;

    align-items: start;
    grid-auto-flow: row;
}

/* Individual cards */
.card {
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: fit-content;

    padding: 24px 26px;
    margin: 0;

    /* Restore your original theme */
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 17px;
    box-shadow: var(--shadow);

    transition: transform 0.25s ease,
                border-color 0.25s ease,
                box-shadow 0.25s ease;
}

.card:hover {
    transform: translateY(-3px);
    border-color: var(--accent-strong);
    box-shadow: 0 10px 25px rgba(130, 70, 180, 0.13);
}

/* Consistent headings */
.card h2 {
    font-size: 22px;
    margin-bottom: 15px;
}

/* Comfortable text spacing */
.card p {
    line-height: 1.65;
}

/* Skills and hobbies */
.skills,
.hobby-list {
    gap: 9px;
}

.skills span,
.hobby-list span {
    padding: 8px 13px;
}

/* Project rows */
.project {
    padding: 13px 4px;
    margin: 0;
}

/* Certificate */
.certificate {
    padding: 12px;
    gap: 12px;
}

/* Contact spacing */
#contact p {
    margin-bottom: 10px;
}

#contact p:last-child {
    margin-bottom: 0;
}

/* Tablet */
@media (max-width: 1000px) {
    .hero {
        padding: 35px 4%;
    }

    .photo {
        width: 210px;
        height: 210px;
    }

    .cards {
        gap: 20px;
    }

    .card {
        padding: 21px;
    }
}

/* Mobile */
@media (max-width: 760px) {
    .hero {
        min-height: auto;
        padding: 35px 2%;
    }

    .photo {
        width: 185px;
        height: 185px;
        margin: 0;
    }

    .cards {
        grid-template-columns: 1fr;
        gap: 17px;
        padding: 8px 0 30px;
    }

    .card {
        padding: 21px;
    }
}
/* PROJECT POPUP SCROLL FIX */

.project-modal {
    overflow-y: auto;
    align-items: flex-start;
    padding: 30px 15px;
}

.project-modal .education-popup {
    margin: auto;
    max-height: 85vh;
    overflow-y: auto;
}
/* XOR PROJECT POPUP */

.project-modal[hidden] {
    display: none !important;
}

.project-modal:not([hidden]) {
    position: fixed;
    inset: 0;
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 22px;
    overflow-y: auto;
    background: rgba(0, 0, 0, 0.76);
    backdrop-filter: blur(8px);
}
