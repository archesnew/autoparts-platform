import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#17191b] px-4 py-12 text-[#f1f0eb]">
      <div className="w-full max-w-lg border border-[#383e41] bg-[#1e2124] p-8 text-center shadow-2xl">
        <Link href="/" aria-label="ZAPTUT.PRO — на главную" className="mx-auto block w-44">
          <BrandLogo variant="dark" className="w-full" priority />
        </Link>
        <p className="mt-8 font-mono text-5xl font-black tracking-tight text-[#ff6428] tabular-nums">
          404
        </p>
        <h1 className="mt-3 text-xl font-black uppercase tracking-tight text-[#f1f0eb] sm:text-2xl">
          Страница не найдена
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#888b8d]">
          Запрошенный адрес устарел, был перемещён или введён с опечаткой. Воспользуйтесь поиском деталей в каталоге или вернитесь на главную страницу.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/catalog"
            className="inline-flex min-h-11 items-center justify-center bg-[#ff6428] px-6 text-xs font-black uppercase tracking-wider text-[#17191b] transition hover:bg-[#ff7a45]"
          >
            Перейти в каталог →
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center border border-[#414749] bg-[#17191b] px-6 text-xs font-bold uppercase tracking-wider text-[#f1f0eb] transition hover:border-[#ff6428] hover:text-[#ff6428]"
          >
            На главную
          </Link>
        </div>
      </div>
    </main>
  );
}
