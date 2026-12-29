import "./globals.css";

export const metadata = {
  title: "PGMate AI — Smart PG & Hostel Management",
  description:
    "AI-assisted PG and hostel management platform for owners, tenants, and caretakers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
