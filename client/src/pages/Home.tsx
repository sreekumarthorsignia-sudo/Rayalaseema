import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DistrictCard } from "@/components/DistrictCard";
import { useLanguage } from "@/lib/language-context";
import { districts, tourismThemes } from "@/lib/data";
import { MapPin, BookOpen, Compass, ArrowRight, Users, GraduationCap, Mountain } from "lucide-react";

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            // TODO: Replace this with a Pinterest image URL that clearly shows
            // Rayalaseema temples / landscapes (e.g., Lepakshi or Gandikota).
            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80"
            alt="Rayalaseema landscape with temple architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            {t("Community-Driven Initiative", "సమాజ-ఆధారిత కార్యక్రమం")}
          </Badge>
          
          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-6 leading-tight">
            {t(
              "Discover the Heart of Rayalaseema",
              "రాయలసీమ హృదయాన్ని కనుగొనండి"
            )}
          </h1>
          
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed font-telugu">
            {t(
              "Your trusted guide to heritage, tourism, and free educational resources for the four districts of Rayalaseema.",
              "రాయలసీమ నాలుగు జిల్లాల వారసత్వం, పర్యాటకం మరియు ఉచిత విద్యా వనరులకు మీ విశ్వసనీయ మార్గదర్శి."
            )}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/districts" data-testid="link-hero-districts">
              <Button size="lg" className="gap-2 backdrop-blur-sm" data-testid="button-explore-districts">
                <MapPin className="h-4 w-4" />
                {t("Explore Districts", "జిల్లాలను అన్వేషించండి")}
              </Button>
            </Link>
            <Link href="/learn" data-testid="link-hero-learn">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 text-white border-white/30 backdrop-blur-sm" data-testid="button-free-learning">
                <BookOpen className="h-4 w-4" />
                {t("Free Learning", "ఉచిత అభ్యాసం")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              {t("Four Districts", "నాలుగు జిల్లాలు")}
            </Badge>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              {t("Explore Rayalaseema", "రాయలసీమను అన్వేషించండి")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Each district offers unique heritage sites, natural wonders, and spiritual experiences.",
                "ప్రతి జిల్లా ప్రత్యేక వారసత్వ ప్రదేశాలు, సహజ అద్భుతాలు మరియు ఆధ్యాత్మిక అనుభవాలను అందిస్తుంది."
              )}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {districts.map((district) => (
              <DistrictCard key={district.id} district={district} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                {t("Our Mission", "మా లక్ష్యం")}
              </Badge>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-6">
                {t(
                  "Empowering Growth Through Knowledge",
                  "జ్ఞానం ద్వారా వృద్ధిని శక్తివంతం చేయడం"
                )}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  "We believe in the potential of every student and the beauty of every corner of Rayalaseema. Our platform provides completely free educational resources for local youth and comprehensive guides for tourists exploring this magnificent region.",
                  "మేము ప్రతి విద్యార్థి సామర్థ్యంలో మరియు రాయలసీమలోని ప్రతి మూలలో ఉన్న అందంలో నమ్ముతాము. మా ప్లాట్‌ఫారమ్ స్థానిక యువతకు పూర్తిగా ఉచిత విద్యా వనరులను మరియు ఈ అద్భుతమైన ప్రాంతాన్ని అన్వేషించే పర్యాటకులకు సమగ్ర గైడ్‌లను అందిస్తుంది."
                )}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {t("Free Education", "ఉచిత విద్య")}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t("Quality resources at no cost", "ఉచితంగా నాణ్యమైన వనరులు")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Compass className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {t("Tourism Guides", "పర్యాటక గైడ్లు")}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t("Authentic local insights", "అధికారిక స్థానిక అంతర్దృష్టులు")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {t("Community Driven", "సమాజ ఆధారిత")}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t("Built for the region", "ప్రాంతం కోసం నిర్మించబడింది")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Mountain className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {t("Cultural Pride", "సాంస్కృతిక గర్వం")}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {t("Celebrating our heritage", "మన వారసత్వాన్ని జరుపుకుంటున్నాము")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                // TODO: Swap in a Pinterest image from a local college or
                // learning scene from the Rayalaseema region.
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
                alt="Students learning together"
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground">
                      {t("100% Free", "100% ఉచితం")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("No hidden costs", "దాచిన ఖర్చులు లేవు")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              {t("Tourism Themes", "పర్యాటక థీమ్‌లు")}
            </Badge>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
              {t("Plan Your Journey", "మీ ప్రయాణాన్ని ప్లాన్ చేసుకోండి")}
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tourismThemes.map((theme, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {language === "te" ? theme.titleTelugu : theme.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {theme.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {theme.highlights.slice(0, 3).map((highlight, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/tourism" data-testid="link-tourism-guide">
              <Button variant="outline" className="gap-2" data-testid="button-view-tourism">
                {t("View Tourism Guide", "పర్యాటక గైడ్ చూడండి")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-6">
            {t(
              "Need Professional Digital Services?",
              "వృత్తిపరమైన డిజిటల్ సేవలు అవసరమా?"
            )}
          </h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            {t(
              "We offer custom website and app development services. Whether you're a business or an NGO, we can help bring your digital vision to life.",
              "మేము కస్టమ్ వెబ్‌సైట్ మరియు యాప్ అభివృద్ధి సేవలను అందిస్తాము. మీరు వ్యాపారం లేదా NGO అయినా, మీ డిజిటల్ విజన్‌ను జీవితంలోకి తీసుకురావడంలో మేము సహాయపడగలము."
            )}
          </p>
          <Link href="/services" data-testid="link-services-cta">
            <Button size="lg" variant="secondary" className="gap-2" data-testid="button-view-services">
              {t("View Our Services", "మా సేవలను చూడండి")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
