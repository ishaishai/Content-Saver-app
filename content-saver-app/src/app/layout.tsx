import "./globals.scss";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "Content Saver",
  description: "Save your favorite social media content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="container min-h-screen bg-gray-100 p-5">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
