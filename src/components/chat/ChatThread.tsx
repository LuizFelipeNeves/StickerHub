import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Send, MessageSquare, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatThreadProps {
  conversationId: string;
  onBack: () => void;
}

export const ChatThread = ({ conversationId, onBack }: ChatThreadProps) => {
  const { conversations, user, addMessage, t } = useApp();
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const conversation = conversations.find(c => c.id === conversationId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !conversation) return;

    addMessage(conversationId, {
      id: `msg-${Date.now()}`,
      conversationId,
      sender: {
        name: user.username,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`,
      },
      content: messageText.trim(),
      timestamp: new Date().toISOString(),
      isRead: false,
    });

    setMessageText('');
  };

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-96 text-muted-foreground">
        <MessageSquare size={32} className="opacity-20" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[70vh] bg-card border border-border rounded-2xl overflow-hidden font-sans">
      {/* Header */}
      <CardHeader className="border-b border-border pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <Button
              variant="ghost"
              size="sm"
              className="p-0 h-auto hover:bg-transparent text-muted-foreground hover:text-foreground"
              onClick={onBack}
            >
              <ArrowLeft size={18} />
            </Button>

            <div className="flex-1">
              <h3 className="text-sm font-bold text-foreground">{conversation.subject}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {conversation.participants.join(', ')}
              </p>
            </div>

            {conversation.relatedEntity && (
              <Badge variant="outline" className="text-[8px] flex-shrink-0">
                {conversation.relatedEntity.type === 'Trade' ? t('trade.trade') : t('market.listing')}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      {/* Messages */}
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-3 scroll-area">
        {conversation.messages && conversation.messages.length > 0 ? (
          conversation.messages.map((message, idx) => {
            const isOwn = message.sender.name === user.username;
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={cn('flex gap-2', isOwn && 'flex-row-reverse')}
              >
                {!isOwn && (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src={message.sender.avatar} />
                    <AvatarFallback>{message.sender.name[0]}</AvatarFallback>
                  </Avatar>
                )}

                <div className={cn('flex flex-col gap-1 max-w-xs', isOwn && 'items-end')}>
                  {!isOwn && (
                    <p className="text-xs font-bold text-muted-foreground">{message.sender.name}</p>
                  )}
                  <div
                    className={cn(
                      'px-3 py-2 rounded-lg text-sm break-words',
                      isOwn
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-slate-100 dark:bg-slate-800 text-foreground rounded-tl-none'
                    )}
                  >
                    {message.content}
                  </div>
                  <p className={cn('text-[10px] text-muted-foreground', isOwn && 'text-right')}>
                    {new Date(message.timestamp).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </motion.div>
            );
          })
        ) : (
          <div className="flex items-center justify-center h-32 text-muted-foreground text-xs">
            {t('chat.noMessages')}
          </div>
        )}
        <div ref={messagesEndRef} />
      </CardContent>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="border-t border-border p-3 flex-shrink-0">
        <div className="flex gap-2">
          <Input
            placeholder={t('chat.messagePlaceholder')}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="bg-slate-50 dark:bg-slate-900 border-border h-10 rounded-lg text-xs"
          />
          <Button
            type="submit"
            size="sm"
            disabled={!messageText.trim()}
            className="h-10 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg gap-1.5 shadow-md"
          >
            <Send size={14} />
          </Button>
        </div>
      </form>
    </div>
  );
};
