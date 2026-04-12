import React from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DetailPage: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-16">
      {/* Detail page header */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 px-4 py-3 flex items-center">
        <button className="p-2 mr-4" onClick={handleBack}>
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="flex-1 font-semibold text-gray-800 text-center">详情</h1>
        <button className="p-2">
          <Share2 size={24} className="text-gray-700" />
        </button>
      </div>
      
      {/* Detail content */}
      <div className="container mx-auto px-4 py-4">
        <div className="w-full h-64 bg-gray-200 mb-4 rounded-lg overflow-hidden">
          <img 
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=detailed%20mobile%20app%20interface%20design%20article&image_size=landscape_16_9" 
            alt="Article cover" 
            className="w-full h-full object-cover" 
          />
        </div>
        
        <h2 className="text-xl font-bold text-gray-800 mb-2">现代移动应用界面设计</h2>
        <p className="text-gray-600 text-sm mb-4">发布于 2026-04-12</p>
        
        <div className="space-y-4 text-gray-700">
          <p>移动应用界面设计是用户体验的重要组成部分，一个好的设计可以提升用户的使用体验和满意度。</p>
          <p>在2026年，移动应用界面设计趋势包括：</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>极简主义设计，减少视觉干扰</li>
            <li>深色模式的广泛应用</li>
            <li>微交互和动画效果</li>
            <li>个性化和自适应界面</li>
            <li>无障碍设计的重视</li>
          </ul>
          <p>设计师应该注重用户体验，确保界面直观易用，同时保持视觉吸引力。</p>
        </div>
        
        {/* Action buttons */}
        <div className="mt-8 flex space-x-4">
          <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium">
            收藏
          </button>
          <button className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium">
            评论
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;