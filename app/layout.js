import Header from "@/components/Header";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata = {
  title: "Spott",
  description: "Discover and create amazing events",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`bg-linear-to-br from-gray-950 via-zinc-900 to-stone-900 text-white`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* header */}
          <Header/>

          <main className=" relative min-h-screen container mx-auto pt-40 md:pt-32">
            {/* glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute  top-0 left-1/4 w-70 h-70 bg-pink-600/20 rounded-full blur-3xl" />
              <div className="absolute  bottom-0 right-1/4 w-70 h-70 bg-orange-600/20 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10 min-h-[66vh]">{children}</div>
            {/* footer */}
            <footer className=" border-t border-gray-800/50 py-6 px-6 max-w-7xl bottom-0 flex justify-center">
              <div className=" text-sm text-gray-400 ">
                Made with ❤️ By {"  "}
                <a
                  href="https://rm-portfolio-zeta.vercel.app/"
                  className="text-blue-500"
                >
                  {" "}
                  Rohit Maurya
                </a>
              </div>
            </footer>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
