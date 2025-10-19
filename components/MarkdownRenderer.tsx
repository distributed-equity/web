"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

const ReactMarkdown = dynamic(() => import("react-markdown"), {
  ssr: false,
});

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <article
      className="prose max-w-none dark:prose-invert
      prose-headings:text-primary
      prose-h1:font-bold prose-h1:text-5xl prose-h1:text-black
      prose-h2:mt-8 prose-h2:font-semibold prose-h2:text-xl
      prose-h3:text-lg prose-p:leading-relaxed
      prose-li:marker:text-primary
      prose-code:font-mono prose-code:text-sm
      prose-pre:overflow-x-auto prose-pre:p-4 prose-pre:rounded-xl
      prose-pre:bg-neutral prose-pre:text-neutral-content prose-pre:border prose-pre:border-base-300"
    >
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
