import { useState } from "react";

const Community = () => {
  const [activeTab, setActiveTab] = useState("forum");

  // 模拟论坛帖子数据
  const threads = [
    {
      id: "1",
      title: "如何提高英语口语流利度？",
      content: "我学了几年英语，但口语一直不太流利，有什么好的方法吗？",
      author: "李四",
      avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%201&image_size=square",
      language: "英语",
      views: 120,
      replies: 15,
      createdAt: "2024-01-20 14:30"
    },
    {
      id: "2",
      title: "分享一下我的日语学习经验",
      content: "通过看 anime 学习日语真的很有效，推荐大家试试！",
      author: "王五",
      avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%202&image_size=square",
      language: "日语",
      views: 89,
      replies: 8,
      createdAt: "2024-01-19 09:15"
    },
    {
      id: "3",
      title: "韩语TOPIK考试经验分享",
      content: "刚刚通过了TOPIK中级，分享一下我的备考经验",
      author: "赵六",
      avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%203&image_size=square",
      language: "韩语",
      views: 156,
      replies: 23,
      createdAt: "2024-01-18 16:45"
    },
  ];

  // 模拟排行榜数据
  const leaderboard = [
    { rank: 1, name: "张三", avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20profile%20picture&image_size=square", points: 1250, streak: 7 },
    { rank: 2, name: "李四", avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%201&image_size=square", points: 980, streak: 5 },
    { rank: 3, name: "王五", avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%202&image_size=square", points: 850, streak: 3 },
    { rank: 4, name: "赵六", avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%203&image_size=square", points: 720, streak: 4 },
    { rank: 5, name: "孙七", avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%204&image_size=square", points: 680, streak: 2 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">社区</h1>

      {/* 标签页 */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("forum")}
          className={`px-4 py-2 font-medium ${activeTab === "forum" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"}`}
        >
          论坛
        </button>
        <button
          onClick={() => setActiveTab("leaderboard")}
          className={`px-4 py-2 font-medium ${activeTab === "leaderboard" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"}`}
        >
          排行榜
        </button>
      </div>

      {/* 论坛内容 */}
      {activeTab === "forum" && (
        <div>
          {/* 发布新帖按钮 */}
          <div className="mb-6">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              发布新帖
            </button>
          </div>

          {/* 帖子列表 */}
          <div className="space-y-4">
            {threads.map((thread) => (
              <ThreadCard key={thread.id} thread={thread} />
            ))}
          </div>
        </div>
      )}

      {/* 排行榜内容 */}
      {activeTab === "leaderboard" && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">本周学习排行榜</h2>
          <div className="space-y-4">
            {leaderboard.map((user) => (
              <LeaderboardItem key={user.rank} user={user} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ThreadCard = ({ thread }: { thread: any }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img src={thread.avatar} alt={thread.author} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 cursor-pointer">
              {thread.title}
            </h3>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
              {thread.language}
            </span>
          </div>
          <p className="text-gray-600 mb-3 line-clamp-2">{thread.content}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{thread.author}</span>
            <span>{thread.createdAt}</span>
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>{thread.views}</span>
            </span>
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>{thread.replies}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const LeaderboardItem = ({ user }: { user: any }) => {
  return (
    <div className="flex items-center space-x-4">
      <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white" style={{ backgroundColor: user.rank <= 3 ? "#f59e0b" : "#9ca3af" }}>
        {user.rank}
      </div>
      <div className="w-10 h-10 rounded-full overflow-hidden">
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h3 className="font-medium text-gray-800">{user.name}</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span>连续学习 {user.streak} 天</span>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-gray-800">{user.points} 积分</p>
        <p className="text-xs text-gray-500">本周</p>
      </div>
    </div>
  );
};

export default Community;