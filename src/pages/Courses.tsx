const Courses = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">课程列表</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 课程卡片 */}
        <CourseCard 
          id="1" 
          title="英语入门" 
          level="初级" 
          language="英语" 
          image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20course%20cover&image_size=landscape_4_3"
        />
        <CourseCard 
          id="2" 
          title="日语旅行常用语" 
          level="初级" 
          language="日语" 
          image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20language%20learning%20course%20cover&image_size=landscape_4_3"
        />
        <CourseCard 
          id="3" 
          title="韩语流行文化" 
          level="中级" 
          language="韩语" 
          image="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=korean%20language%20learning%20course%20cover&image_size=landscape_4_3"
        />
      </div>
    </div>
  );
};

const CourseCard = ({ id, title, level, language, image }: {
  id: string;
  title: string;
  level: string;
  language: string;
  image: string;
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{level}</span>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">{language}</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <div className="flex justify-between items-center mt-4">
          <a 
            href={`/courses/${id}`} 
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            查看详情
          </a>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
            开始学习
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;