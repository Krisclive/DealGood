-- Matrimony Profiles Table
CREATE TABLE IF NOT EXISTS matrimony_profiles (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    fullname TEXT NOT NULL,
    age INTEGER,
    gender TEXT,
    marital_status TEXT,
    religion TEXT,
    mother_tongue TEXT,
    manglik TEXT,
    email TEXT,
    phone TEXT,
    education TEXT,
    occupation TEXT,
    income TEXT,
    location TEXT,
    height INTEGER,
    weight INTEGER,
    preferences TEXT,
    photo TEXT,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Consultancy Users Table
CREATE TABLE IF NOT EXISTS consultancy_users (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    role TEXT NOT NULL,
    email TEXT NOT NULL,
    password TEXT,
    phone TEXT,
    fullname TEXT,
    dob DATE,
    gender TEXT,
    address TEXT,
    qualification TEXT,
    college TEXT,
    passout_year INTEGER,
    cgpa TEXT,
    total_exp NUMERIC,
    prev_company TEXT,
    current_salary NUMERIC,
    job_responsibilities TEXT,
    tech_skills TEXT,
    soft_skills TEXT,
    certifications TEXT,
    expected_salary NUMERIC,
    pref_location TEXT,
    shift_pref TEXT,
    notice_period TEXT,
    linkedin_url TEXT,
    resume TEXT,
    company_name TEXT,
    contact_person TEXT,
    industry TEXT,
    company_location TEXT,
    company_website TEXT,
    company_size TEXT,
    job_title TEXT,
    vacancies INTEGER,
    req_skills TEXT,
    req_exp TEXT,
    job_desc TEXT,
    salary_range TEXT,
    benefits TEXT,
    work_type TEXT,
    urgency TEXT,
    edu_req TEXT,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Interests Table
CREATE TABLE IF NOT EXISTS interests (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    from_id BIGINT REFERENCES matrimony_profiles(id) ON DELETE CASCADE,
    to_id BIGINT REFERENCES matrimony_profiles(id) ON DELETE CASCADE,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Quotes Table
CREATE TABLE IF NOT EXISTS quotes (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    text TEXT NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Application Config Table
CREATE TABLE IF NOT EXISTS app_config (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL
);

-- General Users Table (for overall site access)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    fullname TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Disable RLS for all tables to allow public access
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE matrimony_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE consultancy_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE interests DISABLE ROW LEVEL SECURITY;
ALTER TABLE quotes DISABLE ROW LEVEL SECURITY;
ALTER TABLE app_config DISABLE ROW LEVEL SECURITY;

-- Initial Config Seed
INSERT INTO app_config (key, value) VALUES 
('contact_info', '{"name": "CZ Admin", "email": "info@cz.com", "phone": "+91 98765 43210", "whatsapp": "+91 98765 43210"}')
ON CONFLICT (key) DO NOTHING;

-- Initial Quotes Seed
INSERT INTO quotes (text) VALUES 
('All Hardworkers are not winners , but All Winners are Hardworkers'),
('Believe you can and you''re halfway there.'),
('Don''t count the days, make the days count.'),
('Your only limit is you.'),
('Dream big and dare to fail.')
ON CONFLICT DO NOTHING;
