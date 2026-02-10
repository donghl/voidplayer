import { useState } from 'react';
import { ThumbsUp, MessageCircle, MoreHorizontal, Send } from 'lucide-react';
import { comments } from '@/data/videos';
import { Button } from '@/components/ui/button';

export function CommentSection() {
  const [commentText, setCommentText] = useState('');
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const handleLike = (commentId: string) => {
    setLikedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      // 提交评论逻辑
      setCommentText('');
      setReplyingTo(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* 评论统计 */}
      <div className="flex items-center gap-4">
        <h3 className="text-lg font-semibold">
          {comments.length.toLocaleString()} 条评论
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">排序方式：</span>
          <select className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer">
            <option value="top">热门评论</option>
            <option value="newest">最新发布</option>
          </select>
        </div>
      </div>

      {/* 评论输入框 */}
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
            alt="当前用户"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="添加评论..."
              className="w-full bg-transparent border-b border-border pb-2 pr-10 focus:outline-none focus:border-void-orange transition-colors comment-input"
            />
            {commentText && (
              <button
                onClick={handleSubmitComment}
                className="absolute right-0 bottom-2 p-1.5 rounded-full bg-void-orange text-white hover:bg-void-orange-light transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCommentText('')}
              className={commentText ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            >
              取消
            </Button>
            <Button
              size="sm"
              onClick={handleSubmitComment}
              disabled={!commentText.trim()}
              className="bg-void-orange hover:bg-void-orange-light disabled:opacity-50"
            >
              评论
            </Button>
          </div>
        </div>
      </div>

      {/* 评论列表 */}
      <div className="space-y-6">
        {comments.map((comment, index) => (
          <div 
            key={comment.id}
            className="flex gap-4 group animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* 用户头像 */}
            <div className="flex-shrink-0">
              <img
                src={comment.user.avatar}
                alt={comment.user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            </div>

            {/* 评论内容 */}
            <div className="flex-1 min-w-0">
              {/* 用户信息 */}
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">{comment.user.name}</span>
                <span className="text-xs text-muted-foreground">{comment.time}</span>
              </div>

              {/* 评论文字 */}
              <p className="text-sm text-foreground leading-relaxed mb-2">
                {comment.content}
              </p>

              {/* 操作按钮 */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLike(comment.id)}
                  className={`flex items-center gap-1.5 text-sm transition-colors ${
                    likedComments.has(comment.id)
                      ? 'text-void-orange'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <ThumbsUp 
                    className={`w-4 h-4 transition-transform ${
                      likedComments.has(comment.id) ? 'scale-110 fill-current' : ''
                    }`} 
                  />
                  <span>
                    {(comment.likes + (likedComments.has(comment.id) ? 1 : 0)).toLocaleString()}
                  </span>
                </button>

                <button
                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>回复</span>
                </button>

                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* 回复输入框 */}
              {replyingTo === comment.id && (
                <div className="mt-3 flex gap-3 animate-slide-down">
                  <div className="flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
                      alt="当前用户"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder={`回复 ${comment.user.name}...`}
                      className="w-full bg-transparent border-b border-border pb-2 focus:outline-none focus:border-void-orange transition-colors text-sm"
                      autoFocus
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setReplyingTo(null)}
                      >
                        取消
                      </Button>
                      <Button
                        size="sm"
                        className="bg-void-orange hover:bg-void-orange-light"
                      >
                        回复
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* 回复列表（如果有） */}
              {comment.replies > 0 && (
                <button className="mt-2 text-sm text-void-orange hover:underline">
                  查看 {comment.replies} 条回复
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 加载更多评论 */}
      <div className="flex justify-center">
        <button className="text-sm text-void-orange hover:underline font-medium">
          加载更多评论
        </button>
      </div>
    </div>
  );
}
