import React from 'react';

interface ContentCardProps {
  image: string;
  title: string;
  description: string;
  onClick: () => void;
}

const ContentCard: React.FC<ContentCardProps> = ({ image, title, description, onClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4 cursor-pointer" onClick={onClick}>
      <div className="w-full h-48 bg-gray-200">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ContentCard;