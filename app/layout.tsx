import "modern-normalize";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { pageMetadata, siteUrl } from "../lib/metadata";
import type { ReactNode } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import TanStackProvider from "../components/TanStackProvider/TanStackProvider";
const roboto = Roboto({
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata("NoteHub", "Organize and search your personal notes.", "/"),
};
export default function Layout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={roboto.className + " " + roboto.variable}>
        <TanStackProvider>
          <Header />
          {children}
          {modal}
          <div id="modal-root" />
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
}
