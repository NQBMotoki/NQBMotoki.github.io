import type { Metadata } from "next";
import { HomePage } from "../components/HomePage";
import { copy } from "../content";

export const metadata: Metadata = copy.en.meta;

export default function EnglishHome() {
  return <HomePage locale="en" />;
}
