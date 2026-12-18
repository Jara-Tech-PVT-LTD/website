import "@fontsource-variable/geist";
import "@fontsource-variable/inter";
import "../style.css";
import "../sections.css";
import "../responsive.css";

export default async function Layout({ children, params }: LayoutProps<"/[[...slug]]">) {
  const { slug } = await params;
  return (
    <html lang={slug?.[0] === "fr" ? "fr" : "en"} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
