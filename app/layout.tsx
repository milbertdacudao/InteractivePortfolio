import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import ThemeProvider from "@/components/ThemeProvider";
import MouseEffect from "@/components/MouseEffect";
import "./globals.css";

export const metadata: Metadata = {
  title: "Milbert Dacudao — AI Automation Specialist",
  description:
    "Interactive AI-powered portfolio. Ask me anything about my projects, skills, and experience in workflow automation.",
  openGraph: {
    title: "Milbert Dacudao — AI Automation Specialist",
    description:
      "Chat with Milbert's AI avatar to learn about 7+ years of automation expertise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent flash: set dark class before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark');else document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <MouseEffect />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
