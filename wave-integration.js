/**
 * INTÉGRATION WAVE MONEY
 * Gestion des paiements via Wave
 *
 * Documentation: https://wave.com/documentation
 */

// ============================================
// CONFIGURATION WAVE
// ============================================
const WAVE_CONFIG = {
    MERCHANT_PHONE: '+237 XXX XXX XXX', // À remplacer par votre numéro Wave
    MERCHANT_NAME: 'École de Ministère',
    ENVIRONMENT: 'production', // ou 'sandbox'
    API_URL: 'https://api.wave.com/v1',
    WEBHOOK_SECRET: 'your_webhook_secret_here'
};

// ============================================
// CLASS WAVE PAYMENT
// ============================================
class WavePaymentManager {
    constructor(config) {
        this.config = config;
        this.payments = [];
    }

    /**
     * Initier un paiement Wave
     * @param {Object} paymentData - Données du paiement
     */
    initializePayment(paymentData) {
        const {
            studentEmail,
            studentPhone,
            studentName,
            amount,
            currency = 'XAF',
            courses = [],
            reference = this.generateReference()
        } = paymentData;

        // Validation
        if (!studentEmail || !amount || !studentPhone) {
            console.error('Données manquantes pour initier le paiement');
            return false;
        }

        const payment = {
            id: this.generatePaymentId(),
            reference,
            studentEmail,
            studentPhone,
            studentName,
            amount,
            currency,
            courses,
            status: 'pending',
            paymentMethod: 'wave',
            description: `Inscription - ${courses.join(', ')}`,
            createdAt: new Date(),
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h d'expiration
            merchantNumber: this.config.MERCHANT_PHONE,
            merchantName: this.config.MERCHANT_NAME
        };

        // Sauvegarder le paiement
        this.payments.push(payment);
        localStorage.setItem(`wave_payment_${payment.id}`, JSON.stringify(payment));

        // Générer le message Wave
        this.generateWaveMessage(payment);

        return payment;
    }

    /**
     * Générer le message à envoyer à Wave
     * @param {Object} payment - Objet paiement
     */
    generateWaveMessage(payment) {
        const message = `
Bonjour,

Je souhaite m'inscrire à l'École de Ministère.

💰 Montant: ${payment.amount.toLocaleString('fr-FR')} ${payment.currency}
📚 Cours: ${payment.courses.join(', ')}
📧 Email: ${payment.studentEmail}
📱 Tél: ${payment.studentPhone}
🔖 Référence: ${payment.reference}

Merci`;

        return message;
    }

    /**
     * Envoyer instructions de paiement à l'étudiant
     * @param {Object} payment - Objet paiement
     */
    sendPaymentInstructions(payment) {
        const instructions = {
            title: '📱 Instructions de Paiement Wave',
            steps: [
                `1. Ouvrez votre application Wave`,
                `2. Cliquez sur "Envoyer de l'argent"`,
                `3. Saisissez le numéro: ${this.config.MERCHANT_PHONE}`,
                `4. Entrez le montant: ${payment.amount.toLocaleString('fr-FR')} FCFA`,
                `5. Sélectionnez votre portefeuille`,
                `6. Confirmez la transaction`,
                `7. Prenez une capture d'écran`,
                `8. Retournez sur le site et soumettez la preuve`
            ],
            reference: payment.reference,
            amount: payment.amount,
            merchantPhone: this.config.MERCHANT_PHONE,
            expiresAt: payment.expiresAt
        };

        // Afficher les instructions
        this.displayPaymentInstructions(instructions);

        // Envoyer par email
        this.sendEmailInstructions(payment.studentEmail, instructions);

        return instructions;
    }

    /**
     * Afficher les instructions à l'écran
     * @param {Object} instructions - Instructions
     */
    displayPaymentInstructions(instructions) {
        const modal = document.createElement('div');
        modal.className = 'wave-instructions-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;

        modal.innerHTML = `
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 10px;
                max-width: 500px;
                width: 90%;
            ">
                <h2 style="color: #1a3a6d; margin-bottom: 1rem;">${instructions.title}</h2>

                <div style="background: #f5f5f5; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <p><strong>Montant à envoyer:</strong> ${instructions.amount.toLocaleString('fr-FR')} FCFA</p>
                    <p><strong>Au numéro:</strong> <code style="background: #e0e0e0; padding: 0.5rem;">${instructions.merchantPhone}</code></p>
                    <p><strong>Référence:</strong> <code style="background: #e0e0e0; padding: 0.5rem;">${instructions.reference}</code></p>
                    <p><strong>Valide jusqu'à:</strong> ${new Date(instructions.expiresAt).toLocaleString('fr-FR')}</p>
                </div>

                <h4 style="color: #1a3a6d; margin: 1rem 0;">Étapes:</h4>
                <ol style="list-style: decimal; margin-left: 1.5rem;">
                    ${instructions.steps.map(step => `<li style="margin-bottom: 0.5rem;">${step}</li>`).join('')}
                </ol>

                <button onclick="this.parentElement.parentElement.remove()" style="
                    width: 100%;
                    padding: 0.75rem;
                    background: #d4af37;
                    color: #1a3a6d;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-weight: 600;
                    margin-top: 1rem;
                ">
                    J'ai compris, procéder au paiement
                </button>
            </div>
        `;

        document.body.appendChild(modal);
    }

