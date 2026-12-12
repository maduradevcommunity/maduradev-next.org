import { useEffect, useRef, useMemo, memo } from "react";
import { toast } from "sonner";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Wrap raw HTML <table> elements in a responsive horizontal scroll container
 * so wide tables can be swiped smoothly on mobile (works on SSR with zero flash).
 */
function enhanceMarkdownHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<table(\s|>)/gi, '<div class="markdown-table-wrapper"><table$1')
    .replace(/<\/table>/gi, "</table></div>");
}

export const MarkdownRenderer = memo(
  ({ content, className }: MarkdownRendererProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const enhancedContent = useMemo(
      () => enhanceMarkdownHtml(content),
      [content]
    );

    useEffect(() => {
      if (!containerRef.current) return;
      const preElements = containerRef.current.querySelectorAll("pre");

      preElements.forEach((pre) => {
        if (pre.parentElement?.classList.contains("code-block-wrapper")) return;

        const codeEl = pre.querySelector("code");
        const langMatch = codeEl?.className.match(/language-([\w-]+)/);
        const langLabel = langMatch ? langMatch[1].toUpperCase() : "CODE";

        // Wrapper container
        const wrapper = document.createElement("div");
        wrapper.className = "code-block-wrapper";

        // Top header bar (window dots + language + copy button)
        const header = document.createElement("div");
        header.className = "code-block-header";

        const leftGroup = document.createElement("div");
        leftGroup.className = "flex items-center gap-2";
        leftGroup.innerHTML = `
          <div class="flex items-center gap-1.5" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-500/70"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-500/70"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/70"></span>
          </div>
          <span class="ml-1.5 text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">${langLabel}</span>
        `;

        const button = document.createElement("button");
        button.className =
          "copy-code-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/80 text-[11px] font-medium text-slate-300 hover:text-white transition-colors focus:outline-none cursor-pointer";
        button.type = "button";
        button.setAttribute("aria-label", "Salin kode");

        const defaultBtnHtml = `
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          <span>Salin</span>
        `;
        const copiedBtnHtml = `
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-400"><path d="M20 6 9 17l-5-5"/></svg>
          <span class="text-emerald-400">Tersalin</span>
        `;
        button.innerHTML = defaultBtnHtml;

        button.addEventListener("click", () => {
          const textToCopy = (codeEl ? codeEl.innerText : pre.innerText).trim();
          navigator.clipboard
            .writeText(textToCopy)
            .then(() => {
              button.innerHTML = copiedBtnHtml;
              toast.success("Kode berhasil disalin!");
              setTimeout(() => {
                button.innerHTML = defaultBtnHtml;
              }, 2000);
            })
            .catch((err) => {
              console.error("Gagal menyalin kode:", err);
              toast.error("Gagal menyalin kode.");
            });
        });

        header.appendChild(leftGroup);
        header.appendChild(button);

        pre.parentNode?.insertBefore(wrapper, pre);
        wrapper.appendChild(header);
        wrapper.appendChild(pre);
      });
    }, [enhancedContent]);

    return (
      <div
        ref={containerRef}
        className={
          className ||
          [
            "markdown-content prose prose-base md:prose-lg dark:prose-invert max-w-none break-words",
            "text-slate-900 dark:text-slate-100",
            "prose-headings:text-foreground prose-headings:font-display prose-headings:font-black prose-headings:tracking-tight",
            "prose-h2:text-xl sm:prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border/60",
            "prose-h3:text-lg sm:prose-h3:text-xl md:prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3",
            "prose-p:text-slate-800 dark:prose-p:text-slate-200 prose-p:leading-[1.8]",
            "prose-li:text-slate-800 dark:prose-li:text-slate-200 prose-li:leading-[1.75]",
            "prose-strong:text-slate-950 dark:prose-strong:text-white prose-strong:font-bold",
            "prose-a:text-primary prose-a:font-medium prose-a:no-underline hover:prose-a:underline",
            "prose-blockquote:border-l-4 prose-blockquote:border-l-primary prose-blockquote:bg-primary/5 prose-blockquote:py-3 prose-blockquote:px-4 prose-blockquote:rounded-r-xl prose-blockquote:text-slate-800 dark:prose-blockquote:text-slate-200 prose-blockquote:not-italic",
            "prose-code:before:content-none prose-code:after:content-none",
            "prose-img:rounded-2xl prose-img:border prose-img:border-border/60",
            "prose-hr:border-border/60",
          ].join(" ")
        }
        dangerouslySetInnerHTML={{ __html: enhancedContent }}
      />
    );
  }
);

MarkdownRenderer.displayName = "MarkdownRenderer";
