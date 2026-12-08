import { ImageSwitch } from "@/components/ImageSwitch";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <div id="footer" className="tf-footer flat-spacing">
      <div className="block-quote effectFade fadeUp no-div">
        <h5 className="quote-text font-3 fw-normal text-black-72">
          <span className="text-black-56">"</span>
          Design is not just what it looks like and feels like. Design is how it works.
          <span className="text-black-56">"</span>
        </h5>
        <p className="quote-author font-3 text-black-56 h6 text-end">Steve Jobs</p>
      </div>
      <div className="br-line" />
      <div className="foot-inner">
        <div className="effectFade fadeUp no-div">
          <h1 
            className="text-black-72" 
            style={{ 
              fontSize: "clamp(3rem, 10vw, 8rem)", 
              fontWeight: 700, 
              letterSpacing: "-0.02em",
              lineHeight: 1 
            }}
          >
            artarun
          </h1>
        </div>
        <a href="#" className="f-logo effectFade fadeZoom" aria-label="artarun logo - go to top">
          <div className="logo">
            <ImageSwitch
              light="/assets/images/logo/logo.svg"
              dark="/assets/images/logo/logo-2.svg"
              width={32}
              height={32}
            />
          </div>
        </a>
      </div>
      <div className="foot-bottom">
        <p className="text-nocopy text-black-56 effectFade fadeUp no-div">
          All rights reserved <br />© {new Date().getFullYear()} {profile.brandName} | {profile.name}
        </p>
        <div className="effectFade fadeUp no-div">
          <h1 
            className="text-black-56" 
            style={{ 
              fontSize: "clamp(2rem, 6vw, 5rem)", 
              fontWeight: 300, 
              letterSpacing: "-0.02em",
              lineHeight: 1,
              WebkitTextStroke: "1px rgba(0,0,0,0.56)",
              WebkitTextFillColor: "transparent"
            }}
          >
            UI/UX Designer
          </h1>
        </div>
      </div>
    </div>
  );
}
