import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LearningCard } from "@/components/LearningCard";
import { useLanguage } from "@/lib/language-context";
import { learningResources } from "@/lib/data";
import { GraduationCap, Code, Briefcase, Monitor, Beaker, Heart, Lightbulb, Users } from "lucide-react";

type Category = "all" | "coding" | "career" | "digital" | "science";

const categories: { id: Category; label: string; labelTe: string; icon: typeof Code }[] = [
  { id: "all", label: "All Resources", labelTe: "అన్ని వనరులు", icon: GraduationCap },
  { id: "coding", label: "Coding & Tech", labelTe: "కోడింగ్ & టెక్", icon: Code },
  { id: "career", label: "Career Skills", labelTe: "కెరీర్ నైపుణ్యాలు", icon: Briefcase },
  { id: "digital", label: "Digital Literacy", labelTe: "డిజిటల్ అక్షరాస్యత", icon: Monitor },
  { id: "science", label: "Science", labelTe: "సైన్స్", icon: Beaker },
];

export default function Learn() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredResources = activeCategory === "all"
    ? learningResources
    : learningResources.filter(r => r.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-16 sm:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                <Heart className="h-3 w-3 mr-1" />
                {t("100% Free", "100% ఉచితం")}
              </Badge>
            </div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-6">
              {t("Free Learning Hub", "ఉచిత అభ్యాస కేంద్రం")}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "Quality education should be accessible to everyone. Explore our curated collection of free learning resources designed to help students and young professionals in Rayalaseema build valuable skills.",
                "నాణ్యమైన విద్య అందరికీ అందుబాటులో ఉండాలి. రాయలసీమలో విద్యార్థులు మరియు యువ వృత్తి నిపుణులకు విలువైన నైపుణ్యాలను నిర్మించడంలో సహాయపడటానికి రూపొందించబడిన మా క్యూరేట్ చేసిన ఉచిత అభ్యాస వనరుల సేకరణను అన్వేషించండి."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 border-b border-border sticky top-16 bg-background z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.id)}
                  className="gap-2"
                  data-testid={`filter-${cat.id}`}
                >
                  <Icon className="h-4 w-4" />
                  {language === "te" ? cat.labelTe : cat.label}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {t("No resources found in this category.", "ఈ వర్గంలో వనరులు కనుగొనబడలేదు.")}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredResources.map((resource) => (
                <LearningCard key={resource.id} resource={resource} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {t("Self-Paced Learning", "స్వీయ-వేగ అభ్యాసం")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  "Learn at your own speed, on your own schedule. All resources are available 24/7.",
                  "మీ స్వంత వేగంతో, మీ స్వంత షెడ్యూల్‌లో నేర్చుకోండి. అన్ని వనరులు 24/7 అందుబాటులో ఉన్నాయి."
                )}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {t("Community Support", "సమాజ మద్దతు")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  "Have questions? Reach out through our contact page. We're here to help guide your learning journey.",
                  "ప్రశ్నలు ఉన్నాయా? మా సంప్రదింపు పేజీ ద్వారా సంప్రదించండి. మీ అభ్యాస ప్రయాణానికి మార్గదర్శకత్వం చేయడానికి మేము ఇక్కడ ఉన్నాము."
                )}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                {t("Practical Skills", "ఆచరణాత్మక నైపుణ్యాలు")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(
                  "Focus on skills that matter in the real world. Build your career with practical knowledge.",
                  "వాస్తవ ప్రపంచంలో ముఖ్యమైన నైపుణ్యాలపై దృష్టి పెట్టండి. ఆచరణాత్మక జ్ఞానంతో మీ కెరీర్‌ను నిర్మించుకోండి."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
            {t("A Note to Students", "విద్యార్థులకు సందేశం")}
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-4 text-left">
            <p>
              {t(
                "We created this platform because we believe every student in Rayalaseema deserves access to quality learning resources, regardless of their economic background. These resources are completely free - there are no hidden fees, no premium content behind paywalls.",
                "ఆర్థిక నేపథ్యంతో సంబంధం లేకుండా రాయలసీమలోని ప్రతి విద్యార్థి నాణ్యమైన అభ్యాస వనరులకు ప్రాప్యత పొందడానికి అర్హులని మేము నమ్ముతాము కాబట్టి మేము ఈ ప్లాట్‌ఫారమ్‌ను సృష్టించాము."
              )}
            </p>
            <p>
              {t(
                "Take your time, explore different topics, and don't hesitate to ask questions. Your curiosity and dedication are your greatest assets. We're rooting for your success!",
                "మీ సమయం తీసుకోండి, వివిధ అంశాలను అన్వేషించండి మరియు ప్రశ్నలు అడగడానికి వెనుకాడకండి. మీ ఆసక్తి మరియు అంకితభావం మీ గొప్ప ఆస్తులు. మీ విజయం కోసం మేము మద్దతు ఇస్తున్నాము!"
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
