import MyDrawer from "@/components/MyDrawer";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body>
        <div className="flex">
          <MyDrawer></MyDrawer>
          {children}
        </div>
      </body>
    </html>
  );
}
