import fs from "fs";
import path from "path";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export const metadata = {
  title: "Distributed Equity Protocol v1.0",
  description: "Supplementary Terms for AI and Automated Systems",
};

export default function ProtocalPage() {
  const filePath = path.join(process.cwd(), "content", "del-protocol-v1.0.md");
  const markdown = fs.readFileSync(filePath, "utf-8");

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <MarkdownRenderer content={markdown} />
    </main>
  );
}
