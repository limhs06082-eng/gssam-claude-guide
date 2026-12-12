"use client";

import { useEffect, useState } from "react";

/**
 * 푸터의 방문자 수 한 줄. Supabase 프로젝트 gssam-guide-visits의 record_visit 함수를 부른다.
 * ChatGPT 가이드도 같은 프로젝트를 쓰고 site 값만 다르다.
 *
 * - 아래 키는 브라우저에서 쓰라고 만든 공개 키다. 표는 RLS로 막혀 있고 함수 하나만 열려 있다.
 * - 같은 브라우저는 하루(한국 시간)에 한 번만 센다. 그 표시는 이 브라우저의 LocalStorage에만 남는다.
 * - 배포 주소에서만 센다. 개발 서버에서는 숫자를 읽기만 한다.
 */
const SUPABASE_URL = "https://wmdoqdlruoqfahknpgrg.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_BaTfp5heEYIGwIG9Lb9B8A_K7aTZpAL";
const SITE = "claude-guide";
const COUNTED_DAY_KEY = "claude-guide-visit-day";
const PRODUCTION_HOST = "limhs06082-eng.github.io";

type VisitCounts = { today: number; total: number };

// 개발 모드에서 effect가 두 번 실행돼도 한 번만 요청하도록 요청을 모듈에 보관한다.
let request: Promise<VisitCounts | null> | null = null;

function seoulToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}

function readCountedDay(): string | null {
  try {
    return window.localStorage.getItem(COUNTED_DAY_KEY);
  } catch {
    return null;
  }
}

function writeCountedDay(day: string) {
  try {
    window.localStorage.setItem(COUNTED_DAY_KEY, day);
  } catch {
    // 저장소를 쓸 수 없는 브라우저(사생활 보호 모드 등)는 방문마다 세어질 수 있다.
  }
}

async function recordVisit(): Promise<VisitCounts | null> {
  const today = seoulToday();
  const shouldCount = window.location.hostname === PRODUCTION_HOST && readCountedDay() !== today;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_visit`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_site: SITE, p_count: shouldCount }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<VisitCounts>;
    if (typeof data.today !== "number" || typeof data.total !== "number") return null;
    if (shouldCount) writeCountedDay(today);
    return { today: data.today, total: data.total };
  } catch {
    return null;
  }
}

export function VisitCounter() {
  const [counts, setCounts] = useState<VisitCounts | null>(null);

  useEffect(() => {
    request ??= recordVisit();
    let active = true;
    request.then((result) => {
      if (active) setCounts(result);
    });
    return () => {
      active = false;
    };
  }, []);

  // 숫자를 못 받아 오면 줄 자체를 보이지 않는다(사이트 이용에는 지장이 없다).
  if (!counts) return null;
  const n = (v: number) => v.toLocaleString("ko-KR");
  return (
    <p>
      오늘 방문자 {n(counts.today)}명 · 전체 방문자 {n(counts.total)}명
    </p>
  );
}
