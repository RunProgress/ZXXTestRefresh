## 1. Architecture Design
```mermaid
flowchart TD
    Frontend["Frontend (React)"] --> Backend["Backend (Express)"]
    Backend --> Database["Database (Supabase)"]
    Frontend --> Auth["Authentication (Supabase)"]
    Backend --> External["External Services"]
    External --> VoiceAPI["Voice Recognition API"]
    External --> TranslationAPI["Translation API"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Tailwind CSS@3 + Vite
- Initialization Tool: vite-init
- Backend: Express@4 + TypeScript
- Database: Supabase (PostgreSQL)
- Authentication: Supabase Auth
- State Management: Zustand
- Routing: React Router DOM
- Icons: Lucide React

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with dashboard and progress overview |
| /courses | Course listing page |
| /courses/:id | Course details page |
| /learn/:courseId/:lessonId | Interactive learning page |
| /profile | User profile and achievements |
| /community | Community forum and leaderboard |
| /auth/login | Login page |
| /auth/register | Registration page |
| /auth/forgot-password | Password reset page |

## 4. API Definitions
### Backend API Endpoints

#### Authentication
| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| POST | /api/auth/register | Register new user | {email, password, name} | {user, token} |
| POST | /api/auth/login | User login | {email, password} | {user, token} |
| POST | /api/auth/logout | User logout | N/A | {message} |

#### Courses
| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| GET | /api/courses | Get all courses | N/A | [courses] |
| GET | /api/courses/:id | Get course details | N/A | course |
| POST | /api/courses | Create new course (admin) | {title, description, level, language, lessons} | {course} |
| PUT | /api/courses/:id | Update course (admin) | {title, description, level, language, lessons} | {course} |
| DELETE | /api/courses/:id | Delete course (admin) | N/A | {message} |

#### Progress
| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| GET | /api/progress | Get user progress | N/A | {progress} |
| POST | /api/progress | Update user progress | {courseId, lessonId, completed, score} | {progress} |

#### Community
| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| GET | /api/community/threads | Get all forum threads | N/A | [threads] |
| POST | /api/community/threads | Create new thread | {title, content, language} | {thread} |
| GET | /api/community/threads/:id | Get thread details | N/A | {thread, comments} |
| POST | /api/community/threads/:id/comments | Add comment | {content} | {comment} |
| GET | /api/community/leaderboard | Get leaderboard | N/A | [users] |

#### Achievements
| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|-------------|----------|
| GET | /api/achievements | Get user achievements | N/A | [achievements] |
| POST | /api/achievements | Award achievement | {userId, achievementId} | {achievement} |

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Controller["Controllers"] --> Service["Services"]
    Service --> Repository["Repositories"]
    Repository --> Database["Supabase Database"]
    Controller --> Auth["Supabase Auth"]
    Service --> ExternalAPI["External APIs"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ PROGRESS : has
    USERS ||--o{ ACHIEVEMENTS : earns
    USERS ||--o{ THREADS : creates
    USERS ||--o{ COMMENTS : writes
    COURSES ||--o{ LESSONS : contains
    COURSES ||--o{ PROGRESS : tracks
    LESSONS ||--o{ PROGRESS : details
    THREADS ||--o{ COMMENTS : has
    ACHIEVEMENT_TYPES ||--o{ ACHIEVEMENTS : defines
```

### 6.2 Data Definition Language

#### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Courses Table
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  level VARCHAR(50) NOT NULL,
  language VARCHAR(50) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Lessons Table
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY,
  course_id UUID REFERENCES courses(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content JSONB NOT NULL,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Progress Table
```sql
CREATE TABLE progress (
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
```

#### Threads Table
```sql
CREATE TABLE threads (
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
```

#### Comments Table
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY,
  thread_id UUID REFERENCES threads(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Achievement Types Table
```sql
CREATE TABLE achievement_types (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(255),
  requirement INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Achievements Table
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_type_id UUID REFERENCES achievement_types(id),
  earned_at TIMESTAMP DEFAULT NOW()
);
```

#### Initial Data
```sql
-- Insert default achievement types
INSERT INTO achievement_types (id, name, description, icon, requirement) VALUES
  (gen_random_uuid(), 'First Lesson', 'Complete your first lesson', '🎓', 1),
  (gen_random_uuid(), 'Language Explorer', 'Start learning a new language', '🌍', 1),
  (gen_random_uuid(), 'Consistency King', 'Learn for 7 days in a row', '🔥', 7),
  (gen_random_uuid(), 'Vocabulary Master', 'Learn 100 words', '📚', 100),
  (gen_random_uuid(), 'Grammar Guru', 'Complete 20 grammar exercises', '✏️', 20);

-- Insert sample courses
INSERT INTO courses (id, title, description, level, language, image_url) VALUES
  (gen_random_uuid(), 'English for Beginners', 'Start your English learning journey with basic vocabulary and grammar', 'beginner', 'english', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20course%20cover&image_size=landscape_4_3'),
  (gen_random_uuid(), 'Japanese for Travelers', 'Learn essential Japanese phrases for your next trip', 'beginner', 'japanese', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20language%20learning%20course%20cover&image_size=landscape_4_3'),
  (gen_random_uuid(), 'Korean Pop Culture', 'Learn Korean through K-pop and K-dramas', 'intermediate', 'korean', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20language%20learning%20course%20cover&image_size=landscape_4_3');
```