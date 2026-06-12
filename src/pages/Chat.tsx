import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, Plus } from 'lucide-react';
import { ConversationList } from '../components/chat/ConversationList';
import { ChatThread } from '../components/chat/ChatThread';

const Chat = () => {
  const { t, conversations } = useApp();
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-6"
    >
      <div className="max-w-6xl mx-auto space-y-6 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-black font-display uppercase italic text-foreground">
              {t('chat.conversations')}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {conversations.length} {conversations.length === 1 ? t('chat.conversation') : t('chat.conversationPlural')}
            </p>
          </div>
          <Button
            className="h-11 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl gap-2 shadow-lg"
            disabled
          >
            <Plus size={18} /> {t('chat.newConversation')}
          </Button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations List - Hidden on mobile when thread is open */}
          <div className={`lg:col-span-1 ${selectedConversationId ? 'hidden lg:block' : ''}`}>
            <Card className="bg-card border-border glass-card">
              <CardHeader className="pb-3 border-b border-border">
                <CardTitle className="text-sm font-bold">{t('chat.conversationsList')}</CardTitle>
                <CardDescription className="text-xs">
                  {conversations.length} {conversations.length === 1 ? t('chat.active') : t('chat.activeMany')}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <ConversationList
                  selectedId={selectedConversationId || undefined}
                  onSelectConversation={setSelectedConversationId}
                />
              </CardContent>
            </Card>
          </div>

          {/* Chat Thread */}
          <div className={`lg:col-span-2 ${!selectedConversationId && 'hidden lg:block'}`}>
            {selectedConversationId ? (
              <ChatThread
                conversationId={selectedConversationId}
                onBack={() => setSelectedConversationId(null)}
              />
            ) : (
              <Card className="bg-card border-border h-96 flex items-center justify-center">
                <CardContent className="text-center space-y-3">
                  <div className="flex justify-center">
                    <MessageSquare size={48} className="text-muted-foreground/30" />
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {t('chat.selectConversation')}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Chat;
