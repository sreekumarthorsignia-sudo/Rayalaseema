import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import type { LearningResource } from "@shared/schema";
import { Code, Briefcase, Monitor, Beaker, ExternalLink } from "lucide-react";

interface LearningCardProps {
  resource: LearningResource;
}

const categoryConfig = {
  coding: { label: "Coding & Tech", labelTe: "కోడింగ్ & టెక్", icon: Code, color: "bg-violet-500/10 text-violet-700 dark:text-violet-400" },
  career: { label: "Career Skills", labelTe: "కెరీర్ నైపుణ్యాలు", icon: Briefcase, color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  digital: { label: "Digital Literacy", labelTe: "డిజిటల్ అక్షరాస్యత", icon: Monitor, color: "bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  science: { label: "Science", labelTe: "సైన్స్", icon: Beaker, color: "bg-rose-500/10 text-rose-700 dark:text-rose-400" },
};

export function LearningCard({ resource }: LearningCardProps) {
  const { language, t } = useLanguage();
  const config = categoryConfig[resource.category];
  const Icon = config.icon;

  return (
    <Card className="h-full hover-elevate" data-testid={`card-resource-${resource.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-lg ${config.color} shrink-0`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <Badge variant="secondary" className="text-xs mb-3">
              {language === "te" ? config.labelTe : config.label}
            </Badge>
            <h3 className="font-heading font-semibold text-foreground mb-2">
              {language === "te" ? resource.titleTelugu : resource.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {language === "te" ? resource.descriptionTelugu : resource.description}
            </p>
            {resource.externalUrl ? (
              <a href={resource.externalUrl} target="_blank" rel="noopener noreferrer" data-testid={`link-resource-${resource.id}`}>
                <Button variant="outline" size="sm" className="gap-2" data-testid={`button-learn-${resource.id}`}>
                  {t("Start Learning", "నేర్చుకోండి")}
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </a>
            ) : (
              <Button variant="outline" size="sm" data-testid={`button-learn-${resource.id}`}>
                {t("Learn More", "మరింత తెలుసుకోండి")}
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
