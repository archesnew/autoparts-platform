import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Каталог автозапчастей — ZAPTUT.PRO",
  description: "Поиск и подбор автозапчастей по марке автомобиля, OEM-артикулу и VIN. Новые детали, аналоги и предложения с авторазборок России, Беларуси и Польши.",
  alternates: { canonical: "/catalog" },
  openGraph: {
    title: "Каталог автозапчастей — ZAPTUT.PRO",
    description: "Поиск автозапчастей по автомобилю, OEM-артикулу и VIN в России, Беларуси и Польше.",
    url: "/catalog",
  },
};

export default function CatalogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
