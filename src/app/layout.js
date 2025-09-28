import Navbar from "@/components/navbar/navbar";
import "./globals.css";
import Sidebar from "@/components/sidebar/sidebar";

export const metadata = {
  title: "Store Manager",
  description: "سیستم مدیریت انبار و فروشگاه ها",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="rtl">
      <head>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.boxicons.com/fonts/basic/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
