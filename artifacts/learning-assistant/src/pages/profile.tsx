import { useAuth } from "@workspace/replit-auth-web";
import { useGetProfile, useUpdateProfile, getGetProfileQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Save, User } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

export default function ProfilePage() {
  const { user } = useAuth();
  const { data: profile, isLoading } = useGetProfile();
  const updateProfile = useUpdateProfile();
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  if (isLoading) return <div className="p-12 text-center"><Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" /></div>;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    updateProfile.mutate({
      data: {
        grade: Number(fd.get("grade")),
        avatarColor: fd.get("avatarColor") as string,
      }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey() });
        toast({ title: t.profileUpdated });
      }
    });
  };

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-10 flex items-center gap-4">
         <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
           <User className="w-8 h-8 text-primary" />
         </div>
         <div>
           <h1 className="text-4xl font-display font-black tracking-tight">{t.profileTitle}</h1>
           <p className="text-lg text-muted-foreground mt-1">{t.profileDesc}</p>
         </div>
      </div>

      <Card className="p-8 md:p-10 rounded-[2rem] shadow-xl border-border/40 bg-card/80 backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-center gap-8 bg-muted/20 p-6 rounded-3xl border border-border/50">
             <Avatar className="w-32 h-32 shadow-xl ring-8 ring-background" style={{ backgroundColor: profile?.avatarColor || 'var(--primary)' }}>
               <AvatarImage src={user?.profileImageUrl || undefined} />
               <AvatarFallback className="text-5xl text-white font-black bg-transparent">{user?.firstName?.[0] || 'U'}</AvatarFallback>
             </Avatar>
             <div>
               <h3 className="text-3xl font-black font-display text-foreground">{user?.firstName} {user?.lastName}</h3>
               <p className="text-lg text-muted-foreground mt-1 font-medium">{user?.email}</p>
             </div>
          </div>

          <Separator className="bg-border/60" />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <Label className="text-base font-bold">{t.gradeLevel}</Label>
              <Select name="grade" defaultValue={profile?.grade?.toString() || "5"} required>
                <SelectTrigger className="rounded-2xl h-14 text-base bg-background"><SelectValue /></SelectTrigger>
                <SelectContent className="rounded-xl">
                  {[...Array(12)].map((_, i) => (
                    <SelectItem key={i+1} value={(i+1).toString()} className="text-base py-2">{t.grade} {i+1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-3">
              <Label className="text-base font-bold">{t.avatarColor}</Label>
              <div className="flex gap-4 items-center bg-background border border-border/60 p-2 pl-3 rounded-2xl">
                <span className="text-base font-medium text-muted-foreground flex-1">{t.pickColor}</span>
                <Input type="color" name="avatarColor" defaultValue={profile?.avatarColor || "#8b5cf6"} className="w-16 h-10 p-0.5 cursor-pointer rounded-xl border-0 shadow-sm" />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={updateProfile.isPending} className="w-full h-16 rounded-2xl text-xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all bg-gradient-to-r from-primary to-primary/80 text-white border-0">
            {updateProfile.isPending ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Save className="w-6 h-6 mr-3" />}
            {t.saveChanges}
          </Button>
        </form>
      </Card>
    </div>
  );
}
