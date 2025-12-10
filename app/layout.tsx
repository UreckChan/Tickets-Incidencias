import Header from "./ui/Navbar";
import "./globals.css";
import { Toaster } from "sonner";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" />

      </head>
      
      <body className="min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">

        <Header />
        <Toaster richColors position="top-right" />
        {children}
      </body>
    </html>
  );
}
