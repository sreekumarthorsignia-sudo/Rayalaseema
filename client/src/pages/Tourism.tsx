import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";
import { tourismThemes, travelTips, districts } from "@/lib/data";
import { MapPin, Calendar, Info, ArrowRight, Landmark, Trees, Mountain, Users } from "lucide-react";

const themeIcons = [Landmark, Mountain, Trees, Users];

export default function Tourism() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-16 sm:py-24 bg-card overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23000000" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              {t("Tourism Guide", "పర్యాటక గైడ్")}
            </Badge>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-6">
              {t("Explore Rayalaseema", "రాయలసీమను అన్వేషించండి")}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "From sacred temples and ancient forts to mysterious caves and serene hills, Rayalaseema offers experiences that stay with you forever. Let us guide you through this magnificent region.",
                "పవిత్ర దేవాలయాలు మరియు పురాతన కోటల నుండి రహస్యమైన గుహలు మరియు ప్రశాంతమైన కొండల వరకు, రాయలసీమ మీతో శాశ్వతంగా ఉండే అనుభవాలను అందిస్తుంది."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
              {t("Tourism Themes", "పర్యాటక థీమ్‌లు")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "Choose your adventure based on what speaks to your heart.",
                "మీ హృదయానికి నచ్చినదాని ఆధారంగా మీ సాహసాన్ని ఎంచుకోండి."
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {tourismThemes.map((theme, index) => {
              const Icon = themeIcons[index];
              return (
                <Card key={index} className="hover-elevate h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                      {language === "te" ? theme.titleTelugu : theme.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {theme.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {theme.highlights.map((highlight, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Info className="h-3 w-3 mr-1" />
              {t("Travel Tips", "ప్రయాణ చిట్కాలు")}
            </Badge>
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
              {t("Plan Your Visit", "మీ సందర్శనను ప్లాన్ చేసుకోండి")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {travelTips.map((tip, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      {index === 0 && <Calendar className="h-5 w-5 text-primary" />}
                      {index === 1 && <Landmark className="h-5 w-5 text-primary" />}
                      {index === 2 && <MapPin className="h-5 w-5 text-primary" />}
                      {index === 3 && <Users className="h-5 w-5 text-primary" />}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {tip.content}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
              {t("Explore by District", "జిల్లా వారీగా అన్వేషించండి")}
            </h2>
            <p className="text-muted-foreground">
              {t(
                "Each district has its own unique attractions and character.",
                "ప్రతి జిల్లాకు దాని స్వంత ప్రత్యేక ఆకర్షణలు మరియు స్వభావం ఉన్నాయి."
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {districts.map((district) => (
              <Link key={district.id} href={`/districts/${district.id}`}>
                <Card className="hover-elevate cursor-pointer h-full">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h3 className="font-heading font-semibold text-foreground">
                        {language === "te" ? district.nameTelugu : district.name}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {language === "te" ? district.taglineTelugu : district.tagline}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {district.attractions.length} {t("spots", "ప్రదేశాలు")}
                      </Badge>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
            {t("Responsible Tourism", "బాధ్యతాయుతమైన పర్యాటకం")}
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {t(
              "We encourage all visitors to respect local customs, preserve heritage sites, and support local communities. When visiting temples, please follow dress codes and maintain silence during prayers. Help us keep Rayalaseema beautiful for future generations.",
              "మేము సందర్శకులందరినీ స్థానిక ఆచారాలను గౌరవించమని, వారసత్వ ప్రదేశాలను సంరక్షించమని మరియు స్థానిక సమాజాలకు మద్దతు ఇవ్వమని ప్రోత్సహిస్తాము. దేవాలయాలను సందర్శించేటప్పుడు, దయచేసి దుస్తుల నియమాలను పాటించండి మరియు ప్రార్థనల సమయంలో నిశ్శబ్దంగా ఉండండి."
            )}
          </p>
          <Link href="/contact" data-testid="link-tourism-contact">
            <Button className="gap-2" data-testid="button-tourism-contact">
              {t("Have Questions? Contact Us", "ప్రశ్నలు ఉన్నాయా? మమ్మల్ని సంప్రదించండి")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
