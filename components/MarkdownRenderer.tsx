"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeSlug from "rehype-slug";
import type { Element } from "hast";

const LinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.8}
    stroke="currentColor"
    className="inline w-4 h-4 ml-2 text-primary/50 hover:text-primary transition-colors duration-200"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.828 10.172a4 4 0 010 5.656l-1.415 1.415a4 4 0 01-5.656-5.656l1.415-1.415m5.656-5.657a4 4 0 015.657 5.657l-1.415 1.414a4 4 0 01-5.657-5.656l1.415-1.415z"
    />
  </svg>
);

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
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeSlug]}
        components={{
          h1: ({ node, children, ...props }) => {
            const id = (node as Element)?.properties?.id as string | undefined;
            return (
              <h1 id={id} {...props}>
                <a
                  href={`#${id}`}
                  className="no-underline hover:underline"
                  aria-label="Permalink"
                >
                  {children}
                </a>
                {id && (
                  <a href={`#${id}`} aria-hidden="true">
                    <LinkIcon />
                  </a>
                )}
              </h1>
            );
          },
          h2: ({ node, children, ...props }) => {
            const id = (node as Element)?.properties?.id as string | undefined;
            return (
              <h2 id={id} {...props}>
                <a
                  href={`#${id}`}
                  className="no-underline hover:underline"
                  aria-label="Permalink"
                >
                  {children}
                </a>
                {id && (
                  <a href={`#${id}`} aria-hidden="true">
                    <LinkIcon />
                  </a>
                )}
              </h2>
            );
          },
          h3: ({ node, children, ...props }) => {
            const id = (node as Element)?.properties?.id as string | undefined;
            return (
              <h3 id={id} {...props}>
                <a
                  href={`#${id}`}
                  className="no-underline hover:underline"
                  aria-label="Permalink"
                >
                  {children}
                </a>
                {id && (
                  <a href={`#${id}`} aria-hidden="true">
                    <LinkIcon />
                  </a>
                )}
              </h3>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
