import { BONE, BRONZE, GOLD, INK, LOAM, SERIF, eyebrow, h2Style, sectionPad } from "../tokens";

const rule = "1px solid rgba(20,19,15,.18)";

// Blog landing page. No posts yet — shows a "coming soon" panel in place of the article list.
export function Blog() {
  return (
    <>
      <section
        className="wrap"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(20px, 2vw, 28px)",
          paddingTop: "clamp(48px, 8vw, 112px)",
          paddingBottom: "clamp(56px, 8vw, 120px)",
          background: INK,
        }}
      >
        <p style={eyebrow(GOLD)}>Blog</p>
        <h1
          style={{
            margin: 0,
            fontFamily: SERIF,
            fontWeight: 300,
            fontSize: "clamp(36px, 5vw, 72px)",
            lineHeight: 1,
            letterSpacing: "-.01em",
            color: BONE,
            textWrap: "balance",
            maxWidth: 900,
          }}
        >
          Notes on Faridabad property, <em style={{ fontStyle: "italic" }}>straight from the desk.</em>
        </h1>
        <p style={{ margin: 0, fontSize: "clamp(16px, 1.3vw, 18px)", lineHeight: 1.7, color: "rgba(247,244,238,.74)", maxWidth: 560, textWrap: "pretty" }}>
          Plain-language articles on buying, selling and investing in land, plots and property in Faridabad, from the
          team at YNL Realtors.
        </p>
      </section>
      <section className="wrap" style={{ paddingBlock: sectionPad, background: BONE, color: INK }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(16px, 1.7vw, 24px)",
            paddingBlock: "clamp(40px, 5vw, 72px)",
            borderTop: rule,
            borderBottom: rule,
          }}
        >
          <p style={eyebrow(BRONZE)}>Coming soon</p>
          <h2 style={{ ...h2Style, fontSize: "clamp(32px, 4.2vw, 60px)" }}>
            Our first articles are <em style={{ fontStyle: "italic" }}>on the way.</em>
          </h2>
          <p style={{ margin: 0, fontSize: "clamp(16px, 1.2vw, 17px)", lineHeight: 1.7, maxWidth: 480, color: LOAM }}>
            We are putting the finishing touches on our first posts. Please check back soon.
          </p>
        </div>
      </section>
    </>
  );
}
