import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "منتورو - منصة تعليمية متعددة المدرسين",
  description: "منصة تعليمية متكاملة تجمع أفضل المدربين والخبراء لتقديم محتوى تعليمي عالي الجودة في مجالات تقنية متنوعة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ 
        fontFamily: "'Cairo', 'Segoe UI', Tahoma, sans-serif",
        backgroundColor: '#0F0A1F',
        color: '#FFFFFF',
        margin: 0,
        padding: 0,
        minHeight: '100vh',
      }}>
        <AuthProvider>
          <Header />
          <main style={{ backgroundColor: '#0F0A1F' }}>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
