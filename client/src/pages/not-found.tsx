import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/language-context";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6 pb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                {t("Page Not Found", "పేజీ కనుగొనబడలేదు")}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {t(
                  "The page you’re looking for doesn’t exist or may have moved. Please check the URL or return to the homepage.",
                  "మీరు వెతుకుతున్న పేజీ లేదు లేదా తరలించబడింది. దయచేసి URLని తనిఖీ చేయండి లేదా హోమ్‌పేజీకి తిరిగి వెళ్ళండి."
                )}
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                {t("Back to Home", "హోమ్‌కి తిరిగి వెళ్ళండి")}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
