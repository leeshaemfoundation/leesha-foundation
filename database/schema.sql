-- ============================================================================
-- LEESHA EMPOWERMENT FOUNDATION — Detailed Relational Database Schema
-- Target: PostgreSQL 14+ (Compatible with Supabase / Neon / RDS / MySQL 8+)
-- Media Storage: ImageKit.io (stores CDN image_url + imagekit_file_id)
-- ============================================================================


CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admin Users (Authentication & Role-Based Access for /admin)
CREATE TABLE admin_users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name       VARCHAR(120) NOT NULL,
    email           VARCHAR(180) NOT NULL UNIQUE,
    password_hash   TEXT NOT NULL,
    role            VARCHAR(30) NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'editor')),
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Initiatives / Programs (5 Logo Pillars)
CREATE TABLE initiatives (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_key     VARCHAR(30) NOT NULL CHECK (category_key IN ('women', 'education', 'health', 'child', 'community')),
    title_en         VARCHAR(200) NOT NULL,
    title_te         VARCHAR(250),
    location         VARCHAR(180) NOT NULL,
    summary_en       TEXT NOT NULL,
    summary_te       TEXT,
    impact_metric_en VARCHAR(120),
    impact_metric_te VARCHAR(150),
    cover_image_url  TEXT,
    imagekit_file_id VARCHAR(120),
    is_featured      BOOLEAN NOT NULL DEFAULT FALSE,
    is_published     BOOLEAN NOT NULL DEFAULT TRUE,
    created_by       UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Events & Outreach Drives
CREATE TABLE events (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en         VARCHAR(220) NOT NULL,
    title_te         VARCHAR(260),
    event_date       DATE NOT NULL,
    location         VARCHAR(200) NOT NULL,
    status           VARCHAR(20) NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Recent', 'Archived')),
    summary_en       TEXT NOT NULL,
    summary_te       TEXT,
    image_url        TEXT,
    imagekit_file_id VARCHAR(120),
    initiative_id    UUID REFERENCES initiatives(id) ON DELETE SET NULL,
    is_published     BOOLEAN NOT NULL DEFAULT TRUE,
    created_by       UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Gallery & Media Assets (ImageKit-backed)
CREATE TABLE gallery_media (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title_en         VARCHAR(200) NOT NULL,
    title_te         VARCHAR(240),
    category         VARCHAR(80) NOT NULL,
    caption_en       TEXT,
    caption_te       TEXT,
    image_url        TEXT NOT NULL,
    thumbnail_url    TEXT,
    imagekit_file_id VARCHAR(120) NOT NULL,
    event_id         UUID REFERENCES events(id) ON DELETE SET NULL,
    display_order    INT NOT NULL DEFAULT 0,
    is_published     BOOLEAN NOT NULL DEFAULT TRUE,
    uploaded_by      UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. News, Press Releases & Official Letters
CREATE TABLE news_and_letters (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doc_type          VARCHAR(30) NOT NULL DEFAULT 'News' CHECK (doc_type IN ('News', 'Official Letter', 'Press Release')),
    title_en          VARCHAR(240) NOT NULL,
    title_te          VARCHAR(280),
    published_date    DATE NOT NULL DEFAULT CURRENT_DATE,
    source_name       VARCHAR(150) NOT NULL DEFAULT 'Foundation Update',
    summary_en        TEXT NOT NULL,
    summary_te        TEXT,
    attachment_url    TEXT,          -- ImageKit URL for scanned letter / PDF / press image
    imagekit_file_id  VARCHAR(120),
    is_published      BOOLEAN NOT NULL DEFAULT TRUE,
    created_by        UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Contact & Volunteer Inquiries
CREATE TABLE contact_inquiries (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name   VARCHAR(150) NOT NULL,
    email       VARCHAR(180) NOT NULL,
    subject     VARCHAR(150) NOT NULL,
    message     TEXT NOT NULL,
    status      VARCHAR(30) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'resolved')),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Useful Indexes for fast queries
CREATE INDEX idx_events_status_date ON events (status, event_date DESC);
CREATE INDEX idx_gallery_category ON gallery_media (category, created_at DESC);
CREATE INDEX idx_news_type_date ON news_and_letters (doc_type, published_date DESC);
CREATE INDEX idx_inquiries_status ON contact_inquiries (status, created_at DESC);
