import katex from "katex";
import React, { useMemo } from "react";

interface LatexProps {
  math: string;
  display?: boolean;
  className?: string;
}

export function Latex({ math, display = false, className = "" }: LatexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        output: "html",
      });
    } catch {
      return math;
    }
  }, [math, display]);

  return (
    <span
      className={`katex-render inline-block select-text ${display ? "w-full my-2 text-center overflow-x-auto" : ""} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
