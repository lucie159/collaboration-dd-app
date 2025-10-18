"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Layers, ArrowRight, Sparkles, Zap, Users, Palette } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      <div className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 bg-gradient-to-br from-primary to-chart-1 rounded-xl flex items-center justify-center shadow-lg">
              <Layers className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
              DesignSync
            </span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/login">
              <Button variant="ghost" size="lg">
                {t("signIn")}
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="shadow-lg bg-gradient-to-r from-primary to-chart-1 hover:opacity-90">
                {t("getStarted")}
              </Button>
            </Link>
          </div>
        </nav>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent/20 to-chart-3/20 rounded-full text-sm font-semibold text-foreground border border-accent/30">
            <Sparkles className="h-4 w-4 text-accent" />
            <span>{t("welcomeTitle")}</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-foreground leading-tight text-balance tracking-tight">
            {t("welcomeSubtitle")}
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Inspectez les designs, exportez les tokens et collaborez en temps réel avec votre équipe
          </p>

          <div className="flex items-center justify-center gap-4 pt-6">
            <Link href="/register">
              <Button
                size="lg"
                className="text-lg h-14 px-8 shadow-xl bg-gradient-to-r from-primary to-chart-1 hover:opacity-90"
              >
                {t("getStarted")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 border-2 bg-transparent">
                {t("signIn")}
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-16 max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="h-12 w-12 bg-gradient-to-br from-primary/20 to-chart-1/20 rounded-xl flex items-center justify-center mb-4">
                <Palette className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Inspection Design</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Inspectez couleurs, typographie et espacements en un clic
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="h-12 w-12 bg-gradient-to-br from-chart-2/20 to-chart-3/20 rounded-xl flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-chart-2" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Export de Tokens</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Exportez vos tokens en JSON, CSS ou Tailwind instantanément
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="h-12 w-12 bg-gradient-to-br from-chart-4/20 to-chart-5/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-chart-4" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Collaboration</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Discutez et commentez en temps réel avec votre équipe
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
