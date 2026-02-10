import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { VideoPlayer } from '@/components/player/VideoPlayer';
import { VideoGrid } from '@/components/video/VideoGrid';
import { CommentSection } from '@/components/video/CommentSection';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Share2, 
  Plus,
  MoreHorizontal,
  Bell,
  Check
} from 'lucide-react';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // 处理点赞
  const handleLike = () => {
    setIsLiked(!isLiked);
    if (isDisliked) setIsDisliked(false);
  };

  // 处理点踩
  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    if (isLiked) setIsLiked(false);
  };

  // 处理订阅
  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  return (
    <div className="min-h-screen bg-background text-foreground noise-overlay">
      {/* 导航栏 */}
      <Navbar 
        onMenuClick={() => setIsSidebarOpen(true)} 
        isSidebarOpen={isSidebarOpen}
      />

      {/* 侧边栏 */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* 主内容区 */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* 视频播放器区域 */}
          <div className="mb-8 animate-slide-down">
            <VideoPlayer 
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              poster="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1280&h=720&fit=crop"
              title="赛博朋克 2077：夜之城探秘 - 完整版"
            />
          </div>

          {/* 视频信息和操作 */}
          <div className="mb-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <h1 className="text-xl sm:text-2xl font-display font-bold mb-3">
              赛博朋克 2077：夜之城探秘 - 完整版
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* 作者信息 */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
                    alt="虚空游戏"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-void-orange/30"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-void-orange rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="font-semibold">虚空游戏</div>
                  <div className="text-sm text-muted-foreground">128万 订阅者</div>
                </div>
                <Button
                  onClick={handleSubscribe}
                  className={`ml-2 rounded-full px-6 transition-all duration-300 ${
                    isSubscribed
                      ? 'bg-muted text-foreground hover:bg-muted/80'
                      : 'bg-void-orange hover:bg-void-orange-light text-white'
                  }`}
                >
                  {isSubscribed ? (
                    <>
                      <Bell className="w-4 h-4 mr-2" />
                      已订阅
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      订阅
                    </>
                  )}
                </Button>
              </div>

              {/* 操作按钮 */}
              <div className="flex items-center gap-2">
                {/* 点赞/点踩 */}
                <div className="flex items-center bg-muted rounded-full overflow-hidden">
                  <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-4 py-2.5 hover:bg-muted/80 transition-colors ${
                      isLiked ? 'text-void-orange' : ''
                    }`}
                  >
                    <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    <span className="font-medium">1.2万</span>
                  </button>
                  <div className="w-px h-6 bg-border" />
                  <button
                    onClick={handleDislike}
                    className={`px-4 py-2.5 hover:bg-muted/80 transition-colors ${
                      isDisliked ? 'text-void-orange' : ''
                    }`}
                  >
                    <ThumbsDown className={`w-5 h-5 ${isDisliked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* 分享 */}
                <div className="relative">
                  <Button
                    variant="secondary"
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="rounded-full bg-muted hover:bg-muted/80"
                  >
                    <Share2 className="w-5 h-5 mr-2" />
                    分享
                  </Button>
                  
                  {/* 分享菜单 */}
                  {showShareMenu && (
                    <div className="absolute top-full right-0 mt-2 bg-popover border border-border rounded-xl p-3 min-w-[200px] shadow-lg z-20 animate-scale-in">
                      <div className="text-sm font-medium mb-2">分享到</div>
                      <div className="space-y-1">
                        {['微信', '微博', 'QQ', '复制链接'].map((platform) => (
                          <button
                            key={platform}
                            className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
                          >
                            {platform}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 更多 */}
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full bg-muted hover:bg-muted/80"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* 视频描述 */}
            <div className="mt-4 p-4 bg-muted rounded-2xl">
              <div className="flex items-center gap-2 text-sm mb-2">
                <span className="font-semibold">125.8万次观看</span>
                <span className="text-muted-foreground">2天前</span>
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                欢迎来到夜之城！在这个完整的探索视频中，我们将深入赛博朋克2077的世界，
                发现隐藏的秘密、独特的地点和令人惊叹的景观。从繁华的市中心到危险的郊区，
                每一个角落都有故事等待被发现。
              </p>
              <button className="text-sm text-muted-foreground hover:text-foreground mt-2 transition-colors">
                显示更多
              </button>
            </div>
          </div>

          {/* 评论区域 */}
          <div className="mb-12 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <CommentSection />
          </div>

          {/* 推荐视频 */}
          <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
            <h2 className="text-xl font-display font-bold mb-6">推荐视频</h2>
            <VideoGrid />
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-4">
            <a href="#" className="hover:text-void-orange transition-colors">关于</a>
            <a href="#" className="hover:text-void-orange transition-colors">版权</a>
            <a href="#" className="hover:text-void-orange transition-colors">联系我们</a>
            <a href="#" className="hover:text-void-orange transition-colors">开发者</a>
            <a href="#" className="hover:text-void-orange transition-colors">广告</a>
            <a href="#" className="hover:text-void-orange transition-colors">隐私</a>
            <a href="#" className="hover:text-void-orange transition-colors">条款</a>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            © 2024 VoidPlayer. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
