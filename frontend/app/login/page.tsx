"use client"

import Link from "next/link"
import { AuthForm } from "@/components/auth-form"
import { Layers } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function LoginPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-accent/10 to-chart-2/5 p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-md">
        <div className="bg-card rounded-xl shadow-lg p-8 space-y-6 animate-fade-in border border-border">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-chart-4 rounded-xl flex items-center justify-center shadow-lg">
                <Layers className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground">{t("welcomeTitle")}</h1>
            <p className="text-muted-foreground">{t("login")}</p>
          </div>

          <AuthForm mode="login" />

          <div className="text-center text-sm text-muted-foreground">
            {t("dontHaveAccount")}{" "}
            <Link href="/register" className="text-primary hover:underline font-medium">
              {t("signUp")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
