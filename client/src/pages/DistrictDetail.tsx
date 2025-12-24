import { useParams, Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AttractionCard } from "@/components/AttractionCard";
import { useLanguage } from "@/lib/language-context";
import { districts } from "@/lib/data";
import { ChevronLeft, MapPin } from "lucide-react";

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function DistrictDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  
  const district = districts.find(d => d.id === id);
  
  if (!district) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading font-bold text-2xl text-foreground mb-4">
            {t("District Not Found", "జిల్లా కనుగొనబడలేదు")}
          </h1>
          <Link href="/districts">
            <Button variant="outline" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              {t("Back to Districts", "జిల్లాలకు తిరిగి వెళ్ళండి")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const temples = district.attractions.filter(a => a.category === "temples");
  const heritage = district.attractions.filter(a => a.category === "heritage");
  const nature = district.attractions.filter(a => a.category === "nature");
  const adventure = district.attractions.filter(a => a.category === "adventure");

  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[50vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <img
            // Prefer hero image from data; fall back to card image if needed.
            src={district.heroImageUrl || district.cardImageUrl || ""}
            alt={`${district.name} district landscape`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-12 w-full">
          <nav className="flex items-center gap-2 text-white/80 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors" data-testid="link-breadcrumb-home">
              {t("Home", "హోమ్")}
            </Link>
            <span>/</span>
            <Link href="/districts" className="hover:text-white transition-colors" data-testid="link-breadcrumb-districts">
              {t("Districts", "జిల్లాలు")}
            </Link>
            <span>/</span>
            <span className="text-white" data-testid="text-breadcrumb-current">{language === "te" ? district.nameTelugu : district.name}</span>
          </nav>
          
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="h-5 w-5 text-white/80" />
            <span className="text-white/80">Rayalaseema, Andhra Pradesh</span>
          </div>
          
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-2">
            {language === "te" ? district.nameTelugu : district.name}
          </h1>
          <p className="text-xl text-white/90">
            {language === "te" ? district.taglineTelugu : district.tagline}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <Badge variant="secondary" className="mb-4">
              {t("Overview", "అవలోకనం")}
            </Badge>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {language === "te" ? district.descriptionTelugu : district.description}
            </p>
          </div>

          {temples.length > 0 && (
            <div className="mb-12">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                  {temples.length}
                </span>
                {t("Temples & Pilgrimage", "దేవాలయాలు & తీర్థయాత్ర")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {temples.map((attraction, index) => {
                  const slug = slugify(attraction.name);
                  return (
                    <Link
                      key={index}
                      href={`/districts/${district.id}/attractions/${slug}`}
                    >
                      <AttractionCard attraction={attraction} />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {heritage.length > 0 && (
            <div className="mb-12">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground text-sm font-bold">
                  {heritage.length}
                </span>
                {t("Historic Sites & Forts", "చారిత్రక ప్రదేశాలు & కోటలు")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {heritage.map((attraction, index) => {
                  const slug = slugify(attraction.name);
                  return (
                    <Link
                      key={index}
                      href={`/districts/${district.id}/attractions/${slug}`}
                    >
                      <AttractionCard attraction={attraction} />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {nature.length > 0 && (
            <div className="mb-12">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground text-sm font-bold">
                  {nature.length}
                </span>
                {t("Nature & Wildlife", "ప్రకృతి & వన్యప్రాణులు")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {nature.map((attraction, index) => {
                  const slug = slugify(attraction.name);
                  return (
                    <Link
                      key={index}
                      href={`/districts/${district.id}/attractions/${slug}`}
                    >
                      <AttractionCard attraction={attraction} />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {adventure.length > 0 && (
            <div className="mb-12">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold">
                  {adventure.length}
                </span>
                {t("Adventure & Exploration", "సాహసం & అన్వేషణ")}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {adventure.map((attraction, index) => {
                  const slug = slugify(attraction.name);
                  return (
                    <Link
                      key={index}
                      href={`/districts/${district.id}/attractions/${slug}`}
                    >
                      <AttractionCard attraction={attraction} />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-center pt-8">
            <Link href="/districts" data-testid="link-back-districts">
              <Button variant="outline" className="gap-2" data-testid="button-back-districts">
                <ChevronLeft className="h-4 w-4" />
                {t("Back to All Districts", "అన్ని జిల్లాలకు తిరిగి వెళ్ళండి")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
