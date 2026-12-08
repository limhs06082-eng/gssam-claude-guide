"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { ZoomInIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { withBase } from "@/lib/site";
import { cn } from "@/lib/utils";

type ZoomableImageProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
};

/**
 * 클릭하면 확대되는 이미지. Screenshot과 Figure가 함께 쓴다.
 * <img> 는 Next Link 와 달리 basePath 를 자동으로 붙이지 않는다.
 */
function ZoomableImage({
  src,
  alt,
  caption,
  className,
  frameClassName,
  imgProps,
}: ZoomableImageProps & {
  frameClassName?: string;
  imgProps?: { width?: number; height?: number };
}) {
  const [open, setOpen] = useState(false);
  const url = src.startsWith("/") ? withBase(src) : src;
  return (
    <figure className={cn("not-prose my-6", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group relative block w-full overflow-hidden rounded-lg border text-left focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
          frameClassName,
        )}
        aria-label={`${alt} 확대해서 보기`}
      >
        <img src={url} alt={alt} className="block h-auto w-full" loading="lazy" decoding="async" {...imgProps} />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md border bg-card/95 px-2 py-1 text-[0.75rem] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <ZoomInIcon className="size-3.5" aria-hidden />
          확대
        </span>
      </button>
      {caption ? (
        <figcaption className="mt-2 text-[0.875rem] leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(96vw,1200px)] p-2 sm:max-w-[min(96vw,1200px)]">
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <img src={url} alt={alt} className="block max-h-[85vh] w-auto max-w-full rounded-md object-contain" />
        </DialogContent>
      </Dialog>
    </figure>
  );
}

/**
 * 실제 앱 화면 — 얇은 테두리, 원본 비율, 클릭하면 확대. (DESIGN-SYSTEM 14절)
 * 이미지는 public/screenshots/ 아래에 두고 src="/screenshots/파일명.png" 으로 쓴다.
 */
export function Screenshot(props: ZoomableImageProps) {
  return <ZoomableImage {...props} frameClassName="bg-card" />;
}

/**
 * 개념을 정리한 그림(흐름도·비교도·장면). Codex 이미지 생성으로 만들고
 * scripts/generate-figures.mjs 가 public/figures/ 에 1600×900 WebP로 저장한다.
 * 그림 바탕색(#fbfaf7)이 밝은 테마 배경과 같아서 얇은 테두리만 보인다.
 * 어두운 테마에서는 종이처럼 밝게 두되 눈부시지 않게 살짝 어둡게 한다.
 */
export function Figure(props: ZoomableImageProps) {
  return (
    <ZoomableImage
      {...props}
      frameClassName="bg-[#fbfaf7] dark:brightness-[0.88]"
      imgProps={{ width: 1600, height: 900 }}
    />
  );
}
