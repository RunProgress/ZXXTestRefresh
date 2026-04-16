import { useParams } from "react-router-dom";
import { useState } from "react";
import { Book, Headphones, Mic, MessageSquare } from "lucide-react";

const Learn = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [activeModule, setActiveModule] = useState("vocabulary");

  // 模拟课程数据
  const course = {
    id: courseId,
    title: courseId === "1" ? "英语入门" : courseId === "2" ? "日语旅行常用语" : "韩语流行文化",
    lesson: {
      id: lessonId,
      title: lessonId === "1" ? "第一课：基础问候" : 
             lessonId === "2" ? "第二课：数字与时间" : 
             lessonId === "3" ? "第三课：日常对话" : 
             lessonId === "4" ? "第四课：购物用语" : "第五课：用餐礼仪"
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 侧边栏 */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">课程导航</h2>
            <div className="space-y-2">
              <ModuleButton 
                icon={<Book size={20} />} 
                label="词汇学习" 
                active={activeModule === "vocabulary"} 
                onClick={() => setActiveModule("vocabulary")} 
              />
              <ModuleButton 
                icon={<MessageSquare size={20} />} 
                label="语法练习" 
                active={activeModule === "grammar"} 
                onClick={() => setActiveModule("grammar")} 
              />
              <ModuleButton 
                icon={<Mic size={20} />} 
                label="口语跟读" 
                active={activeModule === "speaking"} 
                onClick={() => setActiveModule("speaking")} 
              />
              <ModuleButton 
                icon={<Headphones size={20} />} 
                label="听力训练" 
                active={activeModule === "listening"} 
                onClick={() => setActiveModule("listening")} 
              />
            </div>
          </div>
        </div>

        {/* 主内容区 */}
        <div className="lg:w-3/4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{course.title}</h1>
            <h2 className="text-xl font-semibold text-gray-600 mb-6">{course.lesson.title}</h2>

            {/* 词汇学习模块 */}
            {activeModule === "vocabulary" && (
              <VocabularyModule />
            )}

            {/* 语法练习模块 */}
            {activeModule === "grammar" && (
              <GrammarModule />
            )}

            {/* 口语跟读模块 */}
            {activeModule === "speaking" && (
              <SpeakingModule />
            )}

            {/* 听力训练模块 */}
            {activeModule === "listening" && (
              <ListeningModule />
            )}

            {/* 底部导航 */}
            <div className="flex justify-between mt-8">
              <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
                上一课
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                完成课程
              </button>
              <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
                下一课
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ModuleButton = ({ icon, label, active, onClick }: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${active ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-gray-100"}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const VocabularyModule = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const words = [
    { word: "Hello", translation: "你好", example: "Hello, how are you?" },
    { word: "Goodbye", translation: "再见", example: "Goodbye, see you tomorrow" },
    { word: "Thank you", translation: "谢谢", example: "Thank you for your help" },
    { word: "Please", translation: "请", example: "Please pass the salt" },
    { word: "Sorry", translation: "对不起", example: "I'm sorry for being late" },
  ];

  const nextCard = () => {
    setFlipped(false);
    setCurrentCard((prev) => (prev + 1) % words.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrentCard((prev) => (prev - 1 + words.length) % words.length);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">词汇学习</h3>
      <div className="flex flex-col items-center">
        <div className="w-full max-w-md">
          <div 
            className={`relative h-64 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center cursor-pointer transition-transform duration-600 ${flipped ? "transform rotate-y-180" : ""}`}
            onClick={() => setFlipped(!flipped)}
          >
            <div className={`absolute w-full h-full backface-hidden ${!flipped ? "" : "hidden"}`}>
              <h4 className="text-3xl font-bold text-gray-800">{words[currentCard].word}</h4>
            </div>
            <div className={`absolute w-full h-full backface-hidden transform rotate-y-180 ${flipped ? "" : "hidden"}`}>
              <div className="p-6">
                <h4 className="text-2xl font-bold text-blue-600 mb-2">{words[currentCard].translation}</h4>
                <p className="text-gray-600 italic">{words[currentCard].example}</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4">
            <button onClick={prevCard} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">
              上一个
            </button>
            <span className="text-gray-500">{currentCard + 1}/{words.length}</span>
            <button onClick={nextCard} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              下一个
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const GrammarModule = () => {
  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">语法练习</h3>
      <div className="space-y-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">现在时的用法</h4>
          <p className="text-gray-600 mb-4">现在时用于表示当前正在进行的动作或状态。</p>
          <div className="space-y-3">
            <div>
              <p className="mb-2">1. I ______ (eat) breakfast every morning.</p>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">eat</button>
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">eats</button>
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">eating</button>
              </div>
            </div>
            <div>
              <p className="mb-2">2. She ______ (study) English at school.</p>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">study</button>
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">studies</button>
                <button className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">studying</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SpeakingModule = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">口语跟读</h3>
      <div className="flex flex-col items-center">
        <div className="w-full max-w-md p-6 bg-gray-50 rounded-lg text-center">
          <p className="text-xl font-medium text-gray-800 mb-6">Hello, nice to meet you!</p>
          <div className="flex flex-col items-center">
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isRecording ? "bg-red-500 animate-pulse" : "bg-blue-600"}`}
            >
              <Mic size={32} className="text-white" />
            </button>
            <p className="mt-3 text-gray-600">{isRecording ? "正在录音..." : "点击开始录音"}</p>
          </div>
          <div className="mt-6">
            <h4 className="font-medium text-gray-800 mb-2">发音评分</h4>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: "85%" }}></div>
            </div>
            <p className="mt-2 text-green-600 font-medium">85/100</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ListeningModule = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">听力训练</h3>
      <div className="space-y-6">
        <div className="p-6 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center mb-6">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center"
            >
              <Headphones size={24} className="text-white" />
            </button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "30%" }}></div>
          </div>
          <div className="space-y-3">
            <div>
              <p className="mb-2">1. What is the main topic of the conversation?</p>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="q1" className="w-4 h-4" />
                  <span>Weather</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="q1" className="w-4 h-4" />
                  <span>Shopping</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="q1" className="w-4 h-4" />
                  <span>Travel</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;