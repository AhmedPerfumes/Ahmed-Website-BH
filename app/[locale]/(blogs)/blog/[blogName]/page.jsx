import Blog3 from "@/components/blogs/Blog3";
import BlogDetails from "@/components/blogs/BlogDetails";
import Footer14 from "@/components/footers/Footer14";

import Header14 from "@/components/headers/Header14";
import { allBlogs } from "@/data/blogs";
import React from "react";
import MobileFooter2 from "@/components/footers/MobileFooter2";
import { headers } from 'next/headers';

// export const metadata = {
//   title: "Perfumes | Buy Best Perfumes Online | Ahmed Perfume",
//   description: "Buy Best Perfumes Online Ahmed Perfume",
//   icons: {
//     icon: 'https://www.ahmedalmaghribi.com/wp-content/uploads/2021/08/Ahmed-Logo-e1631552829722-100x100.png',
//   },
// };

function getRequestOrigin() {
  const headersList = headers();
  const host = headersList.get('host') || process.env.NEXT_PUBLIC_DEFAULT_ORIGIN; // e.g., 'localhost:3000' or 'yourdomain.com'
  const protocol = headersList.get('x-forwarded-proto') || 'https'; // or 'https'

  // if (!host) {
  //   // Fallback for local development or edge cases
  //   return process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || 'http://localhost:3000';
  // }

  return `${protocol}://${host}`;
}

async function getBlog(blogName) {
  // console.log(`${process.env.NEXT_PUBLIC_API_URL}api/getBlogDetails?blog=${blogName.split("-").join(" ").toUpperCase()}`);
  const origin = getRequestOrigin();
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/getBlogDetails`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'origin': origin,
    },
    body: JSON.stringify({
      // blog: blogName.split("-").join(" ").toUpperCase(),
      blog: blogName,
    }),
    next: {
      tags: ["blogs"],
      revalidate: 604800 // 7 days
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
}

async function getBlogSEO(blogName) {
  // console.log(`${process.env.NEXT_PUBLIC_API_URL}api/products`, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     category: categoryName.split("-").join(" ").toUpperCase(),
  //     subCategory: subCategoryName.split("-").join(" ").toUpperCase(),
  //     product: product.split("-").join(" ").toUpperCase(),
  //   })
  // });
  const origin = getRequestOrigin();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}api/blogSEO`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        'origin': origin,
      },
      body: JSON.stringify({
        blog: blogName,
      }),
      next: {
        tags: ["blogSEO"],
        revalidate: 604800 // 7 days
      },
    }
  );

  if (!response.ok) {
    const errorMessage = await response.text(); // Get the error message from the server
    console.error("SEO API Error:", errorMessage);
    throw new Error(`SEO API Error: ${errorMessage}`);
  }
  return response.json();
}

