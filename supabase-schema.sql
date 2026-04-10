-- ============================================
-- SCRIPT DE CRÉATION - BASE DE DONNÉES SUPABASE
-- École de Ministère (VERSION CORRIGÉE)
-- ============================================

-- CORRECTION 1: Activer l'extension UUID (manquait complètement)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- SUPPRIMÉ: Les ALTER TABLE DISABLE TRIGGER ALL sur des tables inexistantes
-- causaient une erreur fatale. Ces lignes ont été retirées.

-- ============================================
-- TABLE USERS (Authentification)
-- ============================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    profile_picture_url TEXT,
    role VARCHAR(50) DEFAULT 'student', -- 'student', 'admin', 'teacher'
    status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'suspended'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

-- ============================================
-- TABLE STUDENTS (Profil Étudiant)
-- ============================================
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    level VARCHAR(50) NOT NULL, -- 'Niveau 1', 'Niveau 2', 'Niveau 3'
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_progress DECIMAL(5, 2) DEFAULT 0,
    certificates_earned INT DEFAULT 0,
    subscription_status VARCHAR(50) DEFAULT 'inactive', -- 'inactive', 'active', 'suspended'
    subscription_end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_students_user_id ON public.students(user_id);
CREATE INDEX IF NOT EXISTS idx_students_level ON public.students(level);
CREATE INDEX IF NOT EXISTS idx_students_status ON public.students(subscription_status);

-- ============================================
-- TABLE CATEGORIES (Catégories de Cours)
-- ============================================
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    color_code VARCHAR(7),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO public.categories (name, description, color_code)
VALUES
    ('Bible', 'Études bibliques et théologie', '#4a90e2'),
    ('Leadership', 'Leadership et gestion équipes', '#f5a623'),
    ('Pratique', 'Compétences pratiques et développement personnel', '#7ed321')
ON CONFLICT DO NOTHING;

-- ============================================
-- TABLE COURSES (Cours)
-- ============================================
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    category_id UUID NOT NULL REFERENCES public.categories(id),
    level VARCHAR(50) NOT NULL, -- 'Niveau 1', 'Niveau 2', 'Niveau 3'
    description TEXT,
    instructor_id UUID REFERENCES public.users(id),
    duration_weeks INT,
    is_free BOOLEAN DEFAULT FALSE,
    price DECIMAL(10, 2) DEFAULT 0,
    thumbnail_url TEXT,
    -- CORRECTION 2: TEXT -> JSONB pour stocker et requêter le contenu JSON nativement
    course_content JSONB,
    status VARCHAR(50) DEFAULT 'active', -- 'draft', 'active', 'archived'
    total_students INT DEFAULT 0,
    launch_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_courses_category ON public.courses(category_id);
CREATE INDEX IF NOT EXISTS idx_courses_level ON public.courses(level);
CREATE INDEX IF NOT EXISTS idx_courses_instructor ON public.courses(instructor_id);
CREATE INDEX IF NOT EXISTS idx_courses_status ON public.courses(status);

-- ============================================
-- TABLE ENROLLMENTS (Inscriptions aux Cours)
-- ============================================
CREATE TABLE IF NOT EXISTS public.enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    progress DECIMAL(5, 2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'active', -- 'active', 'completed', 'suspended'
    completion_date TIMESTAMP,
    certificate_issued BOOLEAN DEFAULT FALSE,
    last_accessed TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- CORRECTION 3: Contrainte UNIQUE pour éviter les doublons d'inscription
    CONSTRAINT uq_enrollment UNIQUE (student_id, course_id)
);

CREATE INDEX IF NOT EXISTS idx_enrollments_student ON public.enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course ON public.enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_status ON public.enrollments(status);

-- ============================================
-- TABLE RESOURCES (Ressources)
-- ============================================
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    resource_type VARCHAR(50) NOT NULL, -- 'video', 'pdf', 'document', 'audio', 'link'
    file_url TEXT,
    file_size INT,
    is_free BOOLEAN DEFAULT FALSE,
    description TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_resources_course ON public.resources(course_id);

