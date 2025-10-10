import "./globals.css";

export const metadata = {
  title: "Product Explorer",
  description: "Assignment using Next.js + DummyJSON API",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-gray-900 min-h-screen">{children}</body>
    </html>
  );
}