export async function generateMetadata({ params }) {
  const { blogName, locale } = params;

  const baseUrl = process.env.NEXT_PUBLIC_DEFAULT_ORIGIN;

  const canonicalUrl = `${baseUrl}/${locale}/blog/${blogName}`;

  const normalizedApiUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

  try {
    const data = await getBlogSEO(blogName);
    // console.log(JSON.parse(data.meta_value)[0]);
    const meta = JSON.parse(data.meta_value)[0] || {};

    // Select Arabic SEO fields only if locale is ar and values exist
    const seoTitle =
      locale === "ar" && meta.seo_title_ar
        ? meta.seo_title_ar
        : meta.seo_title;

    const seoDescription =
      locale === "ar" && meta.seo_description_ar
        ? meta.seo_description_ar
        : meta.seo_description;

    const ogImage = meta.seo_image
      ? `${normalizedApiUrl}storage/${meta.seo_image}`
      : `${baseUrl}/assets/images/about/ahmed-logo.png`;

    return {
      metadataBase: new URL(baseUrl),
      title: seoTitle ? `${seoTitle}` : "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
      description: seoDescription ? seoDescription.replace(/<\/?[^>]+(>|$)/g, "").trim() : "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes.",
      icons: {
        icon: "/assets/images/ahmed-favicons.png",
      },
      alternates: {
        canonical: canonicalUrl,
        languages: {
          en: `${baseUrl}/en/blog/${blogName}`,
          ar: `${baseUrl}/ar/blog/${blogName}`,
          "x-default": `${baseUrl}/en/blog/${blogName}`,
        },
      },
      openGraph: {
        type: "article",
        locale: locale === "ar" ? "ar_BH" : "en_BH",
        url: canonicalUrl,
        siteName: "Ahmed Al Maghribi Perfumes",
        title: seoTitle,
        description: seoDescription,
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: seoTitle,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: seoTitle,
        description: seoDescription,
        site: "@AhmedPerfumes",
        images: [ogImage],
      },
      // openGraph: {
      //     // title: data.product_name,
      //     // description: data.description.replace(/<\/?[^>]+(>|$)/g, "").trim(),
      //     // url: `https://ae.ahmedalmaghribi.com/en/shop/${categoryName}/${subCategoryName}/${data.product_name
      //     //     .split(" ")
      //     //     .join("-")
      //     //     .toLowerCase()}`,
      //     images: `${process.env.NEXT_PUBLIC_API_URL}storage/${JSON.parse(data.meta_value)[0]?.seo_image}`,
      //     // type: "product.item",
      // }
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Buy Best Perfumes Online | Ahmed Al Maghribi Perfumes",
      description: "Buy Best Perfumes Online Ahmed Al Maghribi Perfumes."
    };
  }
}
function buildBlogJsonLd(blog, blogName, locale) {
  if (!blog || Object.keys(blog).length === 0) return null;
  const baseUrl = (process.env.NEXT_PUBLIC_DEFAULT_ORIGIN || "").replace(/\/$/, "");
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
  const url = `${baseUrl}/${locale}/blog/${blogName}`;
  const image = blog.image
    ? `${apiUrl}storage/${blog.image}`
    : `${baseUrl}/assets/images/blog/blog-1.jpg`;
  const description = (blog.content || "")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
  const toIso = (d) => {
    const date = d ? new Date(d) : null;
    return date && !isNaN(date) ? date.toISOString() : undefined;
  };
  const published = toIso(blog.post_date) || toIso(blog.created_at);
  const modified = toIso(blog.updated_at) || published;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        headline: blog.title,
        description,
        image: [image],
        datePublished: published,
        dateModified: modified,
        articleSection: blog.category_name || undefined,
        inLanguage: locale === "ar" ? "ar" : "en",
        author: { "@type": "Organization", name: "Ahmed Al Maghribi Perfumes", url: baseUrl },
        publisher: {
          "@type": "Organization",
          name: "Ahmed Al Maghribi Perfumes",
          logo: { "@type": "ImageObject", url: `${baseUrl}/assets/images/about/ahmed-logo.png` },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/${locale}` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/${locale}/blog` },
          { "@type": "ListItem", position: 3, name: blog.title, item: url },
        ],
      },
    ],
  };
}

const BlogDetailsPage = async ({ params }) => {
  const { blogName, locale } = params;
  // console.log(blogName);
  try {
    const data = await getBlog(blogName);
    // console.log(data);
    const jsonLd = buildBlogJsonLd(data, blogName, locale);
    return (
      <>
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <Header14 />
        <main className="page-wrapper">
          <div className="mb-4 pb-4"></div>
          <BlogDetails blog={data} />
        </main>
        <section className="d-none d-lg-block" style={{ height: "100%" }}>
          <Footer14 />

        </section>
        <section className="d-sm-block d-md-none bg-dark pt-5  ">
          <div className="MobileFooter">


            <MobileFooter2 />
          </div>
        </section>
      </>
    );
  } catch (error) {
    console.error(error);
    return <p>Failed to load data.</p>;
  }
}

export default BlogDetailsPage;
