# 🎓 École de Ministère - Site Web & Application

Plateforme complète pour la gestion d'une école de ministère avec site public, espace étudiant et panneau administrateur.

## 📋 Structure du Projet

```
ecole-de-ministere/
├── index.html              # Site public (7 sections)
├── styles.css              # Design global (bleu royal, blanc, or)
├── script.js               # Logique interactive
│
├── student/
│   ├── index.html          # Page de connexion/inscription
│   └── dashboard.html      # Tableau de bord étudiant
│
├── admin/
│   └── index.html          # Panneau d'administration
│
├── supabase-schema.sql     # Script de création BD
│
└── wave-integration.js     # Intégration paiements Wave
```

## 🎨 Design & Couleurs

- **Bleu Royal**: `#1a3a6d`
- **Bleu Clair**: `#2d5aa8`
- **Blanc**: `#ffffff`
- **Or**: `#d4af37`
- **Typographie**: Cinzel (titres), Lato (corps)

## 📑 Pages du Site Publique

### 1. **Accueil** (Hero Section)
- Statistiques en temps réel (étudiants, cours, niveaux)
- CTA principal "S'inscrire Maintenant"

### 2. **Vision**
- 3 cartes: Mission, Valeurs, Croissance

### 3. **Programmes** (3 Niveaux)
- Niveau 1: Fondamentaux du Ministère
- Niveau 2: Formation Avancée
- Niveau 3: Spécialisation

### 4. **Cours**
- Filtrage par catégorie (Bible, Leadership, Pratique)
- Cartes avec titre, description, durée
- Boutons d'inscription

### 5. **Inscription**
- Formulaire complet (nom, email, téléphone, niveau, message)
- Intégration Supabase

### 6. **Actualités**
- 3 articles exemple avec dates
- Lien "Lire plus"

### 7. **Contact**
- Coordonnées (adresse, téléphone, email)
- Formulaire de contact

## 👤 Espace Étudiant

### Pages:
1. **page login** (`student/index.html`)
   - Onglets Connexion/Inscription
   - Authentification Supabase

2. **dashboard** (`student/dashboard.html`)
   - Mes Cours avec progression
   - Ressources (gratuites & payantes)
   - Gestion des Paiements
   - Profil Personnel

### Fonctionnalités:
- 📚 Accès à 7 cours inscrits
- 📁 Téléchargement unique de ressources payantes
- 💳 Multiple méthodes de paiement (Wave, Virement, Mobile Money)
- 📊 Progression des cours
- 📜 Certificats gagnés

## 🔧 Panneau Admin

### Sections:
1. **📊 Tableau de Bord** - Statistiques et activité
2. **👥 Étudiants** - CRUD complet
3. **📚 Cours** - Ajouter, éditer, supprimer cours
4. **💳 Paiements** - Valider/rejeter paiements Wave
5. **✉️ Messages** - Messagerie avec étudiants
6. **⚙️ Paramètres** - Coordonnées école, tarifs, numéro Wave

## 💾 Base de Données Supabase

### Tables principales:
- **users** - Authentification (admin, teachers, students)
- **students** - Profil étudiant (niveau, progression, certificats)
- **courses** - Cours avec catégories et contenu
- **enrollments** - Inscriptions (progression par cours)
- **resources** - Vidéos, PDF, documents (gratuits/payants)
- **payments** - Historique paiements avec statut
- **announcements** - Actualités du site
- **messages** - Messagerie interne

### Installation:
1. Créer un compte [Supabase](https://supabase.com)
2. Créer un nouveau projet
3. Copier le contenu de `supabase-schema.sql` dans l'éditeur SQL
4. Exécuter le script complet

## 💳 Intégration Wave

### Configuration:
1. Créer compte [Wave](https://wave.com)
2. Obtenir le numéro Wave merchant
3. Mettre à jour les coordonnées dans le panneau admin

### Workflow Paiement:
```
Étudiant envoie 50,000 FCFA au numéro Wave
        ↓
Étudiant télécharge la capture d'écran
        ↓
Étudiant soumet la preuve sur le dashboard
        ↓
Admin valide/rejette le paiement
        ↓
Accès automatique débloqué si validé
```

### Code d'Intégration:
```javascript
// Envoyer une notification intégrée
sendWaveNotification({
    studentEmail: 'student@email.com',
    amount: 50000,
    purpose: 'Subscription mensuelle'
});

// Valider un paiement
validatePayment({
    paymentId: 'uuid',
    adminId: 'uuid',
    status: 'completed'
});
```

## 🚀 Déploiement

### Frontend (Site + Dashboard + Admin):
1. Déployer sur **Vercel** ou **Netlify**
```bash
git push origin main
```

### Backend (Base de Données):
- Utilisez **Supabase** (serverless)
- Aucun serveur à gérer

### Authentification:
- Supabase Auth (emails + mots de passe)
- Intégration automatique

## 📝 Personnalisation

### Textes à modifier:
- `index.html` - Contenu public
- `admin/index.html` - Paramètres avec coordonnées
- `student/dashboard.html` - Tarifs et infos paiement

### Images & Logos:
- Remplacer l'icône ⛪ par votre logo
- Ajouter des images dans les sections

### Couleurs:
- Modifier `:root` dans `styles.css`

## 🔐 Sécurité

- ✓ Mots de passe hashés (Supabase)
- ✓ Authentification JWT
- ✓ RLS (Row Level Security) Supabase
- ✓ HTTPS obligatoire
- ✓ Validation côté serveur des paiements

## 📞 Support et Modifications

Le site est complètement fonctionnel avec données d'exemple. Vous pouvez:

1. **Modifier les textes** - Tous les contenus sont dans les fichiers HTML
2. **Changer les couleurs** - Variables CSS dans `styles.css`
3. **Ajouter des cours** - Via le panneau admin
4. **Gérer les paiements** - Dashboard paiements
5. **Ajouter des ressources** - Uploader sur Supabase Storage

## 📱 Responsive Design

Tous les pages sont 100% responsive:
- ✓ Desktop (1920px+)
- ✓ Tablet (768px - 1024px)
- ✓ Mobile (320px - 767px)

## 🎯 Prochaines Étapes

1. [ ] Configurer Supabase
2. [ ] Ajouter votre logo
3. [ ] Personnaliser les textes
4. [ ] Tester les formulaires
5. [ ] Intégrer Wave API
6. [ ] Déployer sur Vercel/Netlify
7. [ ] Mettre en ligne

---

**Fait avec ❤️ pour l'École de Ministère**

Besoin d'aide? Contactez: contact@ecoleministeree.cm
