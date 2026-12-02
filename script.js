document.addEventListener('DOMContentLoaded', () => {

// Vos clés Back4app (à remplacer par les vôtres)
const BACK4APP_APP_ID = "IS7i5LVkD6zHWbLxEa0NL2nYcLgjp2lfOmWYBaI4";
const BACK4APP_JS_KEY = "cN6Ppw6DAQ2517ncfnZRoneb6wY7XIXG8D9jmBjE";

       // ==========================================
    // 1. GESTION DU FORMULAIRE DE SUIVI (Réel avec Back4app)
    // ==========================================
    const trackingForm = document.getElementById('trackingForm');
    const trackingInput = document.getElementById('trackingInput');
    const trackingResult = document.getElementById('trackingResult');

    if (trackingForm) {
        trackingForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            const trackingNumber = trackingInput.value.trim().toUpperCase();
            
            trackingResult.innerHTML = '<p style="color: var(--primary-blue); font-weight: bold; margin-top: 15px;">Recherche en cours...</p>';

            try {
                // On interroge la base de données Back4app
                const response = await fetch(`https://parseapi.back4app.com/classes/Shipment?where={"trackingNumber":"${trackingNumber}"}`, {
                    method: 'GET',
                    headers: {
                        'X-Parse-Application-Id': BACK4APP_APP_ID,
                        'X-Parse-Javascript-Key': BACK4APP_JS_KEY,
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();

                // Si un colis est trouvé
                                if (data.results && data.results.length > 0) {
                    const colis = data.results[0];
                    const date = new Date(colis.updatedAt).toLocaleDateString('fr-FR');
                    
                    // On détermine la couleur en fonction du statut
                    let statutColor = "var(--primary-blue)"; // Par défaut bleu
                    let bgColor = "#e3f2fd";
                    
                    if (colis.status.toLowerCase().includes('livré')) {
                        statutColor = "#2e7d32"; // Vert
                        bgColor = "#e8f5e9";
                    } else if (colis.status.toLowerCase().includes('transit')) {
                        statutColor = "var(--accent-orange)"; // Orange
                        bgColor = "#fff3e0";
                    }

                    trackingResult.innerHTML = `
                        <div style="margin-top: 20px; padding: 15px; background: ${bgColor}; border-left: 4px solid ${statutColor}; border-radius: 4px;">
                            <h4 style="color: ${statutColor}; margin-bottom: 5px;">Colis trouvé !</h4>
                            <p style="margin-bottom: 5px;"><strong>Statut :</strong> <span style="color: ${statutColor}; font-weight: bold;">${colis.status}</span></p>
                            <p style="margin-bottom: 5px;"><strong>Dernière position :</strong> ${colis.lastLocation}</p>
                            <p><strong>Dernière mise à jour :</strong> ${date}</p>
                        </div>
                    `;
                } else {
                    trackingResult.innerHTML = `
                        <div style="margin-top: 20px; padding: 15px; background: #ffebee; border-left: 4px solid #d32f2f; border-radius: 4px;">
                            <p style="color: #d32f2f; font-weight: bold;">Numéro de suivi introuvable. Veuillez vérifier et réessayer.</p>
                        </div>
                    `;
                }
            } catch (error) {
                console.error("Erreur de connexion à Back4app :", error);
                trackingResult.innerHTML = `
                    <div style="margin-top: 20px; padding: 15px; background: #ffebee; border-left: 4px solid #d32f2f; border-radius: 4px;">
                        <p style="color: #d32f2f; font-weight: bold;">Une erreur est survenue lors de la connexion au serveur. Veuillez réessayer plus tard.</p>
                    </div>
                `;
            }
        });
    }

    // ==========================================
    // 2. EFFET NAVBAR AU SCROLL
    // ==========================================
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
                navbar.style.padding = '10px 0';
            } else {
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                navbar.style.padding = '15px 0';
            }
        });
    }

    // ==========================================
    // 3. GESTION DU MENU MOBILE (HAMBURGER)
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // ==========================================
    // 4. GESTION DU FORMULAIRE DE CONTACT (Simulation)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Envoi en cours...';
            submitBtn.disabled = true;
            setTimeout(() => {
                alert('Merci ! Votre message a bien été envoyé.');
                contactForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }

    // ==========================================
    // 5. GESTION DYNAMIQUE DES ARTICLES (news.html -> article.html)
    // ==========================================
    const articleTitle = document.getElementById('articleTitle');
    
    // Si on est sur la page article.html
    if (articleTitle) {
        // On récupère l'ID de l'article dans l'URL (ex: article.html?id=1)
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = urlParams.get('id');

                // Base de données des articles (Vous pouvez modifier les textes ici)
        const articles = {
            '1': {
                title: "Nouvelle liaison maritime directe vers l'Asie",
                date: "15 Novembre 2026",
                image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>JRF Transit est fier d'annoncer l'ouverture d'une nouvelle route maritime directe reliant le Port de Conakry aux principaux ports asiatiques.</p><p>Cette nouvelle liaison permet de réduire considérablement les délais de transit pour vos importations de marchandises depuis l'Asie. Nos clients pourront désormais bénéficier d'un service plus rapide et plus fiable.</p><p>Pour plus d'informations sur cette nouvelle route et nos tarifs, n'hésitez pas à nous contacter.</p>"
            },
            '2': {
                title: "Partenariat stratégique avec une compagnie aérienne",
                date: "10 Novembre 2026",
                image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Pour répondre à la demande croissante de livraisons express, nous avons signé un accord avec un transporteur aérien majeur.</p><p>Vos colis urgents et sensibles seront désormais acheminés encore plus rapidement vers l'Aéroport International de Conakry. Ce partenariat nous permet de garantir des délais de livraison optimaux pour vos marchandises prioritaires.</p><p>Cette collaboration renforce notre capacité à gérer les expéditions de dernière minute et les produits à haute valeur ajoutée.</p>"
            },
            '3': {
                title: "Modernisation de nos entrepôts à Conakry",
                date: "05 Novembre 2026",
                image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>La sécurité de vos marchandises est notre priorité absolue. C'est pourquoi nous avons investi dans de nouveaux équipements de surveillance et de gestion pour notre entrepôt principal à Conakry.</p><p>Ces améliorations nous permettent d'assurer une meilleure protection contre le vol et les intempéries, ainsi qu'une gestion plus efficace de vos flux logistiques.</p><p>Nos équipes sont formées aux dernières normes de sécurité pour vous garantir une tranquillité d'esprit totale.</p>"
            },
            '4': {
                title: "Comprendre le dédouanement en Guinée",
                date: "28 Octobre 2026",
                image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Le passage en douane est souvent perçu comme un casse-tête pour les importateurs. Dans cet article, nos experts vous expliquent les étapes clés et comment JRF Transit simplifie cette procédure pour vous.</p><p>De la déclaration en détail à la mainlevée, nous vous accompagnons à chaque étape. Notre connaissance des réglementations locales et notre réseau de partenaires nous permettent d'anticiper les problèmes et d'éviter les retards coûteux.</p><p>Faites confiance à notre expertise pour un dédouanement rapide et transparent.</p>"
            },
            '5': {
                title: "Extension de notre réseau routier en Guinée",
                date: "20 Octobre 2026",
                image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>JRF Transit dessert désormais de nouvelles préfectures à l'intérieur du pays. Nous étendons notre flotte de camions pour assurer une livraison du dernier kilomètre fiable et sécurisée, même dans les zones les plus reculées.</p><p>Que vous soyez à Kindia, Labé ou Kankan, nos équipes sont prêtes à réceptionner et livrer vos marchandises dans les meilleurs délais.</p><p>Notre objectif est de désenclaver les régions et de faciliter le commerce local.</p>"
            },
            '6': {
                title: "JRF Transit fête ses 1 an !",
                date: "12 Octobre 2026",
                image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Il y a un an, nous lancions JRF Transit avec une promesse : changer la donne en matière de logistique en Guinée. Aujourd'hui, nous célébrons des centaines de clients satisfaits et des milliers de colis livrés.</p><p>Cette première année a été riche en apprentissages et en défis relevés. Nous tenons à remercier chaleureusement tous nos clients pour leur confiance et nos partenaires pour leur soutien.</p><p>L'aventure ne fait que commencer !</p>"
            },
            '7': {
                title: "Paiement par Mobile Money désormais disponible",
                date: "05 Octobre 2026",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Pour faciliter vos transactions, nous acceptons désormais les paiements via Orange Money et MTN Mobile Money. Une solution simple, rapide et sécurisée pour régler vos prestations de transit et de logistique.</p><p>Fini les files d'attente à la banque ou les chèques compliqués. Depuis votre téléphone, vous pouvez valider vos paiements en quelques clics et recevoir une confirmation immédiate.</p><p>JRF Transit s'adapte à votre quotidien.</p>"
            },
            '8': {
                title: "Conseils : Bien emballer sa marchandise pour le transport",
                date: "25 Septembre 2026",
                image: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Un bon emballage est la première étape d'une expédition réussie. Découvrez les bonnes pratiques pour protéger vos biens durant le transport maritime, aérien et routier.</p><p>Utilisez des cartons de qualité, du ruban adhésif résistant et des matériaux de calage (papier bulle, mousse) pour éviter les mouvements. Pour les objets fragiles, n'hésitez pas à doubler l'emballage.</p><p>Nos experts sont également disponibles pour vous conseiller sur l'emballage adapté à votre type de marchandise.</p>"
            },
            '9': {
                title: "Rencontrez notre nouvelle équipe commerciale",
                date: "15 Septembre 2026",
                image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Pour mieux vous accompagner, nous avons agrandi notre équipe. De nouveaux visages sont là pour répondre à vos besoins et vous conseiller sur vos projets d'expédition.</p><p>Notre équipe commerciale est désormais composée de professionnels expérimentés, à l'écoute de vos besoins et capables de vous proposer des solutions sur mesure.</p><p>N'hésitez pas à les contacter pour un devis ou une simple question.</p>"
            },
            '10': {
                title: "Le fret maritime face aux défis climatiques",
                date: "01 Septembre 2026",
                image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                body: "<p>Le transport maritime est de plus en plus impacté par les conditions météorologiques extrêmes. Découvrez comment JRF Transit anticipe ces défis pour garantir la sécurité de vos conteneurs.</p><p>Nous suivons de près les prévisions météorologiques et travaillons en étroite collaboration avec les capitaines de navires pour ajuster les itinéraires si nécessaire. La sécurité de vos marchandises reste notre priorité, même face aux imprévus.</p><p>Grâce à notre veille constante, nous minimisons les risques de retard et de dommage.</p>"
            }
        };

        // Si l'article existe dans notre base
        if (articles[articleId]) {
            document.getElementById('articleTitle').innerText = articles[articleId].title;
            document.getElementById('articleDate').innerText = articles[articleId].date;
            document.getElementById('articleImage').src = articles[articleId].image;
            document.getElementById('articleBody').innerHTML = articles[articleId].body;
        } else {
            // Si l'ID n'est pas trouvé
            document.getElementById('articleTitle').innerText = "Article introuvable";
            document.getElementById('articleBody').innerHTML = "<p>Désolé, cet article n'existe pas ou a été supprimé.</p>";
        }
    }
});

    // ==========================================
    // 6. GESTION DE LA GALERIE (Filtres et Lightbox)
    // ==========================================
    
    // On vérifie si on est sur la page galerie
    const galleryGrid = document.querySelector('.gallery-grid');
    
    if (galleryGrid) {
        // --- PARTIE FILTRES ---
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // 1. Enlever la classe "active" de tous les boutons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // 2. Ajouter la classe "active" au bouton cliqué
                button.classList.add('active');

                // 3. Récupérer la catégorie à afficher
                const filterValue = button.getAttribute('data-filter');

                // 4. Afficher ou cacher les images
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });

        // --- PARTIE LIGHTBOX (Agrandir l'image) ---
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const closeLightbox = document.querySelector('.close-lightbox');

        // Quand on clique sur une image
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').src;
                lightboxImg.src = imgSrc;
                lightbox.classList.add('active');
            });
        });

        // Quand on clique sur la croix pour fermer
        if (closeLightbox) {
            closeLightbox.addEventListener('click', () => {
                lightbox.classList.remove('active');
            });
        }

        // Quand on clique n'importe où sur le fond noir pour fermer
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                }
            });
        }
    }

