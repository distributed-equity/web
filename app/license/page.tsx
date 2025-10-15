import fs from "fs";
import path from "path";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export const metadata = {
  title: "Distributed Equity License v1.0",
  description: "Supplementary Terms for AI and Automated Systems",
};

export default function LicensePage() {
  const filePath = path.join(process.cwd(), "content", "del-v1.0.md");
  const markdown = fs.readFileSync(filePath, "utf-8");

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <MarkdownRenderer content={markdown} />
    </main>
  );
}
