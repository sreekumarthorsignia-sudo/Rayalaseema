import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import type { Service } from "@shared/schema";
import { Globe, Smartphone, Users, Check, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  service: Service;
}

const serviceIcons: Record<string, typeof Globe> = {
  "custom-websites": Globe,
  "mobile-apps": Smartphone,
  "digital-solutions": Users,
};

export function ServiceCard({ service }: ServiceCardProps) {
  const { t } = useLanguage();
  const Icon = serviceIcons[service.id] || Globe;

  return (
    <Card className="h-full hover-elevate" data-testid={`card-service-${service.id}`}>
      <CardHeader className="pb-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground">
          {service.title}
        </h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {service.description}
        </p>
        <ul className="space-y-2">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-primary shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/contact?type=service" data-testid={`link-quote-${service.id}`}>
          <Button variant="outline" className="w-full gap-2 mt-4" data-testid={`button-quote-${service.id}`}>
            {t("Request Quote", "కోట్ కోరండి")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
