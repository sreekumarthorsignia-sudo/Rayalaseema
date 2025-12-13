import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/language-context";
import { insertContactInquirySchema, type InsertContactInquiry } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Mail, MapPin, Send, Loader2, MessageSquare, GraduationCap, Compass, Briefcase } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [location] = useLocation();
  
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const defaultType = searchParams.get('type') || 'general';
  
  const form = useForm<InsertContactInquiry>({
    resolver: zodResolver(insertContactInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      inquiryType: defaultType as "student" | "tourism" | "service" | "general",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: t("Message Sent!", "సందేశం పంపబడింది!"),
        description: t(
          "Thank you for reaching out. We'll get back to you soon.",
          "సంప్రదించినందుకు ధన్యవాదాలు. మేము త్వరలో మీకు తిరిగి వస్తాము."
        ),
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: t("Something went wrong", "ఏదో తప్పు జరిగింది"),
        description: t(
          "Please try again later or email us directly.",
          "దయచేసి తర్వాత మళ్ళీ ప్రయత్నించండి లేదా నేరుగా ఇమెయిల్ చేయండి."
        ),
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactInquiry) => {
    mutation.mutate(data);
  };

  const inquiryTypes = [
    { value: "student", label: t("Student Question", "విద్యార్థి ప్రశ్న"), icon: GraduationCap },
    { value: "tourism", label: t("Tourism Information", "పర్యాటక సమాచారం"), icon: Compass },
    { value: "service", label: t("Service Request", "సేవ అభ్యర్థన"), icon: Briefcase },
    { value: "general", label: t("General Inquiry", "సాధారణ విచారణ"), icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-16 sm:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              {t("Get in Touch", "సంప్రదించండి")}
            </Badge>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-6">
              {t("Contact Us", "మమ్మల్ని సంప్రదించండి")}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "Have a question about learning resources? Need travel tips? Or interested in our professional services? We'd love to hear from you.",
                "అభ్యాస వనరుల గురించి ప్రశ్న ఉందా? ప్రయాణ చిట్కాలు కావాలా? లేదా మా వృత్తిపరమైన సేవలపై ఆసక్తి ఉందా? మీ నుండి వినడానికి మేము సంతోషిస్తాము."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("Your Name", "మీ పేరు")} *</Label>
                        <Input
                          id="name"
                          placeholder={t("Enter your name", "మీ పేరు నమోదు చేయండి")}
                          {...form.register("name")}
                          data-testid="input-name"
                        />
                        {form.formState.errors.name && (
                          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("Email Address", "ఇమెయిల్ చిరునామా")} *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder={t("your@email.com", "your@email.com")}
                          {...form.register("email")}
                          data-testid="input-email"
                        />
                        {form.formState.errors.email && (
                          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">{t("Inquiry Type", "విచారణ రకం")} *</Label>
                      <Select
                        value={form.watch("inquiryType")}
                        onValueChange={(value) => form.setValue("inquiryType", value as InsertContactInquiry["inquiryType"])}
                      >
                        <SelectTrigger data-testid="select-inquiry-type">
                          <SelectValue placeholder={t("Select inquiry type", "విచారణ రకాన్ని ఎంచుకోండి")} />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center gap-2">
                                <type.icon className="h-4 w-4" />
                                {type.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {form.formState.errors.inquiryType && (
                        <p className="text-sm text-destructive">{form.formState.errors.inquiryType.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">{t("Your Message", "మీ సందేశం")} *</Label>
                      <Textarea
                        id="message"
                        placeholder={t(
                          "Tell us how we can help you...",
                          "మీకు ఎలా సహాయం చేయగలమో మాకు చెప్పండి..."
                        )}
                        rows={5}
                        {...form.register("message")}
                        data-testid="input-message"
                      />
                      {form.formState.errors.message && (
                        <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={mutation.isPending}
                      className="gap-2"
                      data-testid="button-submit"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t("Sending...", "పంపుతోంది...")}
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          {t("Send Message", "సందేశం పంపండి")}
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">
                        {t("Email Us", "ఇమెయిల్ చేయండి")}
                      </h3>
                      <a
                        href="mailto:info@rayalaseema.info"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@rayalaseema.info
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">
                        {t("Our Region", "మా ప్రాంతం")}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Rayalaseema, Andhra Pradesh, India
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/10">
                <CardContent className="p-6">
                  <h3 className="font-medium text-foreground mb-3">
                    {t("Response Time", "ప్రతిస్పందన సమయం")}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(
                      "We typically respond within 24-48 hours. For urgent service requests, please mention it in your message.",
                      "మేము సాధారణంగా 24-48 గంటల్లో ప్రతిస్పందిస్తాము. అత్యవసర సేవా అభ్యర్థనల కోసం, దయచేసి మీ సందేశంలో దాన్ని పేర్కొనండి."
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
