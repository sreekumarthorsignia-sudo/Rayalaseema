import { Link, useParams } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { districts } from "@/lib/data";
import { ChevronLeft, MapPin } from "lucide-react";

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function TempleDetail() {
  const { districtId, slug } = useParams<{ districtId: string; slug: string }>();
  const { t, language } = useLanguage();

  const district = districts.find((d) => d.id === districtId);
  const attraction = district?.attractions.find(
    (a) => slugify(a.name) === slug
  );

  if (!district || !attraction) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="font-heading font-bold text-2xl text-foreground">
            {t("Place Not Found", "స్థలం కనుగొనబడలేదు")}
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

  return (
    <div className="min-h-screen bg-background">
      <section className="py-10 sm:py-14 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav
            className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-4"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              {t("Home", "హోమ్")}
            </Link>
            <span>/</span>
            <Link
              href="/districts"
              className="hover:text-foreground transition-colors"
            >
              {t("Districts", "జిల్లాలు")}
            </Link>
            <span>/</span>
            <Link
              href={`/districts/${district.id}`}
              className="hover:text-foreground transition-colors"
            >
              {language === "te" ? district.nameTelugu : district.name}
            </Link>
            <span>/</span>
            <span className="text-foreground">
              {language === "te" ? attraction.nameTelugu : attraction.name}
            </span>
          </nav>

          <Badge variant="secondary" className="mb-3">
            {t("Temple & Pilgrimage", "దేవాలయాలు & తీర్థయాత్ర")}
          </Badge>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
            {language === "te" ? attraction.nameTelugu : attraction.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>
                {attraction.location ||
                  (language === "te"
                    ? district.nameTelugu
                    : district.name)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <h2 className="font-heading font-semibold text-xl text-foreground mb-2">
              {t("About this place", "ఈ స్థలం గురించి")}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {attraction.longDescription || attraction.description}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {attraction.visitingHours && (
              <div>
                <h3 className="font-heading font-semibold text-sm text-foreground mb-1">
                  {t("Visiting hours", "సందర్శించగల సమయం")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {attraction.visitingHours}
                </p>
              </div>
            )}
            {attraction.bestTimeToVisit && (
              <div>
                <h3 className="font-heading font-semibold text-sm text-foreground mb-1">
                  {t("Best time to visit", "సందర్శించడానికి ఉత్తమ సమయం")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {attraction.bestTimeToVisit}
                </p>
              </div>
            )}
          </div>

          {attraction.tips && (
            <div>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-2">
                {t("Visitor tips", "సందర్శకుల సూచనలు")}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {attraction.tips}
              </p>
            </div>
          )}

          <div className="pt-4">
            <Link href={`/districts/${district.id}`}>
              <Button variant="outline" className="gap-2">
                <ChevronLeft className="h-4 w-4" />
                {t("Back to district", "జిల్లాకు తిరిగి వెళ్లండి")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


