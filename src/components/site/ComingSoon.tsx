import { DEFAULT_LOGO } from "@/components/site/Layout";
import { SITE_NAME } from "@/lib/site-config";

export function ComingSoon() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#fdf6e3] px-6 text-center text-primary">
      <img src={DEFAULT_LOGO} alt={SITE_NAME} width={512} height={512} className="h-56 w-56 rounded-full md:h-72 md:w-72" />
      <h1 className="mt-8 text-3xl font-bold md:text-5xl">موقعنا قيد التنفيذ</h1>
      <p className="mt-3 text-xl font-semibold tracking-[0.3em] text-gold-dark md:text-2xl" dir="ltr">
        COMING SOON
      </p>
    </main>
  );
}
