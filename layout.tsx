import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Flynow — Travel, all in one place", description: "Flights, stays, cars and bus journeys in one place." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
