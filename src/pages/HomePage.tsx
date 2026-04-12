import React from 'react';
import TopNavigation from '../components/TopNavigation';
import BottomNavigation from '../components/BottomNavigation';
import ContentCard from '../components/ContentCard';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/detail');
  };

  // Mock data for content cards
  const contentItems = [
    {
      id: 1,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20mobile%20app%20interface%20design&image_size=square',
      title: '现代移动应用界面设计',
      description: '探索最新的移动应用界面设计趋势和最佳实践。'
    },
    {
      id: 2,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20ui%20ux%20design%20trends&image_size=square',
      title: '移动UI/UX设计趋势',
      description: '了解2026年最新的移动UI/UX设计趋势。'
    },
    {
      id: 3,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20app%20development%20best%20practices&image_size=square',
      title: '移动应用开发最佳实践',
      description: '学习移动应用开发的最佳实践和技巧。'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-16">
      <TopNavigation />
      
      <div className="container mx-auto px-4 py-4">
        <h1 className="text-xl font-bold text-gray-800 mb-4">推荐内容</h1>
        
        <div className="space-y-4">
          {contentItems.map((item) => (
            <ContentCard
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
              onClick={handleCardClick}
            />
          ))}
        </div>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default HomePage;