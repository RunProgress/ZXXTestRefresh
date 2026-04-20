## 1. 架构设计
使用前后端分离架构，前端使用 React 构建用户界面，后端使用 Express.js 处理业务逻辑和 API，数据库采用本地存储（为演示目的）。

```mermaid
graph TB
    subgraph "Frontend"
        A[React App]
        B[Pages]
        C[Components]
        D[State Management<br/>Zustand]
    end
    
    subgraph "Backend"
        E[Express.js Server]
        F[API Routes]
        G[Business Logic]
    end
    
    subgraph "Data"
        H[Local Storage]
        I[Mock Data]
    end
    
    A --> B
    A --> C
    A --> D
    D --> E
    E --> F
    F --> G
    G --> H
    G --> I
```

## 2. 技术描述
- **前端框架**: React@18 + TypeScript + Vite
- **样式方案**: Tailwind CSS@3
- **状态管理**: Zustand
- **路由**: React Router DOM@6
- **图标库**: Lucide React
- **后端**: Express.js@4 + TypeScript
- **数据库**: Local Storage（演示用，可扩展为 Supabase）
- **构建工具**: Vite

## 3. 路由定义
| Route | Purpose |
|-------|---------|
| / | 首页，语言选择，推荐课程，进度概览 |
| /courses | 课程列表，分级课程展示 |
| /courses/:id | 课程详情页 |
| /learn/:module | 学习模块页面（单词/语法/口语/听力） |
| /progress | 学习进度中心 |
| /community | 社区页面 |
| /profile | 个人中心 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API 定义
### 4.1 认证接口
```typescript
// POST /api/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  user: User;
  token: string;
}

// POST /api/auth/register
interface RegisterRequest {
  email: string;
  password: string;
  username: string;
}

interface RegisterResponse {
  success: boolean;
  user: User;
  token: string;
}
```

### 4.2 课程接口
```typescript
// GET /api/courses
interface GetCoursesResponse {
  courses: Course[];
}

// GET /api/courses/:id
interface GetCourseResponse {
  course: Course;
}
```

### 4.3 学习进度接口
```typescript
// GET /api/progress
interface GetProgressResponse {
  progress: UserProgress;
}

// POST /api/progress
interface UpdateProgressRequest {
  courseId: string;
  module: string;
  completed: boolean;
  timeSpent: number;
}
```

### 4.4 社区接口
```typescript
// GET /api/community/posts
interface GetPostsResponse {
  posts: Post[];
}

// POST /api/community/posts
interface CreatePostRequest {
  content: string;
  language: string;
}
```

## 5. 数据模型
### 5.1 数据模型定义
```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    USER ||--o{ POST : creates
    USER ||--o{ ACHIEVEMENT : unlocks
    COURSE ||--o{ LESSON : contains
    COURSE ||--o{ PROGRESS : tracks
    
    USER {
        string id
        string email
        string username
        string avatar
        date createdAt
    }
    
    COURSE {
        string id
        string title
        string language
        string level
        string description
        int lessonsCount
        string thumbnail
    }
    
    LESSON {
        string id
        string courseId
        string title
        string type
        int order
        json content
    }
    
    PROGRESS {
        string id
        string userId
        string courseId
        string module
        boolean completed
        int timeSpent
        date lastStudied
    }
    
    POST {
        string id
        string userId
        string content
        string language
        int likes
        date createdAt
    }
    
    ACHIEVEMENT {
        string id
        string userId
        string name
        string description
        string icon
        boolean unlocked
        date unlockedAt
    }
```

### 5.2 类型定义
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: Date;
}

interface Course {
  id: string;
  title: string;
  language: 'en' | 'ja' | 'ko';
  level: 'beginner' | 'elementary' | 'intermediate' | 'advanced';
  description: string;
  lessonsCount: number;
  thumbnail: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  courseId: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  order: number;
  content: any;
}

interface UserProgress {
  userId: string;
  totalTimeSpent: number;
  streakDays: number;
  coursesCompleted: number;
  vocabLearned: number;
  dailyProgress: DailyProgress[];
  courseProgress: CourseProgress[];
}

interface DailyProgress {
  date: string;
  timeSpent: number;
  modulesCompleted: number;
}

interface CourseProgress {
  courseId: string;
  progress: number;
  lastStudied: Date;
}

interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  language: string;
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  createdAt: Date;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}
```

## 6. 文件结构
```
/workspace
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── CourseCard.tsx
│   │   ├── ProgressCard.tsx
│   │   ├── AchievementBadge.tsx
│   │   └── ...
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Courses.tsx
│   │   ├── CourseDetail.tsx
│   │   ├── Learn.tsx
│   │   ├── Progress.tsx
│   │   ├── Community.tsx
│   │   ├── Profile.tsx
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useCourses.ts
│   │   └── useProgress.ts
│   ├── store/
│   │   └── index.ts
│   ├── utils/
│   │   └── mockData.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── api/
│   ├── server.ts
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── progress.ts
│   │   └── community.ts
│   └── middleware/
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```
