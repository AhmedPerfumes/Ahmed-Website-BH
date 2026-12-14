"use client";
import { currencyOptions, languageOptions } from "@/data/footer";
import { socialLinks } from "@/data/socials";
import { slideData1000 } from "@/data/heroslides";

import React, { useEffect, useState } from "react";
import CartLength from "./components/CartLength";
import { openCart } from "@/utlis/openCart";
import MobileNav from "./components/MobileNav";
import Image from "next/image";
import Link from "next/link";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "../../i18n/routing";
import { IoLocationOutline } from "react-icons/io5";
import { useBhTheme } from "@/utils/bhTheme";
import { BhFlagMiniIcon } from "@/components/common/BhThemeDecor";
import "./Header14.css";

export default function MobileHeader() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();
  const isBhTheme = useBhTheme();

  const [scrollDirection, setScrollDirection] = useState("down");
  const [currentCountryLink, setCurrentCountryLink] = useState("");

  const [headerHeight, setHeaderHeight] = useState(0);
  const headerRef = React.useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentOrigin = window.location.origin;
      const matchedOption = currencyOptions.find(
        (option) =>
          option.link &&
          (currentOrigin.includes(option.link) || option.link.includes(currentOrigin))
      );
      if (matchedOption) {
        setCurrentCountryLink(matchedOption.link);
      } else {
        setCurrentCountryLink(currencyOptions[0].link);
      }
    }
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [isBhTheme]);

  const [searchKeyWord, setSearchKeyWord] = useState("");

  const handleChange = (event) => {
    setSearchKeyWord(event.target.value);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 250) {
        if (currentScrollY > lastScrollY.current) {
          setScrollDirection("down");
        } else {
          setScrollDirection("up");
        }
      } else {
        setScrollDirection("down");
      }

      lastScrollY.current = currentScrollY;
    };

    const lastScrollY = { current: window.scrollY };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLangChange = (e) => {
    router.push(pathname, { locale: e.target.value });
  };

  const onSearch = (event) => {
    event.preventDefault();
    window.location.href = `/${locale}/shop?q=${removeSpecialCharactersAndAmp(
      searchKeyWord
    )
      .split(" ")
      .join("-")}`;
  };

  function removeSpecialCharactersAndAmp(str) {
    let cleanedStr = str.replace(/&amp;/g, "");
    cleanedStr = cleanedStr.replace(/[^\w\s-]/g, "");
    cleanedStr = cleanedStr.replace(/\s+/g, " ").trim();
    return cleanedStr;
  }

  const bhMarqueeItems = [
    {
      text: `${t("Happy Bahrain National Day")} — ${t("Celebrating the Kingdom of Bahrain")}`,
      href: `/${locale}/shop`,
      highlight: true,
    },
    ...slideData1000.map((elm) => ({
      text: t(elm.description.split(" ").slice(0, 13).join(" ")),
      href: `/${locale}/shop`,
      highlight: false,
    })),
  ];

  return (
    <>
      {isBhTheme && (
        <div
          className="bh-mobile-top-bar d-flex align-items-center gap-2 d-lg-none"
          style={{ overflow: "hidden" }}
        >
          <BhFlagMiniIcon width={18} height={12} />
          <div className="overflow-hidden flex-grow-1">
            <div className="bh-mobile-marquee-track" dir="ltr">
              {[0, 1, 2].map((dup) => (
                <div key={dup} className="d-flex align-items-center">
                  {bhMarqueeItems.map((item, i) => (
                    <span
                      key={`${dup}-${i}`}
                      className="d-flex align-items-center flex-nowrap"
                    >
                      <Link
                        href={item.href}
                        className="text-decoration-none mx-3"
                        style={{
                          color: item.highlight ? "#9e0b18" : "#1f1a14",
                          fontSize: "11px",
                          fontWeight: item.highlight ? 600 : 500,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.text}
                      </Link>
                      <span style={{ color: "rgba(166, 123, 48, 0.55)" }}>|</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          height:
            scrollDirection === "up" && headerHeight ? `${headerHeight}px` : "auto",
        }}
      >
        <div
          ref={headerRef}
          className={`header-mobile header_sticky ${
            scrollDirection == "up" ? "header_sticky-active" : "position-relative"
          }${isBhTheme ? " header-mobile--bh-theme" : ""}`}
        >
          {isBhTheme && (
            <>
              <img
                src="/assets/images/header/bh-header-skyline.png"
                alt=""
                aria-hidden="true"
                className="bh-mobile-skyline"
              />
              <img
                src="/assets/images/header/bh-header-flag.png"
                alt=""
                aria-hidden="true"
                className="bh-mobile-flag"
              />
            </>
          )}

          <div
            className="container d-flex align-items-center h-100 position-relative"
            style={isBhTheme ? { zIndex: 2 } : undefined}
          >
            <Link className="mobile-nav-activator d-block position-relative" href="#">
              <svg
                className="nav-icon"
                width={isBhTheme ? "20" : "25"}
                height={isBhTheme ? "15" : "18"}
                viewBox="0 0 25 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <use href="#icon_nav" />
              </svg>
              <span className="btn-close-lg position-absolute top-0 start-0 w-100"></span>
            </Link>

            <div className="logo">
              <a href="/">
                <Image
                  src="/assets/images/logo/Mobile.svg"
                  width={190}
                  height={80}
                  alt="Ahmed"
                  className=""
                />
              </a>
            </div>

            <a
              onClick={() => openCart()}
              className={`header-tools__item header-tools__cart js-open-aside${
                isBhTheme ? " bh-mobile-icon-btn" : ""
              }`}
            >
              <svg
                className="d-block"
                width={isBhTheme ? "17" : "20"}
                height={isBhTheme ? "17" : "20"}
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <use href="#icon_cart" />
              </svg>
              <span className="cart-amount d-block position-absolute js-cart-items-count">
                <CartLength />
              </span>
            </a>
          </div>

          <nav className="header-mobile__navigation navigation d-flex flex-column w-100 position-absolute top-100 bg-body overflow-auto">
            {isBhTheme && (
              <div className="bh-mobile-nav-decor" aria-hidden="true">
                <img
                  src="/assets/images/header/bh-megamenu-heritage.png"
                  alt=""
                  loading="lazy"
                  className="bh-mobile-nav-decor__left"
                />
                <img
                  src="/assets/images/header/bh-megamenu-ornament.png"
                  alt=""
                  loading="lazy"
                  className="bh-mobile-nav-decor__right"
                />
              </div>
            )}

            <div
              className="container position-relative"
              style={isBhTheme ? { zIndex: 2 } : undefined}
            >
              <form
                onSubmit={onSearch}
                className="search-field position-relative mt-4 mb-3"
              >
                <div className="position-relative">
                  <input
                    className="search-field__input w-100 border rounded-1"
                    type="text"
                    name="search-keyword"
                    placeholder={t("Search Products")}
                    value={searchKeyWord}
                    onChange={handleChange}
                  />
                  <button
                    className="btn-icon search-popup__submit pb-0 me-2"
                    type="submit"
                  >
                    <svg
                      className="d-block"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <use href="#icon_search" />
                    </svg>
                  </button>
                  <button
                    className="btn-icon btn-close-lg search-popup__reset pb-0 me-2"
                    type="reset"
                  ></button>
                </div>

                <div className="position-absolute start-0 top-100 m-0 w-100">
                  <div className="search-result"></div>
                </div>
              </form>
            </div>

            <div
              className="container position-relative"
              style={isBhTheme ? { zIndex: 2 } : undefined}
            >
              <div className="overflow-hidden">
                <ul className="navigation__list list-unstyled position-relative">
                  <MobileNav />
                </ul>
              </div>
            </div>

            <div
              className={`border-top mt-2 pb-2 position-relative${
                isBhTheme ? " bh-mobile-nav-footer pb-3" : ""
              }`}
              style={isBhTheme ? { zIndex: 2 } : undefined}
            >
              <div
                className={`container mt-2 mb-2 pb-3 border-bottom${
                  isBhTheme ? " bh-mobile-utility-wrap" : ""
                }`}
              >
                <div className="d-flex align-items-center justify-content-between gap-2">
                  {/* Find a Store Button */}
                  <Link
                    href={`/${locale}/store-locator`}
                    className={`d-flex align-items-center justify-content-center p-2 rounded text-decoration-none border${
                      isBhTheme ? " bh-mobile-utility-card" : ""
                    }`}
                    style={
                      isBhTheme
                        ? { height: "44px", flex: "1 1 0px", minWidth: "0" }
                        : {
                            backgroundColor: "#fcfcfc",
                            color: "#111",
                            borderColor: "#f0f0f0",
                            height: "42px",
                            flex: "1 1 0px",
                            minWidth: "0",
                          }
                    }
                  >
                    <IoLocationOutline
                      size={16}
                      className={`me-1 flex-shrink-0${isBhTheme ? " text-warning" : ""}`}
                    />
                    <span
                      className="text-uppercase fw-bold text-truncate"
                      style={{ fontSize: "10px", letterSpacing: "0.5px" }}
                    >
                      {t("Find a store")}
                    </span>
                  </Link>

                  {/* Language Selector */}
                  <div
                    className={`d-flex flex-column justify-content-center px-2 py-1 border rounded${
                      isBhTheme ? " bh-mobile-utility-card" : ""
                    }`}
                    style={
                      isBhTheme
                        ? { height: "44px", flex: "1 1 0px", minWidth: "0" }
                        : {
                            borderColor: "#f0f0f0",
                            backgroundColor: "#fcfcfc",
                            height: "42px",
                            flex: "1 1 0px",
                            minWidth: "0",
                          }
                    }
                  >
                    <span
                      className={`text-uppercase fw-semibold text-muted text-start${
                        isBhTheme ? " bh-mobile-utility-label" : ""
                      }`}
                      style={{
                        fontSize: "8px",
                        letterSpacing: "0.5px",
                        display: "block",
                        lineHeight: "1",
                        marginBottom: "2px",
                      }}
                    >
                      {t("Language")}
                    </span>
                    <select
                      className="form-select form-select-sm border-0 bg-transparent p-0 shadow-none fw-semibold text-dark text-start"
                      aria-label="Language selector"
                      name="store-language"
                      value={locale}
                      onChange={handleLangChange}
                      style={{
                        fontSize: "11px",
                        cursor: "pointer",
                        outline: "none",
                        width: "100%",
                        maxWidth: "100%",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                    >
                      {languageOptions.map((option, index) => (
                        <option key={index} className="text-dark bg-white" value={option.value}>
                          {option.text}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Country Selector */}
                  <div
                    className={`d-flex flex-column justify-content-center px-2 py-1 border rounded${
                      isBhTheme ? " bh-mobile-utility-card" : ""
                    }`}
                    style={
                      isBhTheme
                        ? { height: "44px", flex: "1 1 0px", minWidth: "0" }
                        : {
                            borderColor: "#f0f0f0",
                            backgroundColor: "#fcfcfc",
                            height: "42px",
                            flex: "1 1 0px",
                            minWidth: "0",
                          }
                    }
                  >
                    <span
                      className={`text-uppercase fw-semibold text-muted text-start${
                        isBhTheme ? " bh-mobile-utility-label" : ""
                      }`}
                      style={{
                        fontSize: "8px",
                        letterSpacing: "0.5px",
                        display: "block",
                        lineHeight: "1",
                        marginBottom: "2px",
                      }}
                    >
                      {t("Country")}
                    </span>
                    <select
                      className="form-select form-select-sm border-0 bg-transparent p-0 shadow-none fw-semibold text-dark text-start"
                      aria-label="Country selector"
                      name="store-country"
                      value={currentCountryLink}
                      onChange={(e) => window.open(e.target.value, "_self")}
                      style={{
                        fontSize: "11px",
                        cursor: "pointer",
                        outline: "none",
                        width: "100%",
                        maxWidth: "100%",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}
                    >
                      {currencyOptions.map((option, index) => (
                        <option key={index} className="text-dark bg-white" value={option.link}>
                          {t(option.text)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <ul className="container social-links list-unstyled d-flex flex-wrap mb-0">
                {socialLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className={`footer__social-link d-block${isBhTheme ? "" : " color-white"}`}
                    >
                      <svg
                        className={link.className}
                        width={link.width}
                        height={link.height}
                        viewBox={link.viewBox}
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <use href={link.icon} />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
