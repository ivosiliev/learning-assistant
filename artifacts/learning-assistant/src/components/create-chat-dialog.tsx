import { useState } from "react";
import { useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { useCreateOpenaiConversation, getListOpenaiConversationsQueryKey, CreateOpenaiConversationBodySubject } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function CreateChatDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const createChat = useCreateOpenaiConversation();
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    createChat.mutate({
      data: {
        title: fd.get("title") as string,
        subject: fd.get("subject") as CreateOpenaiConversationBodySubject,
        grade: Number(fd.get("grade")),
      }
    }, {
      onSuccess: (chat) => {
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        setOpen(false);
        setLocation(`/chat/${chat.id}`);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">{t.newChatTitle}</DialogTitle>
          <DialogDescription>{t.newChatDesc}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label>{t.topicTitle}</Label>
            <Input name="title" required placeholder={t.topicPlaceholder} className="rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t.subject}</Label>
              <Select name="subject" defaultValue="general" required>
                <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">{t.general}</SelectItem>
                  <SelectItem value="math">{t.math}</SelectItem>
                  <SelectItem value="english">{t.english}</SelectItem>
                  <SelectItem value="bulgarian">{t.bulgarian}</SelectItem>
                  <SelectItem value="physics">{t.physics}</SelectItem>
                  <SelectItem value="chemistry">{t.chemistry}</SelectItem>
                  <SelectItem value="biology">{t.biology}</SelectItem>
                  <SelectItem value="history">{t.history}</SelectItem>
                  <SelectItem value="geography">{t.geography}</SelectItem>
                  <SelectItem value="computerScience">{t.computerScience}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>{t.gradeLabel}</Label>
              <Select name="grade" defaultValue="5" required>
                <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[...Array(12)].map((_, i) => (
                    <SelectItem key={i+1} value={(i+1).toString()}>{t.grade} {i+1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" disabled={createChat.isPending} className="w-full rounded-xl h-12 text-md font-semibold bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
            {createChat.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : t.startLearning}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
