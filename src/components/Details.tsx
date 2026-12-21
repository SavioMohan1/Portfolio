import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useScrollLock } from "../hooks/smoothScroll";
import { stories, type Story } from "../data/stories";
import { Cover } from "./Cover";

export function Details({
  id,
  info,
  label,
  inline = false,
}: {
  id?: string;
  info?: Story;
  label?: string;
  inline?: boolean;
}) {
  const item = info ?? stories[id!];
  const trigger = useRef<HTMLButtonElement>(null);
  const [opened, setOpen] = useState(false);
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={inline ? "expand-line" : "expand-card"}
        data-cursor="view"
        aria-haspopup="dialog"
        aria-label={"Details for " + (label ?? item.title)}
        onClick={() => setOpen(true)}
      >
        {inline ? label : <span aria-hidden="true">↗</span>}
      </button>
      {opened &&
        createPortal(
          <Sheet
            item={item}
            source={trigger.current!}
            close={() => setOpen(false)}
          />,
          document.body,
        )}
    </>
  );
}

function Sheet({
  item,
  source,
  close,
}: {
  item: Story;
  source: HTMLElement;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  useScrollLock(true);
  function animate(back: boolean) {
    const dialog = ref.current!;
    const box = source.getBoundingClientRect();
    const dx = box.left + box.width / 2 - innerWidth / 2;
    const dy = box.top + box.height / 2 - innerHeight / 2;
    const scale = Math.min(
      0.86,
      Math.max(0.38, box.width / dialog.offsetWidth),
    );
    return dialog.animate(
      [
        {
          transform:
            "translate(" + dx + "px," + dy + "px) scale(" + scale + ")",
          opacity: 0,
        },
        { transform: "translate(0,0) scale(1)", opacity: 1 },
      ],
      {
        duration: reduced ? 0 : back ? 270 : 400,
        easing: back ? "cubic-bezier(.6,0,.8,.3)" : "cubic-bezier(.2,.8,.25,1)",
        direction: back ? "reverse" : "normal",
        fill: "both",
      },
    );
  }
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showModal();
    const enter = animate(false);
    return () => {
      enter.cancel();
      el.close();
      source.focus({ preventScroll: true });
    };
  }, [source]);
  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    ref.current!.classList.add("leaving");
    animate(true).onfinish = close;
  }
  const social = item.link?.includes("instagram.com");
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      className="story-sheet"
      aria-label={item.title}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
    >
      <div>
        <button
          className="story-close"
          onClick={dismiss}
          aria-label="Close details"
        >
          ×
        </button>
        <div className="relative min-h-44 sm:min-h-56 flex items-end pt-12">
          <Cover art={item.art} />
          <div className="relative w-full bg-gradient-to-t from-ink-2 to-transparent p-6 pt-12 sm:px-10">
            <p className="text-xs tracking-widest uppercase text-amethyst-2 font-bold">
              {item.role}
            </p>
            <h2 className="font-display text-4xl leading-none mt-2 sm:text-5xl">
              {item.title}
            </h2>
          </div>
        </div>
        <div className="px-6 pb-8 sm:px-10">
          <p className="text-sm text-mist">{item.period}</p>
          <p className="my-5 text-lg text-bone">{item.summary}</p>
          <ul className="space-y-3 list-disc pl-4 marker:text-amethyst-2 text-sm text-bone/80 leading-relaxed">
            {item.points.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span key={t} className="glass rounded-full px-3 py-1 text-xs">
                {t}
              </span>
            ))}
          </div>
          {(item.link || item.repo) && (
            <div className="mt-7 flex gap-6 text-sm font-semibold text-amethyst-2">
              {item.link && (
                <a target="_blank" rel="noreferrer" href={item.link}>
                  {social ? "Instagram" : "Live site"} ↗
                </a>
              )}
              {item.repo && (
                <a href={item.repo} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
