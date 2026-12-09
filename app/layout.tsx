import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Nour Alhuda Alsheblac | Portfolio";
const description = "Explore my web development and software engineering projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nouralhuda-portfolio.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [{
      url: "/projects/personal-portfolio.png",
      width: 1802,
      height: 797,
      alt: "Nour Alhuda’s burgundy portfolio homepage",
    }],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
return (
<html
lang="en"
className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
<body className="min-h-full flex flex-col">{children}</body>
</html>
);
}