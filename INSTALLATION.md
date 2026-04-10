# 📋 GUIDE DE CONFIGURATION & INSTALLATION

## ÉTAPE 1: Préparer Supabase

### 1.1 Créer un compte Supabase

1. Allez sur [https://supabase.com](https://supabase.com)
2. Cliquez sur "Start your project"
3. Inscrivez-vous avec email ou GitHub
4. Créez un nouveau projet

### 1.2 Configurer la base de données

1. Allez dans SQL Editor
2. Créez une nouvelle requête
3. Copier le contenu ENTIER de `supabase-schema.sql`
4. Collez dans l'éditeur SQL Supabase
5. Cliquez sur "Run" pour exécuter le script

### 1.3 Obtenir vos clés API

1. Allez dans Settings → API
2. Notez votre **Anon Key** et **Service Key**
3. Notez votre **Project URL**

### 1.4 Activer l'authentification

1. Allez dans Authentication → Settings
2. Activez "Email" sous Auth Providers
3. Configurez les emails de confirmation (optionnel)

---

## ÉTAPE 2: Configurer l'application

### 2.1 Create configuration file

Create a `config.js` file at the root:

```javascript
// config.js
const SUPABASE_CONFIG = {
    URL: 'https://YOUR_PROJECT_ID.supabase.co',
    ANON_KEY: 'YOUR_ANON_KEY_HERE',
    SERVICE_KEY: 'YOUR_SERVICE_KEY_HERE'
};

// Wave Configuration
const WAVE_CONFIG = {
    MERCHANT_PHONE: '+237 YOUR_PHONE_NUMBER',
    MERCHANT_NAME: 'École de Ministère',
    ENVIRONMENT: 'production'
};

// School Configuration
const SCHOOL_CONFIG = {
    name: 'École de Ministère',
    email: 'contact@ecoleministeree.cm',
    phone: '+237 XXX XXX XXX',
    address: 'Douala, Cameroun',
    monthlyPrice: 50000, // FCFA
    facebook: 'https://facebook.com/votre_page',
    instagram: 'https://instagram.com/votre_page'
};
```

### 2.2 Intégrer Supabase dans HTML

Ajoutez dans le `<head>` de vos fichiers HTML:

```html
<!-- Supabase Client -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<!-- Configuration -->
<script src="config.js"></script>

<!-- Supabase Auth Helper -->
<script>
const { createClient } = supabase;
const supabaseClient = createClient(
    SUPABASE_CONFIG.URL,
    SUPABASE_CONFIG.ANON_KEY
);
</script>
```

---

## ÉTAPE 3: Authentification

### 3.1 Inscription étudiant

```javascript
async function registerStudent(email, password, fullName, phone) {
    // Créer l'utilisateur avec Supabase Auth
    const { data, error } = await supabaseClient
        .auth
        .signUp({
            email,
            password,
            options: {
                data: { full_name: fullName, phone }
            }
        });

    if (error) {
        console.error('Erreur inscription:', error.message);
        return null;
    }

    // Créer le profil étudiant
    const { error: dbError } = await supabaseClient
        .from('students')
        .insert({
            user_id: data.user.id,
            level: 'Niveau 1',
            enrollment_date: new Date()
        });

    return data.user;
}
```

### 3.2 Connexion

```javascript
async function loginStudent(email, password) {
    const { data, error } = await supabaseClient
        .auth
        .signInWithPassword({ email, password });

    if (error) {
        console.error('Erreur connexion:', error.message);
        return null;
    }

    // Rediriger vers le dashboard
    window.location.href = 'student/dashboard.html';
    return data.session;
}
```

### 3.3 Vérifier la session

```javascript
async function checkSession() {
    const { data } = await supabaseClient.auth.getSession();

    if (!data.session) {
        // Rediriger vers login
        window.location.href = '/student/index.html';
        return null;
    }

    return data.session;
}
```

---

## ÉTAPE 4: Gestion des Cours

### 4.1 Récupérer les cours

```javascript
async function getCourses(level = null) {
    let query = supabaseClient
        .from('courses')
        .select('*, categories(name)');

    if (level) {
        query = query.eq('level', level);
    }

    const { data, error } = await query;

    if (error) console.error('Erreur:', error);
    return data;
}
```

### 4.2 S'inscrire à un cours

```javascript
async function enrollCourse(studentId, courseId) {
    const { data, error } = await supabaseClient
        .from('enrollments')
        .insert({
            student_id: studentId,
            course_id: courseId,
            enrollment_date: new Date(),
            status: 'active'
        });

    if (error) console.error('Erreur:', error);
    return data;
}
```

---

## ÉTAPE 5: Gestion des Paiements

### 5.1 Créer un paiement

```javascript
async function createPayment(studentId, amount, method = 'wave') {
    const { data, error } = await supabaseClient
        .from('payments')
        .insert({
            student_id: studentId,
            amount,
            payment_method: method,
            status: 'pending',
            created_at: new Date()
        });

    if (error) console.error('Erreur:', error);
    return data;
}
```

### 5.2 Valider un paiement (Admin)

```javascript
async function validatePayment(paymentId, adminId) {
    const { data, error } = await supabaseClient
        .from('payments')
        .update({
            status: 'completed',
            validated_at: new Date(),
            validated_by_admin_id: adminId
        })
        .eq('id', paymentId);

    if (error) console.error('Erreur:', error);

    // Activer l'accès étudiant
    const payment = data[0];
    await activateStudentSubscription(payment.student_id);

    return data;
}

async function activateStudentSubscription(studentId) {
    const expirationDate = new Date();
    expirationDate.setMonth(expirationDate.getMonth() + 1);

    const { error } = await supabaseClient
        .from('students')
        .update({
            subscription_status: 'active',
            subscription_end_date: expirationDate
        })
        .eq('id', studentId);

    if (error) console.error('Erreur:', error);
}
```

---

## ÉTAPE 6: Personnalisation du Site

### 6.1 Mettre à jour les coordonnées

Dans `admin/index.html`, mettez à jour les paramètres:

```javascript
// Remplacer les valeurs dans le formulaire Paramètres
{
    name: 'École de Ministère',
    email: 'votre_email@domaine.cm',
    phone: '+237 votre_numero',
    address: 'Votre adresse',
    monthlyPrice: 50000,
    waveNumber: '+237 votre_numero_wave'
}
```

### 6.2 Ajouter vos cours

1. Allez dans Admin → Cours
2. Cliquez sur "+ Ajouter un Cours"
3. Remplissez les informations

### 6.3 Ajouter du contenu

Modifiez le texte directement dans les fichiers HTML:

```html
<!-- index.html -->
<!-- Section Vision -->
<div class="vision-card">
    <h3>🎯 Mission</h3>
    <p>REMPLACER CE TEXTE PAR VOTRE MISSION</p>
</div>
```

---

## ÉTAPE 7: Déploiement

### 7.1 Sur Vercel (Recommandé)

1. Puchez votre code sur GitHub
2. Allez sur [https://vercel.com](https://vercel.com)
3. Importez votre repo GitHub
4. Vercel déploiera automatiquement

### 7.2 Sur Netlify

1. Pushez sur GitHub
2. Allez sur [https://netlify.com](https://netlify.com)
3. Connectez votre repo
4. Netlify va déployer

### 7.3 Domaine personnalisé

1. Achetez un domaine (.cm, .fr, etc.)
2. Dans Vercel/Netlify, allez dans Domains
3. Ajoutez votre domaine
4. Suivez les instructions DNS

---

## ÉTAPE 8: Configuration Wave API (Avancé)

### 8.1 Créer un compte merchant Wave

1. Allez sur [https://wave.com](https://wave.com)
2. Inscrivez-vous en tant que commerçant
3. Complétez votre profil
4. Activez les paiements

### 8.2 Intégrer l'API Wave

```javascript
// Dans wave-integration.js
const WAVE_CONFIG = {
    MERCHANT_PHONE: '+237 votre_numero_wave',
    MERCHANT_NAME: 'École de Ministère',
    API_URL: 'https://api.wave.com/v1',
    API_KEY: 'votre_api_key'
};

// Utiliser WavePaymentManager
const waveManager = new WavePaymentManager(WAVE_CONFIG);
```

### 8.3 Webhooks Wave (pour les notifications)

```javascript
// Backend (Node.js)
app.post('/wave-webhook', (req, res) => {
    const { transactionId, status, amount } = req.body;

    if (status === 'completed') {
        // Mettre à jour le paiement dans Supabase
        updatePaymentStatus(transactionId, 'completed');

        // Activer l'accès étudiant
        activateStudentAccess(transactionId);
    }

    res.json({ success: true });
});
```

---

## CHECKLIST DE LANCEMENT

- [ ] Compte Supabase créé et configuré
- [ ] Clés API notiées
- [ ] Base de données créée (script SQL exécuté)
- [ ] Authentification Supabase activée
- [ ] fichier `config.js` créé et personnalisé
- [ ] Coordonnées de l'école mises à jour
- [ ] Courses ajoutées dans la BD
- [ ] Numéro Wave configuré
- [ ] Code pushé sur GitHub
- [ ] Déployé sur Vercel/Netlify
- [ ] Tests de login/inscription
- [ ] Tests de paiement (sandbox mode)
- [ ] Domaine personnalisé configuré
- [ ] Certificat HTTPS activé
- [ ] Analytics (Google Analytics) configuré

---

## TROUBLESHOOTING

### "Erreur de connexion Supabase"

- Vérifiez votre Anon Key et URL
- Assurez-vous que les CORS sont autorisés dans Supabase

### "Les formulaires ne se sauvegardent pas"

- Vérifiez qu'aucune erreur dans la console (F12)
- Vérifiez que les tables Supabase existent

### "Paiement Wave ne fonctionne pas"

- Vérifiez que le numéro Wave est correct
- En développement, utilisez le mode sandbox

### "Page 404 après le déploiement"

- Vérifiez que tous les fichiers ont été pushés
- Vérifiez que les chemins relatifs sont corrects
- Utilisez des chemins absolus pour le déploiement

---

## SUPPORT

Pour toute question, consultez:
  📚 Documentation Supabase: [https://supabase.com/docs](https://supabase.com/docs)
  📱 Documentation Wave: [https://wave.com/documentation](https://wave.com/documentation)
  🚀 Documentation Vercel: [https://vercel.com/docs](https://vercel.com/docs)

---

Vous êtes prêt à lancer votre école! 🎓**
