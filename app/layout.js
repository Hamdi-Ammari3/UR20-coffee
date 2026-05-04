import './style.css'
import { Noto_Sans_Arabic } from "next/font/google"
import { Playfair_Display } from "next/font/google";
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-arabic",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "UR20 Coffee",
  description: "UR20 Coffee - L'art du café",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body id="app-container" className={`${notoArabic.variable} ${playfair.variable}`}>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}