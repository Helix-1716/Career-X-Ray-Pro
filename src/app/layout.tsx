import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Career X-Ray Pro",
    description: "Advanced AI Career Intelligence & Strategic Evaluation Engine",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen bg-black text-white selection:bg-cyan-500/30">
                {children}
            </body>
        </html>
    );
}
