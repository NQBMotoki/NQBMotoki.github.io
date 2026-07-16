import type { Metadata } from "next";
import { HomePage } from "../components/HomePage";
import { copy } from "../content";

export const metadata: Metadata = copy["zh-cn"].meta;

export default function ChineseHome() {
  return <HomePage locale="zh-cn" />;
}
