import { MessageSquare, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { ChatMessage, Conversation } from '../types/realestate';

interface ChatPanelProps {
  initialConversationId?: string | null;
}

export function ChatPanel({ initialConversationId }: ChatPanelProps) {
  const { t } = useThemeLanguage();
  const { firebaseUser, conversations, subscribeMessages, sendMessage } = useAuthData();
  const [selectedId, setSelectedId] = useState<string | null>(initialConversationId || null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialConversationId) {
      setSelectedId(initialConversationId);
    }
  }, [initialConversationId]);

  const activeConversation: Conversation | undefined =
    conversations.find((c) => c.id === selectedId) || conversations[0];

  useEffect(() => {
    if (!activeConversation) {
      setMessages([]);
      return;
    }
    const unsub = subscribeMessages(activeConversation.id, (list) => {
      setMessages(list);
    });
    return unsub;
  }, [activeConversation?.id, subscribeMessages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !draft.trim()) return;
    setSending(true);
    try {
      const text = draft.trim();
      setDraft('');
      await sendMessage(activeConversation, text);
    } finally {
      setSending(false);
    }
  };

  if (conversations.length === 0) {
    return (
      <div className="border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl p-10 text-center bg-white dark:bg-[#171715]">
        <MessageSquare className="w-8 h-8 mx-auto text-[#9A7243] dark:text-[#C9A46C] mb-3" />
        <h3 className="font-display text-2xl font-medium mb-1">{t.chat.noThreadsTitle}</h3>
        <p className="text-sm text-[#141413]/65 dark:text-[#F4F2ED]/65 max-w-md mx-auto">
          {t.chat.noThreadsDesc}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#141413]/12 dark:border-[#F4F2ED]/12 rounded-xl overflow-hidden bg-white dark:bg-[#171715] min-h-[500px]">
      {/* Thread List */}
      <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#141413]/10 dark:border-[#F4F2ED]/10 divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8 max-h-[540px] overflow-y-auto">
        {conversations.map((conv) => {
          const isCurrent = conv.id === activeConversation?.id;
          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => setSelectedId(conv.id)}
              className={`w-full text-left p-4 transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#F3F1EC] dark:bg-[#22211E]'
                  : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1D1C19]'
              }`}
            >
              <p className="text-[11px] text-[#9A7243] dark:text-[#C9A46C] font-medium truncate">
                {conv.propertyTitle}
              </p>
              <p className="text-sm font-semibold truncate mt-0.5">
                {conv.clientId === firebaseUser?.uid ? conv.agentName : conv.clientName}
              </p>
              <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 truncate mt-1">
                {conv.lastMessage}
              </p>
            </button>
          );
        })}
      </div>

      {/* Message Stream */}
      <div className="lg:col-span-8 flex flex-col h-[540px]">
        {activeConversation && (
          <>
            <div className="px-5 py-3.5 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-xl font-medium truncate">
                  {activeConversation.propertyTitle}
                </h3>
                <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60 truncate">
                  {activeConversation.clientName} · {t.chat.advisorPrefix} {activeConversation.agentName}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#FAF9F6]/60 dark:bg-[#0E0E0D]/60">
              {messages.map((msg) => {
                const isMine = msg.senderId === firebaseUser?.uid;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                  >
                    <span className="text-[11px] text-[#141413]/50 dark:text-[#F4F2ED]/50 mb-1">
                      {msg.senderName}
                    </span>
                    <div
                      className={`max-w-[80%] px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
                        isMine
                          ? 'bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413]'
                          : 'bg-white dark:bg-[#171715] border border-[#141413]/12 dark:border-[#F4F2ED]/12'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={handleSend}
              className="p-3.5 border-t border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-center gap-2.5 bg-white dark:bg-[#171715]"
            >
              <input
                type="text"
                maxLength={1000}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.chat.inputPlaceholder}
                aria-label={t.chat.inputPlaceholder}
                className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                aria-label={t.chat.send}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 disabled:opacity-45 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.chat.send}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
