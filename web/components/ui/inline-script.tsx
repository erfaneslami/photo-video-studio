"use client";

/**
 * Inline boot script that runs on hard navigations only.
 * On the server: type=text/javascript (executes before paint).
 * On the client: type=text/plain (inert — avoids React 19 warning when
 * a layout remounts on soft navigations like locale switches).
 * @see https://nextjs.org/docs/app/guides/preventing-flash-before-hydration
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
