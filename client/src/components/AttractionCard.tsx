import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/language-context";
import type { Attraction } from "@shared/schema";
import { Landmark, Trees, Mountain, MapPin } from "lucide-react";

interface AttractionCardProps {
  attraction: Attraction;
}

const categoryConfig = {
  temples: {
    label: "Temples",
    labelTe: "దేవాలయాలు",
    icon: Landmark,
    color: "bg-primary/10 text-primary"
  },
  heritage: {
    label: "Heritage",
    labelTe: "వారసత్వం",
    icon: MapPin,
    color: "bg-secondary text-secondary-foreground"
  },
  nature: {
    label: "Nature",
    labelTe: "ప్రకృతి",
    icon: Trees,
    color: "bg-muted text-muted-foreground"
  },
  adventure: {
    label: "Adventure",
    labelTe: "సాహసం",
    icon: Mountain,
    color: "bg-accent text-accent-foreground"
  },
};

export function AttractionCard({ attraction }: AttractionCardProps) {
  const { language, t } = useLanguage();
  const config = categoryConfig[attraction.category];
  const Icon = config.icon;
  const testId = attraction.name.toLowerCase().replace(/\s+/g, '-');

  return (
    <Card
      className="h-full hover-elevate cursor-pointer"
      data-testid={`card-attraction-${testId}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-lg ${config.color} shrink-0`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                {language === "te" ? config.labelTe : config.label}
              </Badge>
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">
              {language === "te" ? attraction.nameTelugu : attraction.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
              {attraction.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
