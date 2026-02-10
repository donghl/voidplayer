import { useState, useRef, useEffect } from 'react';
import { VideoCard } from './VideoCard';
import { videos, categories } from '@/data/videos';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function VideoGrid() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const categoryRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // 过滤视频
  const filteredVideos = activeCategory === '全部' 
    ? videos 
    : videos.filter(v => v.category === activeCategory);

  // 更新指示器位置
  useEffect(() => {
    const activeIndex = categories.indexOf(activeCategory);
    const activeButton = categoryRefs.current[activeIndex];
    if (activeButton) {
      setIndicatorStyle({
        left: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
      });
    }
  }, [activeCategory]);

  // 分类滚动
  const scrollCategories = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* 分类标签 */}
      <div className="relative flex items-center gap-2">
        {/* 左滚动按钮 */}
        <button
          onClick={() => scrollCategories('left')}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* 分类列表 */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-x-auto scrollbar-hide relative"
        >
          <div className="flex gap-2 py-1">
            {categories.map((category, index) => (
              <button
                key={category}
                ref={(el) => { categoryRefs.current[index] = el; }}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? 'text-white'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
            {/* 活动指示器 */}
            <div
              className="absolute bottom-1 h-[calc(100%-8px)] bg-void-orange rounded-full -z-10 tab-indicator"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
              }}
            />
          </div>
        </div>

        {/* 右滚动按钮 */}
        <button
          onClick={() => scrollCategories('right')}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 视频网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVideos.map((video, index) => (
          <div 
            key={video.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <VideoCard video={video} index={index} />
          </div>
        ))}
      </div>

      {/* 加载更多 */}
      <div className="flex justify-center py-8">
        <button className="px-8 py-3 rounded-full bg-muted hover:bg-muted/80 text-foreground font-medium transition-all duration-300 hover:scale-105">
          加载更多
        </button>
      </div>
    </div>
  );
}
