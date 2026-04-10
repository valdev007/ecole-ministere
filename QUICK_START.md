# 🚀 DÉMARRAGE RAPIDE - École de Ministère

**Vous avez maintenant un projet COMPLET et FONCTIONNEL!** ✨

## 📦 Fichiers Créés (10 fichiers)

```
✓ index.html                  - Site public avec 7 sections
✓ styles.css                  - Design complet (bleu/or/blanc)
✓ script.js                   - Logique interactive
✓ student/index.html          - Page login/inscription
✓ student/dashboard.html      - Tableau de bord étudiant
✓ admin/index.html            - Panneau d'administration
✓ supabase-schema.sql         - Script BD complet (11 tables)
✓ wave-integration.js         - Intégration paiements Wave
✓ config.js                   - Configuration (à créer)
✓ package.json                - Dépendances Node.js
✓ .env.example                - Variables d'environnement
✓ .gitignore                  - Fichiers à ne pas committer
✓ README.md                   - Documentation complète
✓ INSTALLATION.md             - Guide d'installation détaillé
✓ QUICK_START.md              - Ce fichier
```

---

## ⚡ TOP 5 ÉTAPES POUR LANCER

### 1️⃣ **SUPABASE SETUP** (15 min)
```
1. Créer compte: https://supabase.com
2. Créer nouveau projet
3. Copier supabase-schema.sql dans SQL Editor
4. Exécuter le script
5. Noter: Project URL + Anon Key
```

### 2️⃣ **CONFIGURATION** (5 min)
```
1. Créer config.js à la racine
2. Remplir SUPABASE_CONFIG avec vos clés
3. Remplir WAVE_CONFIG avec votre numéro Wave
4. Remplir SCHOOL_CONFIG avec vos infos
```

### 3️⃣ **PERSONNALISATION** (20 min)
```
1. Ouvrir index.html
2. Remplacer les textes d'exemple
3. Ajouter votre logo (remplacer ⛪)
4. Modifier les couleurs si besoin (styles.css)
```

### 4️⃣ **TESTER LOCALEMENT** (10 min)
```
1. Ouvrir index.html dans le navigateur
2. Tester les formulaires
3. Tester login/inscription (student/)
4. Tester admin (admin/)
```

### 5️⃣ **DÉPLOYER** (10 min)
```
1. Créer GitHub repo
2. Pusher le code
3. Connecter à Vercel
4. C'est en ligne! 🎉
```

**Total: ~60 minutes pour un site complet!**

---

## 🎯 APRÈS LE LANCEMENT

### À Faire dans l'Admin:
- [ ] Ajouter vos 3+ cours réels
- [ ] Ajouter des ressources (vidéos, PDF)
- [ ] Ajouter des actualités
- [ ] Tester un paiement test avec Wave

### À Faire sur le Site:
- [ ] Mettre vos vraies coordonnées
- [ ] Ajouter votre logo/image
- [ ] Mettre à jour la FAQ
- [ ] Ajouter des témoignages (optionnel)

### À Faire en Sécurité:
- [ ] Activez HTTPS (automatique sur Vercel)
- [ ] Configurez les emails (SendGrid/Mailgun)
- [ ] Testez les RLS Supabase
- [ ] Sauvegardez votre BD régulièrement

---

## 🧪 DONNÉES DE TEST

### Admin Login:
```
Email: admin@ecoleministeree.cm
Password: (à définir dans Supabase)
```

### Student Exemple:
```
Nom: Jean Dupont
Email: jean.dupont@email.com
Niveau: 2
Status: Actif
```

### Test Payment Wave:
```
Student: Jean Dupont
Amount: 50,000 FCFA
Reference: ECM20260409ABC123
Status: Pending (en attente de preuve)
```

---

## 💡 ASTUCES IMPORTANTES

### Modification du Design:
Tous les styles sont dans `styles.css`. Libre de modifier!

### Ajouter un Cours:
1. Allez dans Admin → Cours
2. Cliquez "+ Ajouter"
3. Remplissez les infos
4. Les étudiants le verront immédiatement

### Accepter un Paiement:
1. Étudiant envoie via Wave
2. Admin reçoit notification
3. Admin demande la capture d'écran
4. Admin clique "Valider"
5. Accès débloqué automatiquement! ✓

### Télécharger une Ressource:
1. Uploadez le fichier sur Supabase Storage
2. Copiez le URL public
3. Ajoutez dans "Ressources du Cours"
4. Étudiants peuvent télécharger une fois

