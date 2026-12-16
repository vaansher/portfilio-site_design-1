import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import motionData from "./motion-data.json";

export function Anchor({ to, nodeId, children }: { to: string; nodeId: string; children: ReactNode }) {
  return <a href={`#${to}`} data-node-id={nodeId} className="site-anchor relative inline-flex shrink-0 items-center leading-[1.4] transition-colors hover:text-[#3c5791]">{children}</a>;
}

export function useHover() {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  return {
    active: hover || focus,
    props: {
      tabIndex: 0,
      onPointerEnter: () => setHover(true),
      onPointerLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
    },
  };
}

type LightboxProps = HTMLAttributes<HTMLButtonElement> & {
  src: string;
  width: number;
  height: number;
  closeIcon: boolean;
  label: string;
};

// The source interactions open a blurred, 80%-viewport preview and dismiss on any click.
export function Lightbox({ src, width, height, closeIcon, label, children, className, ...attributes }: LightboxProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (!open) return;
    const modal = dialog.current;
    modal?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (modal?.open) modal.close();
      document.body.style.overflow = overflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return <>
    <button {...attributes} ref={trigger} type="button" aria-label={label} aria-haspopup="dialog" className={`${className} cursor-zoom-in`} onClick={() => setOpen(true)}>{children}</button>
    {open && createPortal(
      <dialog ref={dialog} aria-label={label} className="site-lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out items-center justify-center bg-transparent p-0 open:flex"
        onClick={close} onClose={() => setOpen(false)} onKeyDown={(event) => {
          if (event.key === "Enter") { event.preventDefault(); close(); }
        }}>
        <img className="motion-safe:animate-[site-lightbox-enter_.3s_ease-out] max-h-[80dvh] max-w-[80vw] object-contain" src={src} width={width} height={height} alt="Изображение проекта" />
        <button type="button" autoFocus aria-label="Закрыть изображение" onClick={close}
          className={`absolute top-4 right-4 grid size-14 place-items-center rounded-full text-black hover:bg-white/30 ${closeIcon ? "bg-white/10" : "sr-only focus-visible:not-sr-only focus-visible:bg-white"}`}>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 3 18 18M21 3 3 21" /></svg>
        </button>
      </dialog>, document.body)}
  </>;
}

export function SiteMotion() {
  useEffect(() => {
    function fallback(event: Event) {
      if (!(event.target instanceof HTMLImageElement)) return;
      event.target.alt ||= "Изображение недоступно";
      event.target.classList.add("bg-[#edf1fa]", "text-[#183170]");
    }
    document.addEventListener("error", fallback, true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return () => document.removeEventListener("error", fallback, true);

    type Entry = [number, number, number, number, number, boolean, string];
    const entries = new Map<HTMLElement, Entry>();
    const observer = new IntersectionObserver((changes) => {
      for (const { target, isIntersecting } of changes) {
        if (!isIntersecting || !(target instanceof HTMLElement) || reduced.matches) continue;
        const [opacity, x, y, duration, delay, once] = entries.get(target)!;
        target.animate([{ opacity, translate: `${x}px ${y}px` }, { opacity: 1, translate: "0px 0px" }], {
          duration: duration * 1000, delay: delay * 1000, easing: "cubic-bezier(.215,.61,.355,1)", fill: "backwards",
        });
        if (once) observer.unobserve(target);
      }
    });
    for (const [id, entry] of Object.entries(motionData)) {
      const element = document.querySelector<HTMLElement>(`[data-node-id="${id}"]`);
      if (element) {
        entries.set(element, entry as Entry);
        observer.observe(element);
      }
    }
    const cover = document.querySelector<HTMLElement>('[data-node-id="I4198:229;2248:291"]');
    let frame = 0;
    function parallax() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (cover) cover.style.translate = `0 ${reduced.matches ? 0 : Math.min(window.scrollY, 812) * .05}px`;
      });
    }
    window.addEventListener("scroll", parallax, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", parallax);
      document.removeEventListener("error", fallback, true);
    };
  }, []);
  return null;
}
