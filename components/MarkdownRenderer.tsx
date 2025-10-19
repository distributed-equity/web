"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
<article
  className="prose max-w-none dark:prose-invert
  prose-headings:text-primary
  prose-h1:font-bold prose-h1:text-5xl prose-h1:text-black
  prose-h2:mt-8 prose-h2:font-semibold prose-h2:text-xl
  prose-h3:text-lg prose-p:leading-relaxed
  prose-li:marker:text-primary
  prose-code:font-mono prose-code:text-sm"
>


      <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
