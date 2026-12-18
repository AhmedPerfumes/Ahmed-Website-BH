import Footer14 from "@/components/footers/Footer14";
import MobileFooter2 from "@/components/footers/MobileFooter2";


import Header14 from "@/components/headers/Header14";


import React from "react";
// import Loader from "@/components/loader/Loader";
import CityWalk from "@/components/campagin/Citywalk";

// export const metadata = {
//   title: "Perfumes | Buy Best Perfumes Online | Ahmed Perfume",
//   description: "Buy Best Perfumes Online Ahmed Perfume",
//   icons: {
//     icon: 'https://www.ahmedalmaghribi.com/wp-content/uploads/2021/08/Ahmed-Logo-e1631552829722-100x100.png',
//   },
// };

export async function generateMetadata({ params }) {
  const { locale } = params;

  const isAr = locale === "ar";

  const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://bh.ahmedalmaghribi.com";

  const canonicalUrl = `${baseUrl}/${locale}/sale`;

  const defaultTitle = isAr
    ? "تخفيضات | اشترِ العطور عبر الإنترنت | عطور في البحرين"
    : "Sale | Buy Perfumes Online | Perfumes in Bahrain";

  const defaultDesc = isAr
    ? "وفّر عند شراء عطور أحمد المغربي والعود والبخور والزيوت العطرية المركزة في البحرين. اشترِ العطور عبر الإنترنت خلال تخفيضاتنا. اعثر على عطرك المميز اليوم!"
    : "Save on Ahmed Al Maghribi perfumes, oud, bakhoor & concentrated oil in Bahrain. Buy perfume online during our sale. Find your signature scent today!";

  return {
    metadataBase: new URL(baseUrl),
    title: defaultTitle,
    description: defaultDesc,
    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },
    alternates: {
      canonical: canonicalUrl,

      languages: {
        en: `${baseUrl}/en/sale`,
        ar: `${baseUrl}/ar/sale`,
        "x-default": `${baseUrl}/en/sale`,
      },
    },
  };
}

const Citywalk = () => {
  return (
    <>
      {/* <Loader/> */}
      <Header14 />
      <CityWalk/>
    
      <section className="d-none d-lg-block" style={{ height: "100%" }}>
        <Footer14 />
      </section>
      <section className="d-sm-block d-md-none bg-dark pt-5  ">
        <div className="MobileFooter">
          <MobileFooter2/>
        </div>
      </section>
    </>
  );
}

export default Citywalk;
