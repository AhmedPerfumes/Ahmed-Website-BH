import Svgs from "@/components/common/Svgs";
import "react-tooltip/dist/react-tooltip.css";
import "../../public/assets/css/plugins/swiper.min.css";
import "../../public/assets/sass/style.scss";
import "rc-slider/assets/index.css";
import "tippy.js/dist/tippy.css";
import LoginFormPopup from "@/components/common/LoginFormPopup";
import ScrollTop from "@/components/common/ScrollTop";
import Context from "@/context/Context";
import { MenuProvider } from "@/context/MenuContext";
import { UserProvider } from "@/context/UserContext";
import CartDrawer from "@/components/shopCartandCheckout/CartDrawer";
import SiteMap from "@/components/modals/SiteMap";
import NewsLetter from "@/components/modals/NewsLetter";
import MobileHeader from "@/components/headers/MobileHeader";
import SizeGuide from "@/components/modals/SizeGuide";
import Delivery from "@/components/modals/Delivery";
import CustomerLogin from "@/components/asides/CustomerLogin";
import ProductDescription from "@/components/asides/ProductDescription";
import ProductAdditionalInformation from "@/components/asides/ProductAdditionalInformation";
import ProductReviews from "@/components/asides/ProductReviews";
import MobileFooter1 from "@/components/footers/MobileFooter1";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { FacebookPixelEvents } from "@/components/Metapixel";
import Head from "next/head";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
import IntlProviderClient from "./IntlProviderClient";

// export const metadata = {
//     title: "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
//     description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
//     icons: {
//         icon: "/assets/images/ahmed-favicons.png",
//     },
//   };

const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "https://bh.ahmedalmaghribi.com";

