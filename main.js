
/* =========================================
   ODIWEB TECH SOLUTIONS
   MAIN.JS
   Gestion des interactions du site
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MENU MOBILE
    ===================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("active");

            const isOpen = navbar.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            // Changer l'icône du menu
            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-times", isOpen);
            }

        });

        // Fermer le menu après un clic sur un lien
        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            });

        });

        // Fermer le menu si on clique à l'extérieur
        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navbar.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            }

        });

    }


    /* =====================================
       2. MENU DE LANGUE
    ===================================== */

    const languageToggle = document.getElementById("language-toggle");
    const languageMenu = document.getElementById("language-menu");

    if (languageToggle && languageMenu) {

        languageToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            languageMenu.classList.toggle("active");

            const isOpen = languageMenu.classList.contains("active");

            languageToggle.setAttribute("aria-expanded", isOpen);

        });

        // Fermer le menu en cliquant ailleurs
        document.addEventListener("click", function (event) {

            if (
                !languageMenu.contains(event.target) &&
                !languageToggle.contains(event.target)
            ) {

                languageMenu.classList.remove("active");

                languageToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =====================================
       3. FAQ : QUESTIONS / RÉPONSES
    ===================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("active");

            // Fermer toutes les autres questions
            faqItems.forEach(otherItem => {

                otherItem.classList.remove("active");

                const otherQuestion =
                    otherItem.querySelector(".faq-question");

                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }

            });

            // Ouvrir la question sélectionnée
            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    /* =====================================
       4. ANNÉE AUTOMATIQUE DU FOOTER
    ===================================== */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================
       5. BOUTON RETOUR EN HAUT
    ===================================== */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       6. EFFET SUR LE HEADER
    ===================================== */

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    /* =====================================
       7. FERMER LES MENUS AU REDIMENSIONNEMENT
    ===================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {

            if (navbar) {
                navbar.classList.remove("active");
            }

            if (menuToggle) {

                menuToggle.setAttribute("aria-expanded", "false");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }

            }

        }

    });


    /* =====================================
       8. ANIMATION DES LIENS INTERNES
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================
       9. INITIALISATION
    ===================================== */

    console.log("ODIWEB TECH SOLUTIONS : site initialisé avec succès.");

});

/* =========================================
   FIN DU FICHIER MAIN.JS
========================================= */
