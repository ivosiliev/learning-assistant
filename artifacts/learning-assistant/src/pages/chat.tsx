import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useGetOpenaiConversation } from "@workspace/api-client-react";
import { useChatStream } from "@/hooks/use-chat-stream";
import { Loader2, Image as ImageIcon, Send, X, BookOpen, MessageSquare, Sparkles, AlertTriangle } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Markdown } from "@/components/markdown";
import { CreateChatDialog } from "@/components/create-chat-dialog";
import { useLanguage } from "@/lib/i18n";

export default function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const chatId = Number(id);
  const { data: chat, isLoading } = useGetOpenaiConversation(chatId, { query: { enabled: !!chatId }});
  const { sendMessage, isStreaming, streamedText, limitError, clearLimitError } = useChatStream(chatId);
  const [input, setInput] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat?.messages, streamedText]);

  if (!id) return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <BookOpen className="w-12 h-12 text-primary" />
      </div>
      <h2 className="text-3xl font-display font-bold mb-3 text-foreground">{t.welcomeToTutoring}</h2>
      <p className="text-lg text-muted-foreground max-w-md mb-8">{t.selectOrStartChat}</p>
      <CreateChatDialog>
        <Button size="lg" className="rounded-2xl font-bold text-base h-14 px-8 shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all">
          {t.startNewChat}
        </Button>
      </CreateChatDialog>
    </div>
  );

  if (isLoading) return <div className="flex items-center justify-center h-full"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;
  if (!chat) return <div className="flex items-center justify-center h-full text-lg text-muted-foreground font-medium">{t.chatNotFound}</div>;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !image) return;
    sendMessage(input, image || undefined);
    setInput("");
    setImage(null);
  };

  return (
    <div className="flex flex-col h-full bg-background relative">
      <header className="flex-none p-4 px-6 border-b border-border/50 bg-card/60 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-display">{chat.title}</h2>
          <div className="flex items-center gap-2 mt-1">
             <span className="text-xs font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-md capitalize">{chat.subject || t.general}</span>
             <span className="text-xs font-bold px-2 py-0.5 bg-muted text-muted-foreground rounded-md">{t.grade} {chat.grade || 'Any'}</span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6" ref={scrollRef}>
        {chat.messages.length === 0 && !isStreaming && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto text-muted-foreground opacity-60">
             <MessageSquare className="w-12 h-12 mb-4" />
             <p className="text-lg font-medium">{t.beginningOfChat}</p>
          </div>
        )}
        {chat.messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role !== 'user' && (
              <div className="flex-none w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md mt-1">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[85%] md:max-w-[70%] rounded-3xl p-5 shadow-sm text-base leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-primary to-primary/85 text-primary-foreground rounded-tr-sm' 
                : 'bg-card border border-border/50 text-card-foreground rounded-tl-sm'
            }`}>
               <Markdown content={msg.content} />
            </div>
          </div>
        ))}
        {isStreaming && (
          <div className="flex gap-3 justify-start">
            <div className="flex-none w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md mt-1 animate-pulse">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="max-w-[85%] md:max-w-[70%] rounded-3xl p-5 shadow-sm bg-card border border-border/50 text-card-foreground rounded-tl-sm text-base leading-relaxed">
              <Markdown content={streamedText || "..."} />
            </div>
          </div>
        )}
      </div>

      <div className="flex-none p-4 md:p-6 bg-gradient-to-t from-background via-background to-transparent">
        {limitError && (
          <div className="max-w-4xl mx-auto mb-3 flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl animate-in fade-in slide-in-from-bottom-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-amber-800 dark:text-amber-200 text-sm">{t.messageLimitReached} ({limitError.used}/{limitError.limit})</p>
              <p className="text-amber-700 dark:text-amber-300 text-xs mt-0.5">{t.upgradeToContinue}</p>
            </div>
            <Link href="/pricing">
              <Button size="sm" className="rounded-xl text-xs">{t.viewPlans}</Button>
            </Link>
          </div>
        )}
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative flex items-end gap-3 bg-card border border-border/60 shadow-lg rounded-[2rem] p-2 focus-within:ring-4 ring-primary/20 transition-all duration-300">
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            id="image-upload" 
            onChange={e => setImage(e.target.files?.[0] || null)}
          />
          <Label htmlFor="image-upload" className="cursor-pointer p-4 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors rounded-full mb-1 ml-1">
            <ImageIcon className="w-6 h-6" />
          </Label>
          
          <div className="flex-1 flex flex-col py-2">
            {image && (
              <div className="p-2 flex items-center justify-between text-sm font-medium text-primary bg-primary/10 rounded-xl mb-3 border border-primary/20">
                <div className="flex items-center gap-2 truncate">
                  <ImageIcon className="w-4 h-4 flex-none" /> 
                  <span className="truncate">{image.name}</span>
                </div>
                <button type="button" onClick={() => setImage(null)} className="p-1 hover:bg-primary/20 rounded-lg transition-colors"><X className="w-4 h-4"/></button>
              </div>
            )}
            <Textarea 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t.messageTutor}
              className="border-0 focus-visible:ring-0 resize-none min-h-[44px] max-h-48 p-2 bg-transparent text-base font-medium placeholder:text-muted-foreground"
              rows={1}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
          </div>
          
          <Button type="submit" disabled={isStreaming || (!input.trim() && !image)} size="icon" className="rounded-full w-14 h-14 mb-1 mr-1 bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
            {isStreaming ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6 ml-1" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
