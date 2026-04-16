const Profile = () => {
  // 模拟用户数据
  const user = {
    name: "张三",
    email: "zhangsan@example.com",
    avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20profile%20picture&image_size=square",
    joinDate: "2024-01-15",
    learningStreak: 7,
    totalCourses: 3,
    completedLessons: 12,
    totalWords: 150
  };

  // 模拟成就数据
  const achievements = [
    { id: "1", name: "First Lesson", description: "Complete your first lesson", icon: "🎓", earnedAt: "2024-01-16" },
    { id: "2", name: "Language Explorer", description: "Start learning a new language", icon: "🌍", earnedAt: "2024-01-17" },
    { id: "3", name: "Consistency King", description: "Learn for 7 days in a row", icon: "🔥", earnedAt: "2024-01-22" },
  ];

  // 模拟学习统计数据
  const stats = [
    { label: "总学习时长", value: "12小时" },
    { label: "完成课程", value: "3门" },
    { label: "掌握单词", value: "150个" },
    { label: "连续学习", value: "7天" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* 个人信息 */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-white overflow-hidden border-4 border-white">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
              <p className="opacity-90 mb-4">{user.email}</p>
              <div className="flex space-x-4">
                <span className="flex items-center space-x-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>加入于 {user.joinDate}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>连续学习 {user.learningStreak} 天</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 学习统计 */}
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">学习统计</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 学习进度 */}
        <div className="px-6 pb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">最近学习</h2>
          <div className="space-y-4">
            <ProgressCard 
              course="英语入门" 
              progress={75} 
              lastAccessed="2小时前"
            />
            <ProgressCard 
              course="日语旅行常用语" 
              progress={40} 
              lastAccessed="昨天"
            />
            <ProgressCard 
              course="韩语流行文化" 
              progress={20} 
              lastAccessed="3天前"
            />
          </div>
        </div>

        {/* 成就系统 */}
        <div className="border-t border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">我的成就</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{achievement.icon}</div>
                  <div>
                    <h3 className="font-medium text-gray-800">{achievement.name}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                    <p className="text-xs text-gray-500 mt-1">获得于 {achievement.earnedAt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 设置按钮 */}
        <div className="border-t border-gray-200 p-6 flex justify-end">
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
            编辑个人资料
          </button>
        </div>
      </div>
    </div>
  );
};

const ProgressCard = ({ course, progress, lastAccessed }: {
  course: string;
  progress: number;
  lastAccessed: string;
}) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium text-gray-800">{course}</h3>
        <span className="text-sm text-gray-500">{lastAccessed}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="text-sm text-gray-600">{progress}% 完成</p>
    </div>
  );
};

export default Profile;