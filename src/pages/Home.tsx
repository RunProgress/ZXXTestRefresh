import { useState, useEffect } from 'react';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="App">
      {/* 导航栏 */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-white text-2xl font-bold">Apple</div>
          
          {/* 桌面导航 */}
          <nav className="hidden md:flex space-x-8">
            {['简介', '产品', '历史', '文化', '联系'].map((item, index) => {
              const sections = ['intro', 'products', 'history', 'culture', 'contact'];
              return (
                <button 
                  key={index} 
                  onClick={() => scrollToSection(sections[index])}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  {item}
                </button>
              );
            })}
          </nav>
          
          {/* 移动端菜单按钮 */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {/* 移动端菜单 */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {['简介', '产品', '历史', '文化', '联系'].map((item, index) => {
                const sections = ['intro', 'products', 'history', 'culture', 'contact'];
                return (
                  <button 
                    key={index} 
                    onClick={() => scrollToSection(sections[index])}
                    className="text-white hover:text-gray-300 transition-colors py-2"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* 英雄区 */}
      <section className="hero min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-transparent to-black"></div>
        </div>
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-white text-6xl md:text-8xl font-bold mb-4">Apple</h1>
          <p className="text-white text-xl md:text-2xl">Think Different</p>
        </div>
      </section>

      {/* 公司简介 */}
      <section id="intro" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">公司简介</h2>
          <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
            <p className="mb-6">苹果公司（Apple Inc.）是一家总部位于美国加利福尼亚州库比蒂诺的跨国科技公司，由史蒂夫·乔布斯、斯蒂夫·沃兹尼亚克和罗纳德·韦恩于1976年4月1日创立。</p>
            <p className="mb-6">苹果公司设计、开发和销售消费电子产品、计算机软件和在线服务。其知名产品包括iPhone智能手机、iPad平板电脑、Mac个人电脑、Apple Watch智能手表、Apple TV数字媒体播放器、AirPods无线耳机等。</p>
            <p>苹果公司的使命是通过创新的硬件、软件和服务，为用户提供卓越的产品体验，推动科技行业的发展。</p>
          </div>
        </div>
      </section>

      {/* 核心产品展示 */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">核心产品</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'iPhone', description: '智能手机', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPhone%20smartphone%20on%20white%20background&image_size=square' },
              { name: 'Mac', description: '个人电脑', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%20laptop%20on%20white%20background&image_size=square' },
              { name: 'iPad', description: '平板电脑', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPad%20tablet%20on%20white%20background&image_size=square' },
              { name: 'Apple Watch', description: '智能手表', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20Watch%20on%20white%20background&image_size=square' },
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 hover:scale-105 transform">
                <div className="h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain p-8" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 公司历史时间线 */}
      <section id="history" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">公司历史</h2>
          <div className="max-w-3xl mx-auto">
            {[
              { year: '1976', event: '苹果公司成立，推出Apple I电脑' },
              { year: '1984', event: '推出Macintosh电脑，开启图形用户界面时代' },
              { year: '2001', event: '推出iPod音乐播放器' },
              { year: '2007', event: '推出iPhone智能手机' },
              { year: '2010', event: '推出iPad平板电脑' },
              { year: '2015', event: '推出Apple Watch智能手表' },
              { year: '2020', event: '推出Apple Silicon芯片，开始自研芯片之路' },
            ].map((item, index) => (
              <div key={index} className="flex mb-12 last:mb-0">
                <div className="flex-shrink-0 w-20">
                  <div className="text-2xl font-bold text-gray-800">{item.year}</div>
                </div>
                <div className="ml-8 relative">
                  {index < 6 && (
                    <div className="absolute top-8 left-0 w-0.5 h-full bg-gray-200 -translate-x-1/2"></div>
                  )}
                  <div className="absolute top-4 left-0 w-4 h-4 rounded-full bg-blue-500 -translate-x-1/2"></div>
                  <p className="text-gray-700">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 企业文化 */}
      <section id="culture" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">企业文化</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: '创新', description: '不断突破技术边界，推出引领行业的产品' },
              { title: '设计', description: '注重产品的外观和用户体验，追求完美' },
              { title: '品质', description: '对产品质量严格要求，确保用户获得最佳体验' },
              { title: '隐私', description: '重视用户隐私，保护用户数据安全' },
              { title: '环保', description: '致力于减少环境影响，推动可持续发展' },
              { title: '卓越', description: '追求卓越，不断超越自我' },
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系信息 */}
      <section id="contact" className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">联系我们</h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">公司地址</h3>
              <p>1 Apple Park Way, Cupertino, CA 95014, USA</p>
              <h3 className="text-xl font-semibold mt-8 mb-4">电话</h3>
              <p>+1 (408) 996-1010</p>
              <h3 className="text-xl font-semibold mt-8 mb-4">邮箱</h3>
              <p>contact@apple.com</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">社交媒体</h3>
              <div className="flex space-x-4">
                {['Twitter', 'Facebook', 'Instagram', 'YouTube'].map((social, index) => (
                  <button key={index} className="text-white hover:text-gray-300 transition-colors">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-black text-white py-8 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 Apple Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}