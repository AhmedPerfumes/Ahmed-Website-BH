// import Loader from "@/components/loader/Loader";
import HomePage8 from "./(homes)/home-8/page";
import {useTranslations} from 'next-intl';

// export const metadata = {
//   title: "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
//   description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
//   icons: {
//       icon: "/assets/images/ahmed-favicons.png",
//   },
// };

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "en";
  const isAr = locale === "ar";

  const defaultTitle = isAr
    ? "تسوّق أفضل العطور أونلاين في البحرين | عطور أحمد المغربي"
    : "Buy Best Perfumes Online in Bahrain | Ahmed Al Maghribi Perfumes";

  const defaultDesc = isAr
    ? "استمتع بتجربة شراء العطور عبر الإنترنت في البحرين من أحمد المغربي. اكتشف العطور العربية الفاخرة والعود والبخور والزيوت المركزة. تسوق عطرك المفضل اليوم."
    : "Buy perfume online in Bahrain at Ahmed Al Maghribi. Explore luxury Arabic perfumes, oud, bakhoor and concentrated oils. Shop your favourite fragrances today.";

  return {
    title: defaultTitle,
    description: defaultDesc,
    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },
  };
}
export default function Home() {
  const t = useTranslations();
  return (
    <>
    {/* <Loader/> */}
      {/* <h1>{t('title')}</h1> */}
      <HomePage8 />
    </>
  );
}
