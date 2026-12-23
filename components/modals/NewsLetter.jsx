"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import VideoPanel from "../VideoPanel";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function NewsLetter() {
  const modalElement = useRef(null);
  const hasShown = useRef(false);
  const locale = useLocale();

  useEffect(() => {
    const bootstrap = require("bootstrap");
    const modalRef = modalElement.current;
    if (!modalRef) return;

    // Single instance for the lifetime of the component
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalRef, {
      keyboard: false,
    });

    const handleScroll = () => {
      if (window.scrollY > 3500 && !hasShown.current) {
        hasShown.current = true;
        modalInstance.show();
      }
    };

    const handleHide = () => {
      if (document.activeElement && modalRef.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    };

    modalRef.addEventListener("hide.bs.modal", handleHide);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      modalRef.removeEventListener("hide.bs.modal", handleHide);
      modalInstance.dispose();
    };
  }, []);

  return (
    <div
      className="modal fade"
      id="newsletterPopup"
      ref={modalElement}
      tabIndex="-1"
      data-bs-backdrop="true"
      aria-hidden="true"
    >
      <div className="modal-dialog newsletter-popup modal-dialog-centered">
        <div className="modal-content">
          {/* Explicit close button handling */}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
          <div className="row p-0 m-0">
            <div className="col-md-8 p-0">
              <div className="newsletter-popup__bg h-100 w-100">
              <a href={`/${locale}/product-category/prestige-of-cabinet`}>
                <Image
                  width={550}
                  height={650}
                  style={{ height: "fit-content" }}
                  loading="lazy"
                  src="/assets/images/campaigns/website-banner-home-page-desktop-size.webp"
                  className="h-100 w-100 object-fit-cover d-block"
                  alt="image"                
                  />
                  </a>
                {/* <VideoPanel src="/assets/videos/popup video.mp4" section='hundred'/> */}
              </div>
            </div>
            <div className="col-md-4 p-0 d-flex align-items-center text-center">
              <div className="block-newsletter w-100">
              <p className="section-title fw-normal mb-3 pb-2" style={{ color: '#cfa91a' }}>
                  Prestige Of Cabinet
              </p>
                <p>
                Discover Essence of Prestige, featuring perfume sets ideal for travel, gifting, and special occasions.
                  {/* <b className="sub-title">Don't miss out.</b> */}

                </p>
                <a
                  className="btn-link btn-link_lg default-underline text-uppercase fw-medium"
                  href={`/${locale}/product-category/prestige-of-cabinet`}
                >
                  Discover More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
