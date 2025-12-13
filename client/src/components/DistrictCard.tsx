import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { District } from "@shared/schema";

interface DistrictCardProps {
  district: District;
}

const districtImages: Record<string, string> = {
  anantapur: "https://images.unsplash.com/photo-1590136299033-83e0b2a7a168?w=600&q=80",
  kurnool: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  kadapa: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
  chittoor: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80",
};

export function DistrictCard({ district }: DistrictCardProps) {
  const { language, t } = useLanguage();

  return (
    <Link href={`/districts/${district.id}`} data-testid={`link-district-${district.id}`}>
      <Card className="group overflow-hidden hover-elevate cursor-pointer h-full" data-testid={`card-district-${district.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={districtImages[district.id]}
            alt={`${district.name} district landscape`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="h-4 w-4 text-white/80" />
              <span className="text-white/80 text-sm">Rayalaseema</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-white">
              {language === "te" ? district.nameTelugu : district.name}
            </h3>
          </div>
        </div>
        <CardContent className="p-4">
          <p className="text-sm font-medium text-primary mb-2">
            {language === "te" ? district.taglineTelugu : district.tagline}
          </p>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary" className="text-xs">
              {district.attractions.length} {t("Attractions", "ఆకర్షణలు")}
            </Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1 group-hover:text-primary transition-colors">
              {t("Explore", "అన్వేషించండి")}
              <ChevronRight className="h-4 w-4" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
