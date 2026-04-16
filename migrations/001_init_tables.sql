-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  level VARCHAR(50) NOT NULL,
  language VARCHAR(50) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content JSONB NOT NULL,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create progress table
CREATE TABLE IF NOT EXISTS progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  lesson_id UUID REFERENCES lessons(id),
  completed BOOLEAN DEFAULT FALSE,
  score INTEGER,
  last_accessed TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create threads table
CREATE TABLE IF NOT EXISTS threads (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  language VARCHAR(50) NOT NULL,
  views INTEGER DEFAULT 0,
  replies INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY,
  thread_id UUID REFERENCES threads(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create achievement_types table
CREATE TABLE IF NOT EXISTS achievement_types (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(255),
  requirement INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_type_id UUID REFERENCES achievement_types(id),
  earned_at TIMESTAMP DEFAULT NOW()
);

-- Insert default achievement types
INSERT INTO achievement_types (id, name, description, icon, requirement) VALUES
  (gen_random_uuid(), 'First Lesson', 'Complete your first lesson', '🎓', 1),
  (gen_random_uuid(), 'Language Explorer', 'Start learning a new language', '🌍', 1),
  (gen_random_uuid(), 'Consistency King', 'Learn for 7 days in a row', '🔥', 7),
  (gen_random_uuid(), 'Vocabulary Master', 'Learn 100 words', '📚', 100),
  (gen_random_uuid(), 'Grammar Guru', 'Complete 20 grammar exercises', '✏️', 20)
ON CONFLICT DO NOTHING;

-- Insert sample courses
INSERT INTO courses (id, title, description, level, language, image_url) VALUES
  (gen_random_uuid(), 'English for Beginners', 'Start your English learning journey with basic vocabulary and grammar', 'beginner', 'english', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20course%20cover&image_size=landscape_4_3'),
  (gen_random_uuid(), 'Japanese for Travelers', 'Learn essential Japanese phrases for your next trip', 'beginner', 'japanese', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20language%20learning%20course%20cover&image_size=landscape_4_3'),
  (gen_random_uuid(), 'Korean Pop Culture', 'Learn Korean through K-pop and K-dramas', 'intermediate', 'korean', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20language%20learning%20course%20cover&image_size=landscape_4_3')
ON CONFLICT DO NOTHING;

-- Grant permissions
GRANT SELECT ON users TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON users TO authenticated;

GRANT SELECT ON courses TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON courses TO authenticated;

GRANT SELECT ON lessons TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON lessons TO authenticated;

GRANT SELECT ON progress TO authenticated;
GRANT INSERT, UPDATE, DELETE ON progress TO authenticated;

GRANT SELECT ON threads TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON threads TO authenticated;

GRANT SELECT ON comments TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON comments TO authenticated;

GRANT SELECT ON achievement_types TO anon, authenticated;

GRANT SELECT ON achievements TO authenticated;
GRANT INSERT, UPDATE, DELETE ON achievements TO authenticated;