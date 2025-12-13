import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";
import { MapPin, Mail, Heart } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-sm">R</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-foreground">Rayalaseema</span>
                <span className="text-muted-foreground text-sm">.info</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(
                "A community-driven initiative providing free educational resources and tourism information for the Rayalaseema region.",
                "రాయలసీమ ప్రాంతానికి ఉచిత విద్యా వనరులు మరియు పర్యాటక సమాచారాన్ని అందించే సమాజ-ఆధారిత కార్యక్రమం."
              )}
            </p>
            <div className="flex items-center gap-1 mt-4 text-sm text-muted-foreground">
              <Heart className="h-3 w-3 text-primary" />
              <span>{t("No ads. Always free.", "ప్రకటనలు లేవు. ఎల్లప్పుడూ ఉచితం.")}</span>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              {t("Districts", "జిల్లాలు")}
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Anantapur", nameTe: "అనంతపురం", href: "/districts/anantapur" },
                { name: "Kurnool", nameTe: "కర్నూలు", href: "/districts/kurnool" },
                { name: "Kadapa", nameTe: "కడప", href: "/districts/kadapa" },
                { name: "Chittoor", nameTe: "చిత్తూరు", href: "/districts/chittoor" },
              ].map((district) => (
                <li key={district.href}>
                  <Link
                    href={district.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${district.name.toLowerCase()}`}
                  >
                    {t(district.name, district.nameTe)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              {t("Quick Links", "త్వరిత లింక్‌లు")}
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Tourism Guide", nameTe: "పర్యాటక గైడ్", href: "/tourism" },
                { name: "Free Learning", nameTe: "ఉచిత అభ్యాసం", href: "/learn" },
                { name: "Our Services", nameTe: "మా సేవలు", href: "/services" },
                { name: "Contact Us", nameTe: "మమ్మల్ని సంప్రదించండి", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {t(link.name, link.nameTe)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              {t("Connect", "కనెక్ట్")}
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  {t("Rayalaseema, Andhra Pradesh, India", "రాయలసీమ, ఆంధ్రప్రదేశ్, భారతదేశం")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <a
                  href="mailto:info@rayalaseema.info"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-email"
                >
                  info@rayalaseema.info
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            {t(
              "Made with care for the people of Rayalaseema",
              "రాయలసీమ ప్రజల కోసం ఆప్యాయంగా తయారు చేయబడింది"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
