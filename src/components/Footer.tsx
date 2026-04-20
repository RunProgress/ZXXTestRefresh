import React from 'react';
import { BookOpen, Globe, Mail, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold font-serif text-white">LanguageHub</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              沉浸式多语言学习平台，让语言学习变得有趣而高效。掌握英语、日语、韩语，开启你的全球化之旅。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">语言课程</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">英语课程</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">日语课程</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">韩语课程</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">更多语言</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">关于我们</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">公司介绍</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">联系我们</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">服务条款</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; 2024 LanguageHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
