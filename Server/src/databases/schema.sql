CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    fullname        VARCHAR(100) NOT NULL,
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   TEXT NOT NULL,
    profile_image   TEXT,
    role            VARCHAR(20) DEFAULT 'candidate',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resumes (
    id              SERIAL PRIMARY KEY,
    user_id         INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title           VARCHAR(150),
    file_url        TEXT NOT NULL,
    parsed_text     TEXT,
    ats_score       NUMERIC(5,2),
    skills_json     JSONB,
    projects_json   JSONB,
    experience_json JSONB,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE interviews (
    id                  SERIAL PRIMARY KEY,
    user_id             INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    resume_id           INT REFERENCES resumes(id) ON DELETE SET NULL,
    role                VARCHAR(100) NOT NULL,
    experience_level    VARCHAR(30),
    difficulty          VARCHAR(20)
        CHECK (difficulty IN ('Easy','Medium','Hard')),
    status              VARCHAR(20) DEFAULT 'Scheduled'
        CHECK (status IN ('Scheduled','Running','Completed','Cancelled')),
    duration_minutes    INT,
    overall_score       NUMERIC(5,2),
    started_at          TIMESTAMP,
    ended_at            TIMESTAMP,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE interview_messages (
    id              SERIAL PRIMARY KEY,
    interview_id    INT NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    sender          VARCHAR(10)
        CHECK (sender IN ('AI','USER','SYSTEM')),
    message_type    VARCHAR(20)
        CHECK (message_type IN ('QUESTION','ANSWER','HINT','FEEDBACK','SYSTEM')),
    message         TEXT NOT NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at      TIMESTAMP
);

CREATE TABLE coding_sessions (
    id              SERIAL PRIMARY KEY,
    interview_id    INT NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    language        VARCHAR(50),
    question        TEXT NOT NULL,
    starter_code    TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE code_submissions (
    id                  SERIAL PRIMARY KEY,
    coding_session_id   INT NOT NULL REFERENCES coding_sessions(id) ON DELETE CASCADE,
    code                TEXT NOT NULL,
    test_cases_passed   INT DEFAULT 0,
    total_test_cases    INT DEFAULT 0,
    execution_time_ms   INT,
    memory_kb           INT,
    submitted_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE interview_reports (
    id                      SERIAL PRIMARY KEY,
    interview_id            INT UNIQUE NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    communication_score     NUMERIC(5,2),
    technical_score         NUMERIC(5,2),
    coding_score            NUMERIC(5,2),
    problem_solving_score   NUMERIC(5,2),
    confidence_score        NUMERIC(5,2),
    overall_feedback        TEXT,
    recommendation          TEXT,
    created_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE topics (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE interview_topic_scores (
    id              SERIAL PRIMARY KEY,
    interview_id    INT NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    topic_id        INT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
    score           NUMERIC(5,2),
    UNIQUE(interview_id, topic_id)
);

CREATE TABLE progress (
    user_id                 INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    total_interviews        INT DEFAULT 0,
    average_score           NUMERIC(5,2) DEFAULT 0,
    best_score              NUMERIC(5,2) DEFAULT 0,
    current_streak          INT DEFAULT 0,
    total_coding_rounds     INT DEFAULT 0,
    updated_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE refresh_tokens (
    id              SERIAL PRIMARY KEY,
    user_id         INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token           TEXT UNIQUE NOT NULL,
    expires_at      TIMESTAMP NOT NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_resume_user ON resumes(user_id);
CREATE INDEX idx_interview_user ON interviews(user_id);
CREATE INDEX idx_messages_interview ON interview_messages(interview_id);
CREATE INDEX idx_messages_expiry ON interview_messages(expires_at);
CREATE INDEX idx_coding_interview ON coding_sessions(interview_id);
CREATE INDEX idx_submission_session ON code_submissions(coding_session_id);
CREATE INDEX idx_topic_interview ON interview_topic_scores(interview_id);
