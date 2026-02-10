import { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Upload, 
  Bell, 
  Menu, 
  Sun, 
  Moon, 
  X,
  Mic
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

export function Navbar({ onMenuClick, isSidebarOpen: _isSidebarOpen }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isRinging, setIsRinging] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBellClick = () => {
    setIsRinging(true);
    setTimeout(() => setIsRinging(false), 500);
  };

  const clearSearch = () => {
    setSearchValue('');
    searchInputRef.current?.focus();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-cinematic ${
        isScrolled
          ? 'py-2 px-4'
          : 'py-4 px-6'
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ease-cinematic ${
          isScrolled
            ? 'max-w-4xl rounded-full glass shadow-glass px-6 py-2'
            : 'max-w-full bg-transparent px-2 py-2'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* 左侧：菜单按钮和Logo */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="relative overflow-hidden group"
            >
              <Menu className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              <span className="absolute inset-0 bg-void-orange/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
            </Button>
            
            <a href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-void flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-void-orange opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <span className="text-white font-display font-bold text-lg">V</span>
                <div className="absolute inset-0 rounded-lg ring-2 ring-void-orange/50 animate-pulse-glow" />
              </div>
              <span className="font-display font-bold text-xl hidden sm:block">
                <span className="gradient-text">Void</span>
                <span className="text-foreground">Player</span>
              </span>
            </a>
          </div>

          {/* 中间：搜索栏 */}
          <div 
            className={`flex-1 max-w-2xl transition-all duration-500 ease-cinematic ${
              isSearchFocused ? 'scale-105' : ''
            }`}
          >
            <div 
              className={`relative flex items-center search-expand ${
                isSearchFocused ? 'ring-2 ring-void-orange/50 rounded-full' : ''
              }`}
            >
              <div className="absolute left-4 text-muted-foreground">
                <Search className="w-5 h-5" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="搜索视频..."
                className="w-full bg-muted/50 border border-border rounded-l-full rounded-r-none py-2.5 pl-12 pr-10 text-sm focus:outline-none focus:bg-muted transition-all duration-300"
              />
              {searchValue && (
                <button
                  onClick={clearSearch}
                  className="absolute right-20 p-1 rounded-full hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
              <Button
                variant="default"
                size="icon"
                className="rounded-l-none rounded-r-full bg-void-orange hover:bg-void-orange-light h-[42px] w-12"
              >
                <Search className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="ml-2 rounded-full hover:bg-muted"
              >
                <Mic className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* 右侧：操作按钮 */}
          <div className="flex items-center gap-2">
            {/* 主题切换 */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="relative overflow-hidden group"
            >
              {isDark ? (
                <Sun className="w-5 h-5 transition-all duration-300 group-hover:rotate-90" />
              ) : (
                <Moon className="w-5 h-5 transition-all duration-300 group-hover:-rotate-12" />
              )}
              <span className="absolute inset-0 bg-void-orange/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
            </Button>

            {/* 上传 */}
            <Button
              variant="ghost"
              size="icon"
              className="relative overflow-hidden group hidden sm:flex"
            >
              <Upload className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 bg-void-orange/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
            </Button>

            {/* 通知 */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBellClick}
              className="relative overflow-hidden group"
            >
              <Bell className={`w-5 h-5 transition-transform duration-300 ${isRinging ? 'animate-ring' : ''}`} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-void-orange rounded-full" />
              <span className="absolute inset-0 bg-void-orange/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
            </Button>

            {/* 用户头像 */}
            <Button
              variant="ghost"
              className="relative overflow-hidden rounded-full p-0.5 ml-2"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-transparent hover:ring-void-orange transition-all duration-300">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
                  alt="用户头像"
                  className="w-full h-full object-cover"
                />
              </div>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
