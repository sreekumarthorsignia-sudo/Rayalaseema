import { Badge } from "@/components/ui/badge";
import { DistrictCard } from "@/components/DistrictCard";
import { useLanguage } from "@/lib/language-context";
import { districts } from "@/lib/data";

export default function Districts() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <section className="relative py-16 sm:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              {t("Rayalaseema Region", "రాయలసీమ ప్రాంతం")}
            </Badge>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-foreground mb-6">
              {t("The Four Districts", "నాలుగు జిల్లాలు")}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t(
                "Rayalaseema comprises four districts in southern Andhra Pradesh, each with its unique cultural heritage, historical significance, and natural beauty. From ancient temples to magnificent forts, explore what makes each district special.",
                "రాయలసీమ దక్షిణ ఆంధ్రప్రదేశ్‌లోని నాలుగు జిల్లాలను కలిగి ఉంది, ప్రతి ఒక్కటి దాని ప్రత్యేక సాంస్కృతిక వారసత్వం, చారిత్రక ప్రాముఖ్యత మరియు సహజ సౌందర్యంతో ఉంటుంది."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {districts.map((district) => (
              <DistrictCard key={district.id} district={district} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground mb-8 text-center">
            {t("About the Rayalaseema Region", "రాయలసీమ ప్రాంతం గురించి")}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                {t("Historical Significance", "చారిత్రక ప్రాముఖ్యత")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "Rayalaseema, meaning 'Land of Rocks' in Telugu, has been home to several great dynasties including the Vijayanagara Empire. The region is dotted with ancient temples, magnificent forts, and rock-cut monuments that speak of its glorious past.",
                  "రాయలసీమ, తెలుగులో 'రాళ్ల భూమి' అని అర్థం, విజయనగర సామ్రాజ్యంతో సహా అనేక గొప్ప రాజవంశాలకు నిలయంగా ఉంది. ఈ ప్రాంతం దాని ఘనమైన గతాన్ని చెప్పే పురాతన దేవాలయాలు, అద్భుతమైన కోటలు మరియు రాతి-కట్ స్మారక చిహ్నాలతో నిండి ఉంది."
                )}
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                {t("Cultural Heritage", "సాంస్కృతిక వారసత్వం")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(
                  "The region is known for its unique cultural traditions, including the distinctive Rayalaseema cuisine, folk arts, and festivals. The people are known for their warmth, hospitality, and deep connection to their land and traditions.",
                  "ఈ ప్రాంతం దాని ప్రత్యేక సాంస్కృతిక సంప్రదాయాలకు ప్రసిద్ధి చెందింది, వీటిలో విలక్షణమైన రాయలసీమ వంటకాలు, జానపద కళలు మరియు పండుగలు ఉన్నాయి. ప్రజలు తమ వెచ్చదనం, ఆతిథ్యం మరియు వారి భూమి మరియు సంప్రదాయాలతో లోతైన సంబంధానికి ప్రసిద్ధి చెందారు."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
