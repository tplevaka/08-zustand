import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Page not found | NoteHub",
  description: "The requested NoteHub page does not exist.",
  alternates: { canonical: "/404" },
  openGraph: {
    title: "Page not found | NoteHub",
    description: "The requested NoteHub page does not exist.",
    url: "/404",
    images: [{ url: "/notehub.svg", width: 1200, height: 630, alt: "NoteHub" }],
  },
};
import css from "./page.module.css";
export default function NotFound() {
  return (
    <main className={css.main}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </main>
  );
}
