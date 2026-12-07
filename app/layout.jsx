import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import "lenis/dist/lenis.css";

export const metadata = {
  title: "MyFin",
  description: "Personal Finance Management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
