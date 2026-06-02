
import Sidebar from "@/components/Sidebar";
import "@/app/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen bg-neutral-950 text-white antialiased selection:bg-indigo-500/30">

        <Sidebar />
        <div className="flex-1  overflow-x-hidden min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}