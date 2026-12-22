import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Splash Swim Club",
  description: "Sign your child up for a swimming season.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="wrap">{children}</main>
        <footer className="footer">Splash Swim Club · sample dates and prices</footer>
      </body>
    </html>
  );
}