---

## 📊 ARCHITECTURE RÉSUMÉE

```
                               ┌─────────────────┐
                               │  SUPABASE       │
                               │  - Auth         │
                               │  - BD (11 tables)
                               │  - Storage      │
                               └────────┬────────┘
                                        ▲
                  ┌─────────────────────┼─────────────────────┐
                  │                     │                     │
          ┌───────▼────────┐   ┌────────▼────────┐   ┌───────▼────────┐
          │   PUBLIC SITE   │   │  STUDENT AREA   │   │  ADMIN PANEL   │
          │  (index.html)   │   │ (student/*)     │   │  (admin/)      │
          │  - 7 sections   │   │ - Dashboard     │   │  - Stats       │
          │  - Info         │   │ - Cours         │   │  - Gestion     │
          │  - Contact      │   │ - Ressources    │   │  - Paiements   │
          └─────────────────┘   │ - Paiements     │   └────────────────┘
                                └─────────────────┘
                                        ▲
                                        │
                               ┌────────▼────────┐
                               │  WAVE MONEY     │
                               │  - Paiements    │
                               │  - Webhooks     │
                               └─────────────────┘
```

---

## ❓ FAQ RAPIDE

**Q: Combien ça coûte?**
R: Gratuit! Supabase a un tier gratuit généreux. Vercel aussi.

**Q: Puis-je l'utiliser hors-ligne?**
R: Non, il faut Internet (pour Supabase). Vous pouvez créer une version locale plus tard.

**Q: Comment ajouter plus de niveaux?**
R: Modifiez le nombre de `programme-card` dans index.html et ajoutez les niveaux dans Supabase.

**Q: Comment les paiements sont vérifiés?**
R: L'admin reçoit une notification, demande une capture d'écran, puis valide dans le panneau.

**Q: Peut-on avoir plusieurs admins?**
R: Oui! Ajoutez d'autres utilisateurs avec le rôle 'admin' dans Supabase.

**Q: Les vidéos peuvent être directement uploadées?**
R: Utilisez Supabase Storage ou YouTube embédé (plus simple).

---

## 🆘 PROBLÈMES COURANTS

| Problème | Solution |
|----------|----------|
| Page blanche au lancement | Vérifiez que tous les fichiers sont au bon endroit |
| Formulaires ne se soumettent pas | Vérifiez la console (F12) pour les erreurs |
| Supabase ne répond pas | Vérifiez votre URL et clés API dans config.js |
| Wave ne fonctionne pas | Vérifiez que le numéro Wave est correct |
| Pas de styles au déploiement | Vérifiez les chemins en `.css` (changer `styles.css` en `/styles.css`) |

---

## 📞 CONTACTS & RESSOURCES

- 📚 **Supabase Docs**: https://supabase.com/docs
- 🚀 **Vercel Docs**: https://vercel.com/docs
- 📱 **Wave API**: https://wave.com/docs
- 💬 **Supabase Discord**: https://discord.supabase.io
- 🎓 **MDN Web Docs**: https://developer.mozilla.org

---

## ✅ CHECKLIST AVANT LE LANCEMENT

- [ ] Supabase BD créée et testée
- [ ] Config.js créé et rempli
- [ ] Textes personnalisés
- [ ] Couleurs personnalisées (optionnel)
- [ ] Logo ajouté
- [ ] Coordonnées à jour (adresse, téléphone, email)
- [ ] Coursés ajoutés
- [ ] Numéro Wave configuré
- [ ] Tests locaux OK
- [ ] Code pushé sur GitHub
- [ ] Vercel connectée
- [ ] HTTPS vérifié
- [ ] Domaine personnalisé (optionnel)
- [ ] Emails de bienvenue configurés

---

## 🎓 C'EST PRÊT! 🎉

Vous avez maintenant:
- ✅ Site public professionnel (7 sections)
- ✅ Espace étudiant complet
- ✅ Panneau administrateur
- ✅ Authentification sécurisée
- ✅ Base de données (Supabase)
- ✅ Paiements (Wave)
- ✅ Déploiement (Vercel)

### Prochaines étapes:
1. Remplir votre contenu
2. Tester tout
3. Lancer! 🚀
4. Promouvoir sur les réseaux
5. Accueillir vos premiers étudiants! 👥

---

**Questions? Vérifiez INSTALLATION.md pour plus de détails.**

**Bon apprentissage! 📚✨**
