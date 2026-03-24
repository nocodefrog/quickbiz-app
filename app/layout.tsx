import "./globals.css";export const metadata = {
  title: "QuickBiz",
  description: "business website template",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
