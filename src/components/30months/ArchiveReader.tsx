import React, { useEffect, useRef, useState, type ReactNode } from "react";
import type {
  ArchiveBlock,
  ArchiveDocument,
  ArchiveRecord,
} from "../../lib/thirty-months/types";
import { partLabel } from "../../lib/thirty-months/types";

interface Props {
  document: ArchiveDocument;
  indexHref: string;
  previousHref?: string;
  nextHref?: string;
  preview?: boolean;
  lang?: ReaderLang;
  otherLanguageHref?: string;
}

type ReaderLang = "ko" | "en";

type PostBlock = Extract<ArchiveBlock, { b: "post" }>;

interface ThreadPostNode {
  block: PostBlock;
  children: ThreadPostNode[];
  index: number;
}

const THREAD_GAP_MINUTES = 20;

function elapsedClockMinutes(from: string, to: string): number | null {
  const parse = (value: string) => {
    const match = value.match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return null;
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours > 23 || minutes > 59) return null;
    return hours * 60 + minutes;
  };
  const start = parse(from);
  const end = parse(to);
  if (start === null || end === null) return null;
  const elapsed = end - start;
  if (elapsed >= 0) return elapsed;
  // A large negative jump can be a real midnight crossing. Small negative
  // jumps occur in recovered/partially ordered threads and must not become a
  // near-24-hour archive marker.
  return elapsed <= -12 * 60 ? elapsed + 24 * 60 : null;
}

function lastPostInThread(node: ThreadPostNode): ThreadPostNode {
  return node.children.reduce((latest, child) => {
    const candidate = lastPostInThread(child);
    return candidate.index > latest.index ? candidate : latest;
  }, node);
}

const readerCopy = {
  ko: {
    attribution: {
      recorder: "기록자",
      subject: "대상",
      interviewer: "면담자",
      purpose: "목적",
    },
    testimony: (time: string) => `증언대상 ${time}`,
    silence: (seconds: number) => `${seconds}초`,
    cut: "이후 구간 소실",
    gapLabel: (minutes: number) => `이전 대화 이후 ${minutes}분 경과`,
    gap: (minutes: number) => `+${minutes}분`,
    series: "30개월 / THE LAST DEPENDENCY",
    records: "자료",
    partial: "파일 손상 · 복구 가능",
    lost: "파일 소실 · 복구 불가",
    end: (label: string) => `${label} 끝`,
    previous: "← 이전 회차",
    index: "목록",
    next: "다음 회차 →",
    respond: "읽고 난 한 줄 남기기 →",
    respondHref:
      "mailto:eggplantiny@gmail.com?subject=30%EA%B0%9C%EC%9B%94%EC%9D%84%20%EC%9D%BD%EA%B3%A0",
    notice: "일러두기",
    noticeHref: "/30months/#notice",
    otherLanguage: "EN",
    otherLanguageLabel: "Read this part in English",
  },
  en: {
    attribution: {
      recorder: "Recorded by",
      subject: "Subject",
      interviewer: "Interviewer",
      purpose: "Purpose",
    },
    testimony: (time: string) => `Testimony about ${time}`,
    silence: (seconds: number) =>
      `${seconds} ${seconds === 1 ? "second" : "seconds"}`,
    cut: "Remainder lost",
    gapLabel: (minutes: number) =>
      `${minutes} minutes since the previous thread`,
    gap: (minutes: number) => `+${minutes} min`,
    series: "30 MONTHS / THE LAST DEPENDENCY",
    records: "Records",
    partial: "File damaged · recoverable",
    lost: "File lost · not recoverable",
    end: (label: string) => `End of ${label}`,
    previous: "← Previous",
    index: "Contents",
    next: "Next →",
    respond: "Leave a line after reading →",
    respondHref:
      "mailto:eggplantiny@gmail.com?subject=After%20reading%2030%20Months",
    notice: "Reading notes",
    noticeHref: "/en/fiction/#notice",
    otherLanguage: "KO",
    otherLanguageLabel: "이 회차를 한국어로 읽기",
  },
};

// R-3/R-4에 의해 배치 기준이 되는 두 번째 시계. 헤더에 상시 노출한다 —
// 배열 원칙이 공표되어 있어야 보존 번호와 시점의 어긋남이 읽힌다.
function placementClock(
  record: ArchiveRecord,
  lang: ReaderLang,
): string | null {
  const testimony = record.attribution?.testimonyTime;
  if (testimony) return readerCopy[lang].testimony(testimony);
  if (record.type === "DX" && record.provenance) {
    const collected = record.provenance.split("·")[0]?.trim();
    if (collected) return collected;
  }
  return null;
}