    /**
     * Valider un paiement avec preuve
     * @param {Object} proofData - Données de preuve
     */
    validatePaymentWithProof(proofData) {
        const {
            paymentId,
            proofImageUrl,
            studentNotes = ''
        } = proofData;

        // Récupérer le paiement
        const paymentJSON = localStorage.getItem(`wave_payment_${paymentId}`);
        if (!paymentJSON) {
            console.error('Paiement non trouvé');
            return false;
        }

        const payment = JSON.parse(paymentJSON);

        // Mettre à jour le paiement
        payment.proofImageUrl = proofImageUrl;
        payment.studentNotes = studentNotes;
        payment.proofSubmittedAt = new Date();
        payment.status = 'proof_submitted';

        // Sauvegarder
        localStorage.setItem(`wave_payment_${paymentId}`, JSON.stringify(payment));

        // Notifier l'admin
        this.notifyAdminNewPayment(payment);

        return payment;
    }

    /**
     * Admin valide un paiement
     * @param {Object} validationData - Données de validation
     */
    approvePayment(validationData) {
        const {
            paymentId,
            adminId,
            adminNotes = ''
        } = validationData;

        const paymentJSON = localStorage.getItem(`wave_payment_${paymentId}`);
        if (!paymentJSON) return false;

        const payment = JSON.parse(paymentJSON);

        // Mettre à jour le statut
        payment.status = 'completed';
        payment.validatedAt = new Date();
        payment.validatedByAdminId = adminId;
        payment.adminNotes = adminNotes;

        // Sauvegarder
        localStorage.setItem(`wave_payment_${paymentId}`, JSON.stringify(payment));

        // Débloquer l'accès étudiant
        this.unlockStudentAccess(payment);

        // Envoyer confirmation
        this.sendConfirmationEmail(payment);

        return payment;
    }

    /**
     * Admin rejette un paiement
     * @param {Object} rejectionData - Données de rejet
     */
    rejectPayment(rejectionData) {
        const {
            paymentId,
            adminId,
            reason = ''
        } = rejectionData;

        const paymentJSON = localStorage.getItem(`wave_payment_${paymentId}`);
        if (!paymentJSON) return false;

        const payment = JSON.parse(paymentJSON);

        // Mettre à jour le statut
        payment.status = 'rejected';
        payment.rejectedAt = new Date();
        payment.rejectedByAdminId = adminId;
        payment.rejectionReason = reason;

        // Sauvegarder
        localStorage.setItem(`wave_payment_${paymentId}`, JSON.stringify(payment));

        // Notifier l'étudiant
        this.sendRejectionEmail(payment, reason);

        return payment;
    }

    /**
     * Débloquer l'accès pour un étudiant
     * @param {Object} payment - Objet paiement
     */
    unlockStudentAccess(payment) {
        const studentAccess = {
            studentEmail: payment.studentEmail,
            courses: payment.courses,
            accessGrantedAt: new Date(),
            accessExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 an
            paymentReference: payment.reference
        };

        localStorage.setItem(
            `student_access_${payment.studentEmail}`,
            JSON.stringify(studentAccess)
        );

        // Mettre à jour les inscriptions aux cours
        payment.courses.forEach(courseId => {
            const enrollmentKey = `enrollment_${payment.studentEmail}_${courseId}`;
            localStorage.setItem(enrollmentKey, JSON.stringify({
                courseId,
                studentEmail: payment.studentEmail,
                enrolledAt: new Date(),
                status: 'active'
            }));
        });

        console.log(`✓ Accès débloqué pour ${payment.studentEmail}`);
    }

    /**
     * Envoyer email de confirmation
     * @param {Object} payment - Objet paiement
     */
    sendConfirmationEmail(payment) {
        // En production, utiliser SendGrid, Mailgun, etc.
        const emailData = {
            to: payment.studentEmail,
            subject: 'Paiement confirmé - Accès débloqué! 🎉',
            body: `
Bonjour ${payment.studentName},

Votre paiement de ${payment.amount.toLocaleString('fr-FR')} FCFA a été validé avec succès!

✓ Accès accordé aux cours suivants:
${payment.courses.map(c => `  - ${c}`).join('\n')}

Vous pouvez maintenant accéder à votre espace étudiant:
https://ecole-de-ministoire.com/student/dashboard.html

Bon apprentissage! 📚

Cordialement,
L'équipe de l'École de Ministère
            `
        };

        console.log('Email de confirmation envoyé:', emailData);
        return emailData;
    }

