import { Geist, Geist_Mono } from "next/font/google";
import PlayerBar from "../components/PlayerBar"; 
import Sidebar from "../components/Sidebar"; 
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mi Spotify Clone",
  description: "Proyecto Final",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        
        <Providers>
          
          <div className="main-layout">
            <Sidebar /> {/* 👈 Aquí va el menú */}
            
            <main className="content-area">
              {children} {/* 👈 Aquí va el Home/Upload/etc */}
            </main>
          </div>

          <PlayerBar /> {/* 👇 El reproductor sigue abajo */}
          
        </Providers>
      </body>
    </html>
  );
}