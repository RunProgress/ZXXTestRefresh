import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { id } = useParams<{ id: string }>();
  
  // 模拟课程数据
  const course = {
    id: id,
    title: id === "1" ? "英语入门" : id === "2" ? "日语旅行常用语" : "韩语流行文化",
    description: id === "1" 
      ? "本课程适合英语零基础的学习者，通过生动有趣的教学方式，帮助你掌握基础英语词汇和语法，为日常交流打下坚实基础。" 
      : id === "2" 
      ? "为计划去日本旅行的学习者设计，教授实用的旅行常用语，包括问路、购物、用餐等场景的必备表达。" 
      : "通过K-pop和K-drama学习韩语，掌握日常交流用语和流行文化相关词汇，让学习更加有趣。",
    level: id === "1" ? "初级" : id === "2" ? "初级" : "中级",
    language: id === "1" ? "英语" : id === "2" ? "日语" : "韩语",
    image: id === "1" 
      ? "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20course%20cover&image_size=landscape_4_3" 
      : id === "2" 
      ? "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20language%20learning%20course%20cover&image_size=landscape_4_3" 
      : "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20language%20learning%20course%20cover&image_size=landscape_4_3",
    lessons: [
      { id: "1", title: "第一课：基础问候", duration: "30分钟" },
      { id: "2", title: "第二课：数字与时间", duration: "40分钟" },
      { id: "3", title: "第三课：日常对话", duration: "45分钟" },
      { id: "4", title: "第四课：购物用语", duration: "35分钟" },
      { id: "5", title: "第五课：用餐礼仪", duration: "30分钟" },
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 课程信息 */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-64 overflow-hidden">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">{course.level}</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">{course.language}</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{course.title}</h1>
              <p className="text-gray-600 mb-6">{course.description}</p>
              
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">课程内容</h2>
                <div className="space-y-3">
                  {course.lessons.map((lesson) => (
                    <div key={lesson.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{lesson.title}</span>
                      <div className="flex items-center space-x-4">
                        <span className="text-gray-500 text-sm">{lesson.duration}</span>
                        <a 
                          href={`/learn/${course.id}/${lesson.id}`} 
                          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
                        >
                          开始学习
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">课程信息</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">课程级别</span>
                <span className="font-medium">{course.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">语言</span>
                <span className="font-medium">{course.language}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">课时数</span>
                <span className="font-medium">{course.lessons.length} 课时</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">总时长</span>
                <span className="font-medium">约 3 小时</span>
              </div>
            </div>
            
            <div className="mt-8">
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium">
                立即报名
              </button>
              <button className="w-full mt-3 px-4 py-3 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors font-medium">
                加入收藏
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;