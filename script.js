// Données des cours
const coursData = [
    {
        id: 1,
        titre: "Introduction à la Bible",
        categorie: "bible",
        niveau: "Niveau 1",
        description: "Découvrez l'histoire et la structure de la Bible avec des perspectifs pratiques.",
        duree: "6 semaines"
    },
    {
        id: 2,
        titre: "Fondamentaux de la Foi",
        categorie: "bible",
        niveau: "Niveau 1",
        description: "Comprenez les principes essentiels de la foi chrétienne.",
        duree: "8 semaines"
    },
    {
        id: 3,
        titre: "Leadership dans le Ministère",
        categorie: "leadership",
        niveau: "Niveau 2",
        description: "Développez vos compétences de leader spirituel et managérial.",
        duree: "10 semaines"
    },
    {
        id: 4,
        titre: "Communication Efficace",
        categorie: "pratique",
        niveau: "Niveau 1",
        description: "Maîtrisez l'art de communiquer votre message avec clarté et impact.",
        duree: "5 semaines"
    },
    {
        id: 5,
        titre: "Étude Approfondie des Évangiles",
        categorie: "bible",
        niveau: "Niveau 2",
        description: "Une analyse détaillée des quatre Évangiles et leurs enseignements.",
        duree: "12 semaines"
    },
    {
        id: 6,
        titre: "Pastorale et Accompagnement",
        categorie: "leadership",
        niveau: "Niveau 2",
        description: "Apprenez à accompagner et soutenir les membres de votre communauté.",
        duree: "8 semaines"
    },
    {
        id: 7,
        titre: "Exégèse Biblique",
        categorie: "bible",
        niveau: "Niveau 3",
        description: "Techniques avancées d'analyse et d'interprétation biblique.",
        duree: "14 semaines"
    },
    {
        id: 8,
        titre: "Théologie Systématique",
        categorie: "bible",
        niveau: "Niveau 3",
        description: "Un étude cohérente de la théologie chrétienne.",
        duree: "16 semaines"
    },
    {
        id: 9,
        titre: "Gestion du Stress et Bien-être",
        categorie: "pratique",
        niveau: "Niveau 1",
        description: "Prenez soin de votre santé mentale et physique dans le ministère.",
        duree: "6 semaines"
    },
    {
        id: 10,
        titre: "Mentorat et Coaching Spirituel",
        categorie: "leadership",
        niveau: "Niveau 3",
        description: "Devenez mentor pour les autres et guidez-les dans leur croissance.",
        duree: "10 semaines"
    },
    {
        id: 11,
        titre: "Éthique du Ministère",
        categorie: "pratique",
        niveau: "Niveau 1",
        description: "Les principes éthiques essentiels pour servir avec intégrité.",
        duree: "5 semaines"
    },
    {
        id: 12,
        titre: "Histoire de l'Église",
        categorie: "bible",
        niveau: "Niveau 2",
        description: "Parcourez 2000 ans d'histoire ecclésiastique et de développement.",
        duree: "9 semaines"
    }
];

let filtreActif = 'all';

// Afficher les cours au chargement
document.addEventListener('DOMContentLoaded', function() {
    afficherCours('all');
    chargerStatistiques();
    setupFormHandlers();
});

// Fonction pour afficher les cours
function afficherCours(categorie, eventObj = null) {
    filtreActif = categorie;
    const coursGrid = document.getElementById('coursGrid');

    // Filtrer les cours
    const coursFiltres = categorie === 'all'
        ? coursData
        : coursData.filter(cours => cours.categorie === categorie);

    // Générer le HTML
    coursGrid.innerHTML = coursFiltres.map(cours => `
        <div class="cours-card" data-categorie="${cours.categorie}">
            <div class="cours-card-header">
                <h3>${cours.titre}</h3>
                <p>${cours.niveau}</p>
            </div>
            <div class="cours-card-body">
                <p>${cours.description}</p>
                <div class="cours-meta">
                    <span>📚 ${cours.duree}</span>
                    <span>${cours.categorie.charAt(0).toUpperCase() + cours.categorie.slice(1)}</span>
                </div>
                <button class="btn-secondary" onclick="inscrireCours(${cours.id})">
                    S'inscrire
                </button>
            </div>
        </div>
    `).join('');

    // Mettre à jour les filtres
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (eventObj && eventObj.target) {
        eventObj.target.classList.add('active');
    }
}

// Fonction pour filtrer les cours
function filterCours(categorie, eventObj) {
    afficherCours(categorie, eventObj);
}

// Fonction pour s'inscrire à un cours
function inscrireCours(coursId) {
    const cours = coursData.find(c => c.id === coursId);
    alert(`Vous êtes inscrit à: ${cours.titre}\n\nVotre inscription a été enregistrée.`);
    // En production, envoyer à Supabase
}

// Fonction pour sélectionner un niveau
function selectNiveau(niveau) {
    const niveaux = {
        1: "Fondamentaux du Ministère",
        2: "Formation Avancée",
        3: "Spécialisation"
    };

    document.querySelector('#programmes').scrollIntoView({ behavior: 'smooth' });
    alert(`Programme sélectionné: ${niveaux[niveau]}\n\nScrolinez vers le bas pour voir plus de détails et vous inscrire.`);
}

// Charger les statistiques
function chargerStatistiques() {
    // Simulation - en production ces données viendraient de Supabase
    document.getElementById('stat-students').textContent = Math.floor(Math.random() * 300) + 150;
    document.getElementById('stat-courses').textContent = coursData.length;
    document.getElementById('stat-programs').textContent = '3';
}

// Setup des formulaires
function setupFormHandlers() {
    // Formulaire d'inscription
    const inscriptionForm = document.getElementById('inscriptionForm');
    if (inscriptionForm) {
        inscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = {
                nom: this.nom.value,
                email: this.email.value,
                telephone: this.telephone.value,
                niveau: this.niveau.value,
                message: this.message.value
            };
            console.log('Inscription reçue:', formData);
            alert('Merci pour votre inscription! Nous vous contacterons bientôt.');
            this.reset();
            // En production, envoyer à Supabase
        });
    }

    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Merci pour votre message! Nous vous répondrons dans les 24 heures.');
            this.reset();
            // En production, envoyer à Supabase
        });
    }
}

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
