import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import styles from "./page.module.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YouTube Theme App",
  description: "A YouTube-inspired Next.js app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}> 
        <div className={styles.youtubeApp}>
          <Header />
          <div className={styles.content}>
            <Sidebar />
            <main className={styles.main}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
