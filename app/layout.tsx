import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "CS391 OAuth App",
    description: "Simple GitHub OAuth app",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}