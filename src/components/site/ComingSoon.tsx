import { Sprout } from "lucide-react";
import { DEFAULT_LOGO } from "@/components/site/Layout";
import { SITE_NAME } from "@/lib/site-config";

export function ComingSoon() {
  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-forest via-primary to-primary-light px-6 text-center text-forest-foreground">
      <div className="pointer-events-none absolute -top-24 -start-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 -end-24 h-96 w-96 rounded-full bg-gold-light/10 blur-3xl" aria-hidden />

      <div className="mb-8 rounded-3xl bg-white p-4 shadow-2xl">
        <img src={DEFAULT_LOGO} alt={SITE_NAME} width={142} height={147} className="h-24 w-auto" />
      </div>

      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-sm font-semibold text-gold-light">
        <Sprout className="h-4 w-4" aria-hidden /> قريباً
      </span>

      <h1 className="text-4xl font-bold leading-tight md:text-6xl">موقعنا قيد التجهيز</h1>
      <p className="mt-2 text-xl font-semibold tracking-widest text-gold md:text-2xl" dir="ltr">
        COMING SOON
      </p>
      <p className="mt-6 max-w-xl text-base leading-8 text-forest-foreground/85 md:text-lg">
        نعمل حالياً على تجهيز منصة سلالة للتدريب الزراعي والاستشارات وريادة الأعمال لنقدم لكم تجربة متكاملة. ترقبوا الإطلاق قريباً.
      </p>
    </main>
  );
}
