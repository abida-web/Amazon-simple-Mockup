import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SearchSection from "@/components/SearchSection";
import { ClerkProvider } from "@clerk/nextjs";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/context";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Amazon Moukup",
  description: "Best quality,low prices!",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${poppins.variable} bg-black text-white  mx-10 ${inter.variable} antialiased`}
        >
          <CartProvider>
            <SearchSection />
            <Navbar />
            {children}
            <Footer />
          </CartProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
