import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConversationListProps {
  selectedId?: string;
  onSelectConversation: (id: string) => void;
}

export const ConversationList = ({ selectedId, onSelectConversation }: ConversationListProps) => {
  const { conversations, t } = useApp();

  return (
    <div className="space-y-2 font-sans">
      {conversations.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground text-sm space-y-3">
          <div className="flex justify-center">
            <MessageSquare size={32} className="text-muted-foreground/40" />
          </div>
          <p>{t('chat.noConversations')}</p>
        </div>
      ) : (
        conversations.map((conversation, idx) => (
          <motion.div
            key={conversation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card 
              onClick={() => onSelectConversation(conversation.id)}
              className={cn(
                "cursor-pointer transition-all hover:border-primary/50",
                selectedId === conversation.id 
                  ? "border-primary/50 bg-primary/5" 
                  : "hover:bg-slate-50 dark:hover:bg-slate-900/30"
              )}
            >
              <CardContent className="p-4 flex gap-3 items-start">
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conversation.participants[0]}`} />
                  <AvatarFallback>{conversation.participants[0][0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-foreground truncate">
                      {conversation.subject}
                    </h4>
                    {conversation.relatedEntity && (
                      <Badge variant="outline" className="text-[9px] flex-shrink-0">
                        {conversation.relatedEntity.type === 'Trade' ? t('trade.trade') : t('market.listing')}
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {conversation.participants.join(', ')}
                  </p>

                  {conversation.lastMessage && (
                    <p className="text-xs text-muted-foreground truncate mt-1 italic">
                      {conversation.lastMessage.sender.name}: {conversation.lastMessage.content}
                    </p>
                  )}

                  <p className="text-[11px] text-muted-foreground mt-1">
                    {new Date(conversation.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))
      )}
    </div>
  );
};