export async function generateMetadata({ params: { locale } }) {
  const isAr = locale === "ar";

  const defaultTitle = isAr ? "	تسوّق أفضل العطور أونلاين | أحمد المغربي للعطور" : "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes";

  const defaultDesc = isAr ? "	تسوّق أفضل العطور عبر الإنترنت من أحمد المغربي للعطور." : "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.";

  return {
    metadataBase: new URL(baseUrl),

    title: defaultTitle,

    description:
      defaultDesc,

    openGraph: {
      type: "website",
      url: `/${locale}`,
      locale: isAr ? "ar_BH" : "en_BH",
      siteName: "Ahmed Al Maghribi Perfumes",
      title: defaultTitle,
      description: defaultDesc,
      images: [
        {
          url: `${baseUrl}/assets/images/about/ahmed-logo.png`,
          width: 500,
          height: 500,
          type: "image/png",
          alt: "Ahmed Al Maghribi Perfumes — Luxury Fragrance House",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDesc,
      site: "@AhmedPerfumes",
      images: [`${baseUrl}/assets/images/about/ahmed-logo.png`],
    },

    icons: {
      icon: "/assets/images/ahmed-favicons.png",
    },

    alternates: {
      canonical: `/${locale}`,

      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        "x-default": `${baseUrl}/en`,
      },
    },
  };
}

// Import English font
const englishFont = localFont({
    src: "../../public/assets/fonts/wulkan/WulkanDisplayRegular.ttf",
});

// Import Arabic font
const arabicFont = localFont({
    src: "../../public/assets/fonts/alexandria-arabic/static/Alexandria-Regular.ttf",
});

// Import secondary font
const sofiaFont = localFont({
    src: "../../public/assets/fonts/kanit/Kanit-Regular.ttf",
});

export default async function LocaleLayout({ children, params: { locale } }) {
    if (!routing.locales.includes(locale)) {
        notFound();
    }

    // Select the font based on locale or other conditions
    let selectedFont = englishFont;

    if (locale === "ar") {
        selectedFont = arabicFont;
    } else if (locale === "secondary") {
        selectedFont = sofiaFont; // Apply Sofia Pro Regular as a secondary font
    }

    // Fetch translation messages
    const messages = await getMessages();
    const GTM_ID = "GTM-5MW45MFQ";

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": `${baseUrl}/#organization`,
                name: "Ahmed Al Maghribi Perfumes",
                url: baseUrl,
                logo: {
                    "@type": "ImageObject",
                    url: `${baseUrl}/assets/images/logo/Logo%20for%20website%20desktop.png`,
                },
                sameAs: [
                    "https://www.instagram.com/ahmedalmaghribiperfumesbahrain/",
                    "https://www.facebook.com/profile.php?id=61584181021744",
                    "https://www.tiktok.com/@ahmedalmaghribibahrain",
                    "https://www.youtube.com/channel/UCzUsyi2q3zCR4YTeAA1okkg",
                    "https://www.snapchat.com/@ahmedperfumebah",
                    "https://x.com/AhmedPerfumes",
                ],
                contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer service",
                    telephone: "+97339458321 / +97339496644",
                    email: "info.bahrain@ahmedalmaghribi.com",
                    areaServed: "BH",
                    availableLanguage: ["Arabic", "English"],
                },
            },
            {
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                url: baseUrl,
                name: "Ahmed Al Maghribi Perfumes",
                publisher: { "@id": `${baseUrl}/#organization` },
                potentialAction: {
                    "@type": "SearchAction",
                    target: { "@type": "EntryPoint", urlTemplate: `${baseUrl}/en/shop?search={search_term_string}` },
                    "query-input": "required name=search_term_string",
                },
            },
        ],
    };

    return (
        <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
            <head><script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                /></head>
            <body className={selectedFont.className}>
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>

        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
              ttq.load('D3D8RK3C77UF12B9UI50');
              ttq.page();
            }(window, document, 'ttq');
          `}
        </Script>

        <Script id="tiktok-listener" strategy="afterInteractive">
          {`
            (function(){
              // Ensure dataLayer exists
              window.dataLayer = window.dataLayer || [];

              // Save original push method
              const originalPush = window.dataLayer.push;

              // Override push to also send TikTok events
              window.dataLayer.push = function(){
                const args = Array.from(arguments);
                originalPush.apply(window.dataLayer, args);

                const eventObj = args[0];
                if(eventObj && eventObj.event){
                  const ecommerce = eventObj.ecommerce || {};
                  const items = ecommerce.items || [];

                  switch(eventObj.event){
                    case "view_item":
                      window.ttq?.track("ViewContent", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "add_to_cart":
                      window.ttq?.track("AddToCart", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "begin_checkout":
                      window.ttq?.track("InitiateCheckout", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "add_payment_info":
                      window.ttq?.track("AddPaymentInfo", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "purchase":
                      window.ttq?.track("Purchase", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "place_order": // custom GA4 event name if used
                      window.ttq?.track("PlaceAnOrder", {
                        contents: items.map(i => ({
                          content_id: i.item_id,
                          content_type: "product",
                          content_name: i.item_name
                        })),
                        value: ecommerce.value,
                        currency: ecommerce.currency
                      });
                      break;

                    case "search":
                      window.ttq?.track("Search", {
                        contents: items.map(i => ({
                          content_id: i.item_id || "search", // fallback if no product_id
                          content_type: "product",
                          content_name: i.item_name || (eventObj.search_term || "search")
                        })),
                        value: ecommerce.value || 0,
                        currency: ecommerce.currency || "BHD",
                        search_string: eventObj.search_term || ""
                      });
                      break;
                  }
                }
              };
            })();
          `}
          </Script>

        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
                <IntlProviderClient locale={locale} messages={messages}>
                    <Toaster position="bottom right" reverseOrder={false} />
                    <Svgs />
                    <MenuProvider>
                      <Context>
                        <UserProvider>
                            <FacebookPixelEvents />
                                <MobileHeader />
                                {children}
                                <MobileFooter1 />
                                {/* Modals and Asides */}
                                <LoginFormPopup />
                                <SizeGuide />
                                <Delivery />
                                <CartDrawer />
                                <SiteMap />
                                <CustomerLogin />
                                <ProductDescription />
                                <ProductAdditionalInformation />
                                <ProductReviews />
                        </UserProvider>
                      </Context>
                    </MenuProvider>
                    <div className="page-overlay" id="pageOverlay"></div>
                    <ScrollTop />
                </IntlProviderClient>
            </body>
        </html>
    );
}