-- ============================================
-- TABLE PAYMENTS (Paiements)
-- ============================================
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'XAF',
    payment_method VARCHAR(50) NOT NULL, -- 'wave', 'virement', 'mobile_money', etc.
    transaction_id VARCHAR(255) UNIQUE,
    reference_number VARCHAR(255),
    description TEXT,
    proof_of_payment_url TEXT,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
    payment_date TIMESTAMP,
    validated_at TIMESTAMP,
    validated_by_admin_id UUID REFERENCES public.users(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_payments_student ON public.payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_method ON public.payments(payment_method);

-- ============================================
-- TABLE ANNOUNCEMENTS (Actualités/Annonces)
-- ============================================
CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author_id UUID NOT NULL REFERENCES public.users(id),
    published BOOLEAN DEFAULT FALSE,
    published_date TIMESTAMP,
    featured_image_url TEXT,
    status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'published', 'archived'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_announcements_status ON public.announcements(status);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON public.announcements(published);

-- ============================================
-- TABLE MESSAGES (Messagerie)
-- ============================================
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES public.users(id),
    recipient_id UUID NOT NULL REFERENCES public.users(id),
    subject VARCHAR(255),
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_recipient ON public.messages(recipient_id);
CREATE INDEX IF NOT EXISTS idx_messages_is_read ON public.messages(is_read);

-- ============================================
-- TABLE ACTIVITIES (Log d'Activité)
-- ============================================
CREATE TABLE IF NOT EXISTS public.activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    description TEXT,
    entity_type VARCHAR(50),
    entity_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_activities_user ON public.activities(user_id);
CREATE INDEX IF NOT EXISTS idx_activities_action ON public.activities(action);

-- ============================================
-- FONCTIONS ET TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_users_timestamp ON public.users;
CREATE TRIGGER update_users_timestamp BEFORE UPDATE ON public.users
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_students_timestamp ON public.students;
CREATE TRIGGER update_students_timestamp BEFORE UPDATE ON public.students
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_courses_timestamp ON public.courses;
CREATE TRIGGER update_courses_timestamp BEFORE UPDATE ON public.courses
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_enrollments_timestamp ON public.enrollments;
CREATE TRIGGER update_enrollments_timestamp BEFORE UPDATE ON public.enrollments
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS update_payments_timestamp ON public.payments;
CREATE TRIGGER update_payments_timestamp BEFORE UPDATE ON public.payments
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- ============================================
-- SEED DATA (DONNÉES D'EXEMPLE)
-- ============================================

INSERT INTO public.users (email, password_hash, full_name, role, status)
VALUES ('admin@ecoleministeree.cm', 'hashed_password_here', 'Administrateur', 'admin', 'active')
ON CONFLICT DO NOTHING;

-- CORRECTION 4: Apostrophes correctement échappées ('' au lieu de ')
INSERT INTO public.courses (
    title,
    category_id,
    level,
    description,
    duration_weeks,
    is_free,
    price,
    status
)
SELECT
    'Introduction à la Bible',
    c.id,
    'Niveau 1',
    'Découvrez l''histoire et la structure de la Bible avec des perspectives pratiques.',
    6,
    TRUE,
    0,
    'active'
FROM public.categories c WHERE c.name = 'Bible'
UNION ALL
SELECT
    'Fondamentaux de la Foi',
    c.id,
    'Niveau 1',
    'Comprenez les principes essentiels de la foi chrétienne.',
    8,
    TRUE,
    0,
    'active'
FROM public.categories c WHERE c.name = 'Bible'
UNION ALL
SELECT
    'Leadership dans le Ministère',
    c.id,
    'Niveau 2',
    'Développez vos compétences de leader spirituel et managérial.',
    10,
    FALSE,
    50000,
    'active'
FROM public.categories c WHERE c.name = 'Leadership'
UNION ALL
SELECT
    'Communication Efficace',
    c.id,
    'Niveau 1',
    'Maîtrisez l''art de communiquer votre message avec clarté et impact.',
    5,
    TRUE,
    0,
    'active'
FROM public.categories c WHERE c.name = 'Pratique';
-- CORRECTION 5: ON CONFLICT DO NOTHING retiré (courses n'a pas de contrainte UNIQUE)

-- Afficher un message de succès
SELECT 'Script corrigé exécuté avec succès! 🎉' as message;