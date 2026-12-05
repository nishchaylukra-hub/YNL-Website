import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Blog } from "@/components/sections/Blog";
import { ContactBand } from "@/components/sections/ContactBand";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Faridabad Property Blog | YNL Realtors",
  description:
    "Plain-language articles on buying, selling and investing in land, plots and property in Faridabad, from the team at YNL Realtors.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div style={{ background: "#14130F", color: "#F7F4EE" }}>
      <Header current="blog" />
      <main>
        <Blog />
        <ContactBand />
      </main>
      <Footer />
    </div>
  );
}
