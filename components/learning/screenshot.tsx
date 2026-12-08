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
  wideOnPhone = false,
}: ZoomableImageProps & {
  frameClassName?: string;
  imgProps?: { width?: number; height?: number };
  /** 휴대폰에서 확대 창을 화면 가득 열고 그림을 화면 두 배 폭으로 보여 준다(옆으로 밀어 보기). */
  wideOnPhone?: boolean;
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
      {caption || wideOnPhone ? (
        <figcaption className="mt-2 text-[0.875rem] leading-relaxed text-muted-foreground">
          {caption}
          {/* 터치 화면에는 hover가 없어 확대 표시가 보이지 않는다. 그림을 가리지 않게 캡션 줄에 둔다. */}
          {wideOnPhone ? (
            <span aria-hidden className={cn("hidden items-center gap-1 pointer-coarse:flex", caption && "mt-0.5")}>
              <ZoomInIcon className="size-3.5" />
              눌러서 크게 보기
            </span>
          ) : null}
        </figcaption>
      ) : null}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={cn(
            "max-w-[min(96vw,1200px)] p-2 sm:max-w-[min(96vw,1200px)]",
            wideOnPhone &&
              "max-sm:inset-0 max-sm:h-dvh max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:content-center max-sm:rounded-none max-sm:p-0 max-sm:ring-0",
          )}
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <div className={cn(wideOnPhone && "max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:bg-[#fbfaf7]")}>
            <img
              src={url}
              alt={alt}
              className={cn(
                "block max-h-[85vh] w-auto max-w-full rounded-md object-contain",
                wideOnPhone && "max-sm:max-h-none max-sm:w-[200vw] max-sm:max-w-none max-sm:rounded-none",
              )}
            />
          </div>
          {wideOnPhone ? (
            <p className="hidden px-4 text-center text-[0.8125rem] text-muted-foreground max-sm:block">
              옆으로 밀어서 보세요. 두 손가락으로 더 크게 볼 수도 있습니다.
            </p>
          ) : null}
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
      wideOnPhone
    />
  );
}
