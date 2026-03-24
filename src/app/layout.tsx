import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "الخيمة",
    template: "%s | الخيمة",
  },
  applicationName: "الخيمة",
  openGraph: {
    siteName: "الخيمة",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}