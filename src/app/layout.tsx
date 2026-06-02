import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";
import { ToastContainer } from "@/components/ui/toast";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | ${SITE.fullName}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Empowering individuals with exceptional communication skills, authentic personal branding, and principled leadership to create meaningful impact.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: SITE.fullName,
    description: SITE.tagline,
    type: "website",
    images: [
      {
        url: "/images/voci-og.svg",
        width: 1200,
        height: 630,
        alt: SITE.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.fullName,
    description: SITE.tagline,
    images: ["/images/voci-og.svg"],
  },
  icons: {
    icon: [{ url: "/images/voci-logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/images/voci-logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XLE3FNV91Y"
          strategy="afterInteractive"
        />
        <Script
          id="ga-gtag"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XLE3FNV91Y');
            `,
          }}
        />
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