const silenceHeight = (seconds: number) =>
  Math.min(Math.max(1.4 + seconds * 0.22, 1.4), 8);

function ArchiveBlockView({
  block,
  personas,
  lang,
  depth = 0,
}: {
  block: ArchiveBlock;
  personas?: Record<string, string>;
  lang: ReaderLang;
  depth?: number;
}) {
  switch (block.b) {
    case "speech":
      {
        const speakerLength = Array.from(block.who.replace(/\s+/g, "")).length;
        const speechClass =
          // English names rarely fit the narrow speaker column, so every
          // English label sits above its line instead of mixing both layouts.
          lang === "en" || speakerLength > 5
            ? "archive-speech archive-speech-long-speaker"
            : "archive-speech";
      return (
        <div className={speechClass}>
          <div className="archive-speaker">{block.who}</div>
          <div className="archive-speech-text">{block.text}</div>
        </div>
      );
      }
    case "para":
      return <p className="archive-paragraph">{block.text}</p>;
    case "cue":
      return <div className="archive-cue">{block.text}</div>;
    case "silence":
      return (
        <div
          className="archive-silence"
          style={{ minHeight: `${silenceHeight(block.sec)}rem` }}
        >
          <div className="archive-silence-label">
            {readerCopy[lang].silence(block.sec)}
            {block.note ? ` · ${block.note}` : ""}
          </div>
        </div>
      );
    case "post": {
      const author = block.who ? (personas?.[block.who] ?? block.who) : null;
      return (
        <div
          className={
            depth > 0
              ? "archive-post archive-post-reply"
              : "archive-post archive-post-root"
          }
          data-depth={depth}
        >
          <div className="archive-post-head">
            {author && <span className="archive-post-author">{author}</span>}
            <span className="archive-post-time">{block.ts}</span>
          </div>
          <div className="archive-post-text">{block.text}</div>
        </div>
      );
    }
    case "notice": {
      const lines = block.text.split("\n");
      const hasTitle = lines[0]?.startsWith("■");
      const title = hasTitle ? lines[0].replace(/^■\s*/, "") : null;
      const body = (hasTitle ? lines.slice(1) : lines).join("\n").trim();
      return (
        <div className="archive-notice">
          {title && <div className="archive-notice-title">{title}</div>}
          <div className="archive-notice-body">{body}</div>
        </div>
      );
    }
    case "hand":
      return <div className="archive-hand">{block.text}</div>;
    case "ledger": {
      // Source rows align columns with runs of spaces; fonts must not be
      // trusted to preserve that. Split on 2+ spaces into an invisible table.
      const rows = block.rows
        .split("\n")
        .map((row) => row.trim())
        .filter(Boolean)
        .map((row) => row.split(/\s{2,}/).map((cell) => cell.trim()));
      const columnCount = Math.max(1, ...rows.map((cells) => cells.length));
      return (
        <div className="archive-ledger">
          <div className="archive-ledger-name">{block.name}</div>
          <table className="archive-ledger-table">
            <tbody>
              {rows.map((cells, rowIndex) => (
                <tr key={rowIndex}>
                  {cells.map((cell, cellIndex) => {
                    const last = cellIndex === cells.length - 1;
                    return (
                      <td
                        key={cellIndex}
                        colSpan={last ? columnCount - cells.length + 1 : 1}
                        className={last && cells.length > 1 ? "archive-ledger-value" : "archive-ledger-key"}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note && (
            <div className="archive-ledger-note">· {block.note}</div>
          )}
        </div>
      );
    }
    case "editorial":
      return (
        <div className="archive-editorial">
          [{block.code}] {block.basis}
        </div>
      );
    case "cut":
      return (
        <div className="archive-void" role="note">
          {readerCopy[lang].cut}
        </div>
      );
  }
}

function ArchiveThreadNodeView({
  node,
  personas,
  lang,
  depth = 0,
}: {
  node: ThreadPostNode;
  personas?: Record<string, string>;
  lang: ReaderLang;
  depth?: number;
}) {
  return (
    <div className="archive-post-node" data-depth={depth}>
      <ArchiveBlockView
        block={node.block}
        personas={personas}
        lang={lang}
        depth={depth}
      />
      {node.children.length > 0 && (
        <div className="archive-post-children">
          {node.children.map((child) => (
            <ArchiveThreadNodeView
              node={child}
              personas={personas}
              lang={lang}
              depth={depth + 1}
              key={`${child.index}-${child.block.ts}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function RecordMedia({ record }: { record: ArchiveRecord }) {
  if (!record.media) return null;
  return (
    <>
      {record.media.map((media, index) => (
        <figure className="archive-media" key={`${record.id}-media-${index}`}>
          {media.type === "image" ? (
            <img src={media.src} alt={media.alt} loading="lazy" />
          ) : (
            <video controls preload="metadata" aria-label={media.alt}>
              <source src={media.src} />
            </video>
          )}
          {media.caption && <figcaption>{media.caption}</figcaption>}
        </figure>
      ))}
    </>
  );
}

function RecordProvenance({
  record,
  visible,
  lang,
}: {
  record: ArchiveRecord;
  visible: boolean;
  lang: ReaderLang;
}) {
  const attributionLabels = readerCopy[lang].attribution;
  const attribution = record.attribution
    ? Object.entries(record.attribution)
        .filter(([key]) => key in attributionLabels)
        .map(
          ([key, value]) =>
            `${attributionLabels[key as keyof typeof attributionLabels]} ${value}`,
        )
    : [];
  const lines = [record.provenance, ...attribution].filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <div className="archive-provenance" aria-hidden={!visible}>
      {lines.map((line) => (
        <div key={line}>[{line}]</div>
      ))}
    </div>
  );
}

export default function ArchiveReader({
  document,
  indexHref,
  previousHref,
  nextHref,
  preview = false,
  lang = "ko",
  otherLanguageHref,
}: Props) {
  const t = readerCopy[lang];
  const label = partLabel(document.part);
  const firstRecord = document.items.find((item) => item.kind === "record");
  const [currentId, setCurrentId] = useState(
    firstRecord?.id ?? document.range.from,
  );
  const showProvenance = false;
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    const records = root.querySelectorAll<HTMLElement>("[data-accession]");
    let scrollFrame = 0;
    const syncCurrentFromScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        let current = records.item(0);
        const readingLine = window.innerHeight * 0.3;
        for (const record of records) {
          if (record.getBoundingClientRect().top <= readingLine)
            current = record;
          else break;
        }
        setCurrentId(current?.dataset.accession ?? document.range.from);
      });
    };
    const accessionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setCurrentId((entry.target as HTMLElement).dataset.accession ?? "");
        }
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    records.forEach((record) => accessionObserver.observe(record));
    window.addEventListener("scroll", syncCurrentFromScroll, { passive: true });
    syncCurrentFromScroll();

    const silences = root.querySelectorAll<HTMLElement>(".archive-silence");
    const silenceObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        }
      },
      { threshold: 0.1 },
    );
    silences.forEach((silence) => silenceObserver.observe(silence));

    return () => {
      accessionObserver.disconnect();
      silenceObserver.disconnect();
      window.removeEventListener("scroll", syncCurrentFromScroll);
      cancelAnimationFrame(scrollFrame);
    };
  }, [document]);

  const renderRecordBody = (record: ArchiveRecord): ReactNode => {
    if (record.preservation === "lost") {
      return (
        <div className="archive-lost">
          content unavailable / metadata preserved
        </div>
      );
    }
    const segments: ReactNode[] = [];
    let postRun: Array<{ block: PostBlock; index: number }> = [];
    const flushPostRun = (key: string) => {
      if (postRun.length === 0) return;

      const nodesByIndex = new Map<number, ThreadPostNode>();
      const lastIndexByAuthor = new Map<string, number>();
      const roots: ThreadPostNode[] = [];
      let lastTopLevel = -1;

      postRun.forEach(({ block, index }) => {
        const node: ThreadPostNode = { block, children: [], index };
        nodesByIndex.set(index, node);

        let parentIndex = -1;
        if (block.re !== undefined) {
          parentIndex = lastIndexByAuthor.get(block.re) ?? lastTopLevel;
        } else if (block.reply) {
          parentIndex = lastTopLevel;
        }

        const parent = nodesByIndex.get(parentIndex);
        if (parent) {
          parent.children.push(node);
        } else {
          roots.push(node);
          lastTopLevel = index;
        }

        if (block.who) lastIndexByAuthor.set(block.who, index);
      });

      roots.forEach((root, rootIndex) => {
        const previousRoot = roots[rootIndex - 1];
        const previousLastPost = previousRoot
          ? lastPostInThread(previousRoot)
          : null;
        const gapMinutes =
          record.type === "WA" && previousLastPost
            ? elapsedClockMinutes(previousLastPost.block.ts, root.block.ts)
            : null;
        const showGap =
          gapMinutes !== null && gapMinutes >= THREAD_GAP_MINUTES;
        segments.push(
          <div className="archive-thread" key={`${key}-${rootIndex}`}>
            {showGap && (
              <div
                className="archive-thread-gap"
                aria-label={t.gapLabel(gapMinutes)}
              >
                {t.gap(gapMinutes)}
              </div>
            )}
            <ArchiveThreadNodeView
              node={root}
              personas={record.personas}
              lang={lang}
            />
          </div>,
        );
      });
      postRun = [];
    };
    record.blocks.forEach((block, index) => {
      const key = `${record.id}-${index}`;
      if (block.b === "post") {
        postRun.push({ block, index });
        return;
      }
      flushPostRun(`${key}-t`);
      segments.push(
        <ArchiveBlockView
          block={block}
          personas={record.personas}
          lang={lang}
          key={key}
        />,
      );
    });
    flushPostRun(`${record.id}-tail`);
    const hasTranscript = record.blocks.some((block) => block.b === "speech");
    return (
      <div
        className={`archive-record-body archive-type-${record.type}${hasTranscript ? " archive-has-transcript" : ""}`}
      >
        {segments}
      </div>
    );
  };

  return (
    <div
      ref={scope}
      className={
        showProvenance ? "archive-reader has-provenance" : "archive-reader"
      }
    >
      <header className="archive-topbar">
        <a href={indexHref}>{label}</a>
        <b aria-live="polite">{currentId}</b>
        {otherLanguageHref && (
          <a
            className="archive-language-link"
            href={otherLanguageHref}
            lang={lang === "ko" ? "en" : "ko"}
            hrefLang={lang === "ko" ? "en" : "ko"}
            aria-label={t.otherLanguageLabel}
          >
            {t.otherLanguage}
          </a>
        )}
      </header>

      <main className="archive-main">
        <header className="archive-parthead">
          <div className="archive-series">{t.series}</div>
          <h1>{label}</h1>
          <div className="archive-range">
            {t.records} {document.range.from} – {document.range.to}
            {preview && (
              <span className="archive-preview-label"> · DEV PREVIEW</span>
            )}
          </div>
          <hr />
        </header>

        <div className="archive-items">
          {document.items.map((item) => {
            if (item.kind === "collapse") {
              return (
                <div
                  className="archive-collapse"
                  key={`${item.from}-${item.to}`}
                >
                  <div className="archive-collapse-range">
                    {item.from} – {item.to}
                  </div>
                  <div className="archive-collapse-caption">
                    content unavailable / metadata preserved
                  </div>
                </div>
              );
            }

            return (
              <section
                className="archive-record"
                id={`record-${item.id}`}
                data-accession={item.id}
                key={item.id}
              >
                <header className="archive-record-head">
                  <h2>{item.id}</h2>
                  <div className="archive-source">{item.source}</div>
                  <div className="archive-time">{item.time}</div>
                  {placementClock(item, lang) && (
                    <div className="archive-time-anchor">
                      {placementClock(item, lang)}
                    </div>
                  )}
                  {item.damage && (
                    <div className="archive-damage">
                      {item.damage.duration}
                      {item.preservation === "partial" && (
                        <>
                          <br />
                          {t.partial} {item.damage.recovered}
                        </>
                      )}
                      {item.preservation === "lost" && (
                        <>
                          <br />
                          {t.lost}
                        </>
                      )}
                    </div>
                  )}
                  <RecordProvenance
                    record={item}
                    visible={showProvenance}
                    lang={lang}
                  />
                </header>
                <div
                  className={
                    item.source.includes("대화방")
                      ? "archive-body archive-body-chat"
                      : "archive-body"
                  }
                >
                  {renderRecordBody(item)}
                </div>
                <RecordMedia record={item} />
              </section>
            );
          })}
        </div>

        <footer className="archive-footer">
          <div>
            <span className="archive-end">{t.end(label)}</span>
            {previousHref ? (
              <a href={previousHref}>{t.previous}</a>
            ) : (
              <span>{t.previous}</span>
            )}
          </div>
          <a className="archive-index-link" href={indexHref}>
            {t.index}
          </a>
          {nextHref ? (
            <a href={nextHref}>{t.next}</a>
          ) : document.part === "epilogue" ? (
            <a href={t.respondHref}>{t.respond}</a>
          ) : (
            <span>{t.next}</span>
          )}
        </footer>
      </main>

      <a className="archive-notice-link" href={t.noticeHref}>
        {t.notice}
      </a>
    </div>
  );
}