    /**
     * Envoyer email de rejet
     * @param {Object} payment - Objet paiement
     * @param {String} reason - Raison du rejet
     */
    sendRejectionEmail(payment, reason) {
        const emailData = {
            to: payment.studentEmail,
            subject: 'Paiement en attente de vérification',
            body: `
Bonjour ${payment.studentName},

Nous avons reçu votre paiement, mais nous avons besoin de clarifier quelques points:

❌ Raison: ${reason}

Veuillez:
1. Vérifier que le montant exact a été envoyé
2. Renvoyer une capture d'écran claire
3. Contacter l'administrateur si vous avez des questions

Téléphone: +237 XXX XXX XXX
Email: contact@ecoleministeree.cm

Merci de votre compréhension.
            `
        };

        console.log('Email de rejet envoyé:', emailData);
        return emailData;
    }

    /**
     * Notifier l'admin d'un nouveau paiement
     * @param {Object} payment - Objet paiement
     */
    notifyAdminNewPayment(payment) {
        const notification = {
            type: 'new_payment',
            paymentId: payment.id,
            studentEmail: payment.studentEmail,
            amount: payment.amount,
            status: payment.status,
            createdAt: new Date()
        };

        // Sauvegarder la notification
        const notifications = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
        notifications.push(notification);
        localStorage.setItem('admin_notifications', JSON.stringify(notifications));

        console.log('Notification admin créée:', notification);
    }

    /**
     * Envoyer instructions par email
     * @param {String} email - Adresse email
     * @param {Object} instructions - Instructions
     */
    sendEmailInstructions(email, instructions) {
        // En production, utiliser SendGrid, Mailgun, etc.
        const emailData = {
            to: email,
            subject: 'Instructions de paiement - École de Ministère',
            body: `
Bonjour,

${instructions.steps.join('\n')}

Montant à envoyer: ${instructions.amount.toLocaleString('fr-FR')} FCFA
Numéro Wave: ${instructions.merchantPhone}
Référence: ${instructions.reference}
Valide jusqu'à: ${new Date(instructions.expiresAt).toLocaleString('fr-FR')}

Questions? Contactez: contact@ecoleministeree.cm
            `
        };

        console.log('Email envoyé:', emailData);
        return emailData;
    }

    /**
     * Générer un ID de paiement unique
     */
    generatePaymentId() {
        return 'WAVE_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Générer une référence unique
     */
    generateReference() {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substr(2, 5).toUpperCase();
        return `ECM${timestamp}${random}`;
    }

    /**
     * Obtenir l'historique des paiements
     */
    getPaymentHistory(studentEmail) {
        const history = [];
        for (let key in localStorage) {
            if (key.startsWith('wave_payment_')) {
                const payment = JSON.parse(localStorage.getItem(key));
                if (payment.studentEmail === studentEmail) {
                    history.push(payment);
                }
            }
        }
        return history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    /**
     * Vérifier si l'accès est toujours valide
     */
    isAccessValid(studentEmail, courseId) {
        const accessKey = `student_access_${studentEmail}`;
        const access = JSON.parse(localStorage.getItem(accessKey));

        if (!access) return false;

        const expiresAt = new Date(access.accessExpiresAt);
        if (new Date() > expiresAt) return false;

        return access.courses.includes(courseId);
    }
}

// ============================================
// INITIALISATION
// ============================================
const wavePaymentManager = new WavePaymentManager(WAVE_CONFIG);

// ============================================
// FONCTIONS UTILITAIRES GLOBALES
// ============================================

/**
 * Initier le paiement depuis le dashboard étudiant
 */
function initiateWavePayment() {
    const studentEmail = 'jean.dupont@email.com'; // À récupérer depuis session
    const studentPhone = '+237 XXX XXX XXX';
    const studentName = 'Jean Dupont';

    const payment = wavePaymentManager.initializePayment({
        studentEmail,
        studentPhone,
        studentName,
        amount: 50000,
        courses: ['Leadership dans le Ministère', 'Communication Efficace']
    });

    if (payment) {
        wavePaymentManager.sendPaymentInstructions(payment);
    }
}

/**
 * Soumettre une preuve de paiement
 */
function submitPaymentProof(paymentId, proofImageUrl, notes) {
    const result = wavePaymentManager.validatePaymentWithProof({
        paymentId,
        proofImageUrl,
        studentNotes: notes
    });

    if (result) {
        alert('Preuve de paiement soumise! L\'administrateur la validera bientôt.');
    }
}

/**
 * Admin valide un paiement
 */
function approvePaymentAsAdmin(paymentId, adminId, notes) {
    const result = wavePaymentManager.approvePayment({
        paymentId,
        adminId,
        adminNotes: notes
    });

    if (result) {
        alert('✓ Paiement validé et accès débloqué!');
    }
}

/**
 * Admin rejette un paiement
 */
function rejectPaymentAsAdmin(paymentId, adminId, reason) {
    const result = wavePaymentManager.rejectPayment({
        paymentId,
        adminId,
        reason
    });

    if (result) {
        alert('❌ Paiement rejeté. L\'étudiant a été notifié.');
    }
}

// Exporter pour Node.js (si utilisé en backend)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WavePaymentManager;
}
