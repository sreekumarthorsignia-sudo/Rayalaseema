import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ServiceCard } from "@/components/ServiceCard";
import { useLanguage } from "@/lib/language-context";
import { services } from "@/lib/data";
import { Briefcase, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";

export default function Services() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-16 sm:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-400">
                <Briefcase className="h-3 w-3 mr-1" />
                {t("Paid Services", "చెల్లింపు సేవలు")}
              </Badge>
            </div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-6">
              {t("Professional Digital Services", "వృత్తిపరమైన డిజిటల్ సేవలు")}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "Need a custom website or mobile application? We offer professional development services for businesses and organizations. Our work supports the free educational content on this platform.",
                "కస్టమ్ వెబ్‌సైట్ లేదా మొబైల్ అప్లికేషన్ అవసరమా? మేము వ్యాపారాలు మరియు సంస్థలకు వృత్తిపరమైన అభివృద్ధి సేవలను అందిస్తాము."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-4 bg-amber-50 dark:bg-amber-950/20 border-y border-amber-200/50 dark:border-amber-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 text-sm">
            <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <p className="text-amber-800 dark:text-amber-200">
              {t(
                "This is the only section on our website that involves paid services. All educational and tourism content is completely free.",
                "ఇది మా వెబ్‌సైట్‌లో చెల్లింపు సేవలతో సంబంధం ఉన్న ఏకైక విభాగం. అన్ని విద్యా మరియు పర్యాటక కంటెంట్ పూర్తిగా ఉచితం."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-bold text-2xl text-foreground mb-8 text-center">
            {t("Why Work With Us?", "మాతో ఎందుకు పని చేయాలి?")}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: t("Transparent Pricing", "పారదర్శక ధర"),
                description: t("No hidden fees. Clear quotes upfront.", "దాచిన రుసుములు లేవు. ముందుగానే స్పష్టమైన కోట్స్.")
              },
              {
                title: t("Local Understanding", "స్థానిక అవగాహన"),
                description: t("We know the regional business context.", "మాకు ప్రాంతీయ వ్యాపార సందర్భం తెలుసు.")
              },
              {
                title: t("Quality Focus", "నాణ్యత దృష్టి"),
                description: t("Modern technologies, best practices.", "ఆధునిక సాంకేతికతలు, ఉత్తమ పద్ధతులు.")
              },
              {
                title: t("Ongoing Support", "నిరంతర మద్దతు"),
                description: t("We're here after launch too.", "ప్రారంభం తర్వాత కూడా మేము ఇక్కడ ఉన్నాము.")
              }
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Card>
            <CardContent className="p-8 text-center">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
                {t("Ready to Start Your Project?", "మీ ప్రాజెక్ట్ ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t(
                  "Tell us about your needs and we'll get back to you with a customized proposal. No obligation, just a conversation to understand how we can help.",
                  "మీ అవసరాల గురించి మాకు చెప్పండి మరియు మేము అనుకూలీకరించిన ప్రతిపాదనతో మీకు తిరిగి వస్తాము."
                )}
              </p>
              <Link href="/contact?type=service" data-testid="link-request-quote">
                <Button size="lg" className="gap-2" data-testid="button-request-quote">
                  {t("Request a Quote", "కోట్ కోరండి")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-semibold text-lg text-foreground mb-4">
            {t("Supporting Our Mission", "మా లక్ష్యానికి మద్దతు ఇవ్వడం")}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t(
              "Revenue from our services helps maintain this platform and keep all educational content free for students. When you work with us, you're also supporting the next generation of learners in Rayalaseema.",
              "మా సేవల నుండి వచ్చే ఆదాయం ఈ ప్లాట్‌ఫారమ్‌ను నిర్వహించడానికి మరియు విద్యార్థులకు అన్ని విద్యా కంటెంట్‌ను ఉచితంగా ఉంచడానికి సహాయపడుతుంది."
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
