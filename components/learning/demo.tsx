/* eslint-disable @next/next/no-img-element */
import { ExternalLinkIcon } from "lucide-react";
import { withBase } from "@/lib/site";

type DemoProps = {
  /** public/demos/ 아래의 예시 HTML. 예: "/demos/noise-light.html" */
  src: string;
  /** public/screenshots/demos/ 아래의 화면 이미지 */
  image: string;
  alt: string;
  caption?: string;
};

/**
 * 바이브코딩으로 만든 예시 하나. 화면을 누르거나 버튼을 누르면 예시가 새 탭에서 열린다.
 * 예시는 이 사이트가 직접 올려 둔 파일이라 basePath를 붙여야 한다.
 */
export function Demo({ src, image, alt, caption }: DemoProps) {
  const href = withBase(src);
  return (
    <figure className="not-prose my-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-lg border focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        aria-label={`${alt} 예시를 새 탭에서 열기`}
      >
        <img src={withBase(image)} alt={alt} className="block h-auto w-full transition-transform group-hover:scale-[1.01]" loading="lazy" decoding="async" width={1200} height={750} />
      </a>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[0.875rem] leading-relaxed text-muted-foreground">
        <span>{caption}</span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[0.875rem] font-medium text-primary-foreground hover:opacity-90"
        >
          직접 열어 보기
          <ExternalLinkIcon className="size-3.5" aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}
