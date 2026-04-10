// config.js
const SUPABASE_CONFIG = {
    URL: 'https://vmjpjlszmstwilpsvaox.supabase.co',        // ← ton URL Supabase
    ANON_KEY: 'vmjpjlszmstwilpsvaox',  // ← ta clé anon
    SERVICE_KEY: 'vmjpjlszmstwilpsvaox'    // ← ta clé service
};

const WAVE_CONFIG = {
    MERCHANT_PHONE: '+2250719242321',            // ← ton numéro Wave
    MERCHANT_NAME: 'École de Ministère',
    ENVIRONMENT: 'production'
};

const SCHOOL_CONFIG = {
    name: 'École de Ministère',
    email: 'contact@ecoleministeree.cm',
    phone: '+225 6XX XXX XXX',                     // ← ton numéro
    address: 'trechville,cote divoire',
    monthlyPrice: 5000,
    facebook: 'https://facebook.com/votre_page',   // ← ton lien Facebook
    instagram: 'https://instagram.com/votre_page'  // ← ton lien Instagram
};

// 3.1 Inscription étudiant
//javascript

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
//
//3.2 Connexion

//javascript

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
//
//3.3 Vérifier la session

//javascript

async function checkSession() {
    const { data } = await supabaseClient.auth.getSession();

    if (!data.session) {
        // Rediriger vers login
        window.location.href = '/student/index.html';
        return null;
    }

    return data.session;
}
//

// ÉTAPE 4: Gestion des Cours

/// 4.1 Récupérer les cours

//javascript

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
//

/// 4.2 S'inscrire à un cours

// javascript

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
//

//

// ÉTAPE 5: Gestion des Paiements

// 5.1 Créer un paiement

/// javascript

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
//

//5.2 Valider un paiement (Admin)

// javascript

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
//

//
