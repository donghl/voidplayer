import { 
  Home, 
  Flame, 
  Users, 
  History, 
  Clock, 
  ThumbsUp, 
  Settings,
  HelpCircle,
  Flag,
  MessageSquare
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const mainMenuItems = [
  { icon: Home, label: '首页', href: '#' },
  { icon: Flame, label: '热门', href: '#trending' },
  { icon: Users, label: '订阅', href: '#subscriptions' },
];

const personalMenuItems = [
  { icon: History, label: '历史记录', href: '#history' },
  { icon: Clock, label: '稍后观看', href: '#watch-later' },
  { icon: ThumbsUp, label: '喜欢的视频', href: '#liked' },
];

const otherMenuItems = [
  { icon: Settings, label: '设置', href: '#settings' },
  { icon: Flag, label: '举报历史', href: '#reports' },
  { icon: HelpCircle, label: '帮助', href: '#help' },
  { icon: MessageSquare, label: '发送反馈', href: '#feedback' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { isDark } = useTheme();

  const handleItemClick = (href: string) => {
    // 处理导航
    console.log('Navigate to:', href);
  };

  return (
    <>
      {/* 遮罩层 */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* 侧边栏 */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 transition-transform duration-500 ease-cinematic ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div 
          className={`h-full w-64 flex flex-col ${
            isDark 
              ? 'bg-void-gray/95 backdrop-blur-xl' 
              : 'bg-white/95 backdrop-blur-xl'
          } border-r border-border`}
        >
          {/* 渐变背景装饰 */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-void-orange/10 via-transparent to-purple-500/10 rounded-full blur-3xl animate-gradient" />
          </div>

          {/* Logo区域 */}
          <div className="relative p-4 border-b border-border">
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-void flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">V</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg block leading-tight">
                  <span className="gradient-text">Void</span>Player
                </span>
                <span className="text-xs text-muted-foreground">沉浸式视频体验</span>
              </div>
            </a>
          </div>

          {/* 菜单内容 */}
          <div className="relative flex-1 overflow-y-auto custom-scrollbar py-4">
            {/* 主导航 */}
            <nav className="px-3 mb-6">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                导航
              </h3>
              <ul className="space-y-1">
                {mainMenuItems.map((item, index) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemClick(item.href);
                      }}
                      className="menu-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:text-void-orange transition-colors duration-300 group"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <item.icon className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:text-void-orange" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 个人中心 */}
            <nav className="px-3 mb-6">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                个人中心
              </h3>
              <ul className="space-y-1">
                {personalMenuItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemClick(item.href);
                      }}
                      className="menu-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:text-void-orange transition-colors duration-300 group"
                    >
                      <item.icon className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:text-void-orange" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 其他 */}
            <nav className="px-3">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                其他
              </h3>
              <ul className="space-y-1">
                {otherMenuItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleItemClick(item.href);
                      }}
                      className="menu-item flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:text-void-orange transition-colors duration-300 group"
                    >
                      <item.icon className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:text-void-orange" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* 页脚 */}
          <div className="relative p-4 border-t border-border">
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground mb-2">
              <a href="#" className="hover:text-void-orange transition-colors">关于</a>
              <a href="#" className="hover:text-void-orange transition-colors">版权</a>
              <a href="#" className="hover:text-void-orange transition-colors">联系我们</a>
              <a href="#" className="hover:text-void-orange transition-colors">开发者</a>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <a href="#" className="hover:text-void-orange transition-colors">广告</a>
              <a href="#" className="hover:text-void-orange transition-colors">隐私</a>
              <a href="#" className="hover:text-void-orange transition-colors">条款</a>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              © 2024 VoidPlayer
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
