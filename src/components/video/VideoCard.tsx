import { useState, useRef } from 'react';
import { MoreVertical, Clock, Plus } from 'lucide-react';
import type { Video } from '@/data/videos';

interface VideoCardProps {
  video: Video;
  index?: number;
}

export function VideoCard({ video, index = 0 }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D倾斜效果
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    }
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className="video-card group cursor-pointer"
      style={{
        animationDelay: `${index * 80}ms`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 缩略图容器 */}
      <div className="relative aspect-video rounded-2xl overflow-hidden mb-3 bg-muted">
        <img
          src={video.thumbnail}
          alt={video.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        
        {/* 悬停遮罩 */}
        <div 
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-void-orange/90 flex items-center justify-center glow-orange">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* 时长标签 */}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 rounded text-xs text-white font-medium">
          {video.duration}
        </div>

        {/* 悬停菜单按钮 */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className={`absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {/* 悬停菜单 */}
        {showMenu && (
          <div 
            className="absolute top-10 right-2 bg-black/90 backdrop-blur-xl rounded-xl p-2 min-w-[160px] z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 transition-colors">
              <Clock className="w-4 h-4" />
              稍后观看
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 transition-colors">
              <Plus className="w-4 h-4" />
              添加到播放列表
            </button>
          </div>
        )}

        {/* 光泽效果 */}
        <div 
          className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transform: 'translateX(-100%)',
            animation: isHovered ? 'shimmer 1s ease-in-out' : 'none',
          }}
        />
      </div>

      {/* 视频信息 */}
      <div className="flex gap-3">
        {/* 作者头像 */}
        <div className="flex-shrink-0">
          <img
            src={video.author.avatar}
            alt={video.author.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-transparent group-hover:ring-void-orange/50 transition-all duration-300"
          />
        </div>

        {/* 标题和元数据 */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-1 group-hover:text-void-orange transition-colors duration-300">
            {video.title}
          </h3>
          <div className="text-xs text-muted-foreground">
            <span className="hover:text-foreground transition-colors">{video.author.name}</span>
            <span className="mx-1">•</span>
            <span>{video.views}次观看</span>
            <span className="mx-1">•</span>
            <span>{video.uploadTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
