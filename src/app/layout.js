import "./globals.css";

export const metadata = {
  title: "Sidhi Vinayaga Computers",
  description: "Computer Spares, System Resale, and Camera Installation Services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
