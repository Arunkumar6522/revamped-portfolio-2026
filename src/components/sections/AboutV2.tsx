"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Image from "next/image";


const awardBackImages = [
  "/assets/images/section/award-3.svg",
  "/assets/images/section/award-4.svg",
  "/assets/images/section/award-5.svg",
  "/assets/images/section/award-6.svg",
  "/assets/images/section/award-8.svg",
  "/assets/images/section/award-7.svg",
];

const swiperAwardImages = [
  "/assets/images/section/award-1.svg",
  "/assets/images/section/award-2.svg",
  "/assets/images/section/award-3.svg",
  "/assets/images/section/award-4.svg",
  "/assets/images/section/award-5.svg",
  "/assets/images/section/award-6.svg",
];

export function AboutV2() {
  return (
    <div id="about" className="section-about type-2 flat-spacing">
      <div className="sect-tag text-caption fw-medium">
        <i className="icon icon-user-circle" />
        About
      </div>
      <h4 className="s-title letter-space--2 text-black-72 split-text effect-blur-fade">
        Full-stack designer working across <br className="d-none d-lg-block" />
        brand identity, UI/UX, web, <br className="d-none d-lg-block" />
        and digital design
      </h4>
      <p className="s-desc text-black-56 scrolling-effect effectTop">
        I enjoy helping ideas become real products by combining clarity in communication with practical execution.
        <br className="d-none d-lg-block" /><br />
        With experience in startup environments, I design how brands look, how products work, <br className="d-none d-lg-block" />
        and how they show up online — from identity and interfaces to websites, <br className="d-none d-lg-block" />
        marketing assets, and growth support.
      </p>


      <div className="wrap-hover-award d-none d-sm-block">
        <div className="award-inner">
          <div className="award-front">
            <div className="image">
              <Image width={237} height={336} src="/assets/images/section/award-2.svg" alt="award" />
            </div>
          </div>
          <div className="award-back">
            <div className="image">
              <Image width={237} height={336} src="/assets/images/section/award-2.svg" alt="award" />
            </div>
            <div className="award-small">
              {awardBackImages.map((src, i) => (
                <div className="image-small" key={i}>
                  <Image width={158} height={224} src={src} alt={`award-${i}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Swiper
        modules={[Pagination]}
        className="swiper swiper-award d-sm-none"
        slidesPerView={2}
        slidesPerGroup={2}
        spaceBetween={10}
        speed={1000}
        pagination={{ el: ".tf-sw-pagination", clickable: true }}
        dir="ltr"
      >
        {swiperAwardImages.map((src, i) => (
          <SwiperSlide key={i}>
            <div className="image-small">
              <Image width={158} height={224} src={src} alt={`award-${i}`} />
            </div>
          </SwiperSlide>
        ))}
        <div className="sw-dot-default tf-sw-pagination" slot="container-end" />
      </Swiper>
    </div>
  );
}
