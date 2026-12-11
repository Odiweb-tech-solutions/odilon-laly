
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


 // ======================================
 // FORMULAIRE ODIWEB - GENERATION PDF
 // ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Vérifier jsPDF
        if (!window.jspdf) {
            alert("La bibliothèque PDF n'est pas chargée. Vérifiez votre connexion.");
            return;
        }

        // Récupérer les informations
        const nom = document.getElementById("client-name").value.trim();
        const email = document.getElementById("client-email").value.trim();
        const telephone = document.getElementById("client-phone").value.trim();
        const service = document.getElementById("client-service").value;
        const budget = document.getElementById("client-budget").value || "Non précisé";
        const message = document.getElementById("client-message").value.trim();

        // Créer le PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF();

        // EN-TÊTE
        pdf.setFillColor(16, 24, 40);
        pdf.rect(0, 0, 210, 35, "F");

        pdf.setTextColor(214, 165, 43);
        pdf.setFontSize(20);
        pdf.text("ODIWEB TECH SOLUTIONS", 15, 17);

        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(10);
        pdf.text("FICHE DE DEMANDE DE SERVICE", 15, 27);

        // INFORMATIONS CLIENT
        pdf.setTextColor(30, 30, 30);
        pdf.setFontSize(12);

        let y = 50;

        pdf.setFont(undefined, "bold");
        pdf.text("INFORMATIONS DU CLIENT", 15, y);
        y += 12;

        pdf.setFont(undefined, "normal");

        const lignes = [
            ["Nom complet", nom],
            ["Adresse e-mail", email],
            ["Téléphone WhatsApp", telephone],
            ["Service demandé", service],
            ["Budget estimé", budget]
        ];

        lignes.forEach(([titre, valeur]) => {

            pdf.setFont(undefined, "bold");
            pdf.text(titre + " :", 15, y);

            pdf.setFont(undefined, "normal");

            const texte = pdf.splitTextToSize(valeur, 115);
            pdf.text(texte, 75, y);

            y += Math.max(9, texte.length * 6);
        });

        // DESCRIPTION DU PROJET
        y += 8;

        pdf.setFont(undefined, "bold");
        pdf.text("DESCRIPTION DU PROJET", 15, y);
        y += 10;

        pdf.setFont(undefined, "normal");

        const description = pdf.splitTextToSize(message, 175);

        description.forEach(ligne => {

            if (y > 275) {
                pdf.addPage();
                y = 20;
            }

            pdf.text(ligne, 15, y);
            y += 7;
        });

        // PIED DE PAGE
        pdf.setFontSize(9);
        pdf.setTextColor(120, 120, 120);

        pdf.text(
            "ODIWEB TECH SOLUTIONS - Votre idée. Notre technologie.",
            15, 285
        );

        // NOM DU FICHIER
        const nomFichier = "Demande-ODIWEB-" +
            nom.replace(/[^a-zA-Z0-9]/g, "-") + ".pdf";

        // ======================================
        // ENREGISTRER LE PDF TEMPORAIREMENT
        // ======================================

        try {

            const pdfData = pdf.output("datauristring");

            sessionStorage.setItem("odiweb_pdf", pdfData);

            sessionStorage.setItem(
                "odiweb_pdf_name",
                nomFichier
            );

            // REDIRECTION VERS LA PAGE MERCI
            window.location.href = "merci.html";

        } catch (error) {

            console.error("Erreur PDF :", error);

            alert(
                "Impossible de préparer votre document PDF. " +
                "Veuillez réessayer."
            );

        }

    });

}
