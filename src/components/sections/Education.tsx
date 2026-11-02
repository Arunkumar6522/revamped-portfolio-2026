import { ImageSwitch } from "@/components/ImageSwitch";
import { educationItems, certificationItems } from "@/data/education";

export function Education() {
  return (
    <div id="education" className="section-education-experience flat-spacing">
      {/* Education Section */}
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-edu" />
        Education
      </div>
      <div className="timeline scroll-down" style={{ marginBottom: "60px" }}>
        <div className="timeline-line">
          <div className="prg-line" />
        </div>
        {educationItems.map((item, i) => (
          <div className="timeline-item effectFade fadeUp no-div" key={i}>
            <p className="timeline-date text-black-56">{item.period}</p>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="icon">
                <ImageSwitch
                  light={item.icon.light}
                  dark={item.icon.dark}
                  width={item.icon.width}
                  height={item.icon.height}
                />
              </div>
              <p className="timeline-role fw-medium text-black-72">{item.role}</p>
              <p className="timeline-desc text-body-3 text-black-56">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-tech-stack" />
        Certifications
      </div>
      <div className="timeline scroll-down">
        <div className="timeline-line">
          <div className="prg-line" />
        </div>
        {certificationItems.map((cert, i) => (
          <div className="timeline-item effectFade fadeUp no-div" key={i}>
            <p className="timeline-date text-black-56">{cert.year}</p>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="icon">
                <ImageSwitch
                  light={cert.icon.light}
                  dark={cert.icon.dark}
                  width={cert.icon.width}
                  height={cert.icon.height}
                />
              </div>
              <p className="timeline-role fw-medium text-black-72">{cert.name}</p>
              <p className="timeline-desc text-body-3 text-black-56">{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
