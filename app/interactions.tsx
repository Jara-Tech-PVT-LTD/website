"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Globe,
  House,
  Layers,
  LayoutGrid,
  Mail,
  Menu,
  MessageSquareMore,
  Minus,
  Plus,
  Send,
  UserRound,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { copy } from "./content";
import { Action, Mark } from "./ui";

type Props = { fr: boolean };
const icons = [House, LayoutGrid, Layers, UserRound, Mail];

export function Nav({ fr, path }: Props & { path: string }) {
  const { pages, url, t, book } = copy(fr);
  const [open, setOpen] = useState("");
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen("");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen("");
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const languages = ["en", "fr"].map((lang) => (
    <Link
      key={lang}
      href={(lang === "fr" ? "/fr/" : "/") + path}
      lang={lang}
      aria-current={fr === (lang === "fr") ? "true" : undefined}
    >
      {lang.toUpperCase()}
    </Link>
  ));
  const links = pages.map(([route, name], i) => {
    const Icon = icons[i];
    const current = route ? path.startsWith(route) : path === "";
    return (
      <Link
        key={name}
        href={url(route)}
        aria-current={current ? "page" : undefined}
        onClick={() => setOpen("")}
      >
        {current && <Icon size={17} />} {name}
      </Link>
    );
  });
  return (
    <header ref={root}>
      <div className="progress" />
      <nav aria-label={t("Main", "Navigation")}>
        <Link className="logo node" href={url()} aria-label="JARA Tech">
          <Mark />
        </Link>
        <div className="node desktop">
          <div className="pages">{links}</div>
        </div>
        <div className="node desktop">
          <button
            className="lang"
            aria-label={t("Change language", "Changer de langue")}
            aria-expanded={open === "lang"}
            onClick={() => setOpen(open ? "" : "lang")}
          >
            <Globe size={16} />
            {fr ? "FR" : "EN"}
            <ChevronDown size={13} />
          </button>
          {open === "lang" && <div className="choices">{languages}</div>}
        </div>
        <div className="node mobile">
          <button aria-expanded={open === "menu"} onClick={() => setOpen(open ? "" : "menu")}>
            Menu {open === "menu" ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <div className="node nav-cta">
          <Action href={url("contact/#contact-options")}>{book}</Action>
        </div>
      </nav>
      {open === "menu" && (
        <div className="flyout mobile">
          {links}
          <div>
            <Globe size={16} />
            {languages}
          </div>
        </div>
      )}
    </header>
  );
}

export function Motion() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            reveal.unobserve(target);
            gsap.fromTo(
              target,
              { y: 32, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity" },
            );
          }),
        { rootMargin: "0px 0px -4% 0px" },
      );
      document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
      const trail = document.querySelector<SVGPathElement>(".trail");
      const scroll = () => {
        if (!trail) return;
        const rect = trail.getBoundingClientRect();
        const p = gsap.utils.clamp(0, 1, (innerHeight * 0.82 - rect.top) / rect.height);
        trail.style.strokeDashoffset = String(1 - p);
      };
      scroll();
      window.addEventListener("scroll", scroll, { passive: true });
      return () => {
        reveal.disconnect();
        window.removeEventListener("scroll", scroll);
      };
    });
    return () => media.revert();
  }, []);
  return null;
}

export function AnimatedWord({ fr, ending = false }: Props & { ending?: boolean }) {
  const words = ending
    ? fr
      ? ["créons.", "lançons.", "codons."]
      : ["design it.", "build it.", "launch it."]
    : fr
      ? ["au produit.", "au site.", "à l’appli."]
      : ["Launch.", "Website.", "App.", "SaaS."];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2950);
    return () => clearInterval(timer);
  }, [words.length]);
  return (
    <span className="word" key={index}>
      {words[index]}
    </span>
  );
}

export function Reel({ fr }: Props) {
  const { projects, url } = copy(fr);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    const nodes = Array.from(el.children) as HTMLElement[];
    let shift = 0,
      width = 0,
      step = 0,
      paused = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      const offset = -((nodes.length / 3) * step) + step * 3 - shift;
      el.style.transform = "translate3d(" + offset + "px,0,0)";
      nodes.forEach((node, i) => {
        const dist = Math.abs(offset + (i + 0.5) * step);
        if (dist > width * 0.5 + step) return;
        const trim = Math.min(14, Math.pow(dist / (width * 0.5), 1.42) * 13);
        node.style.clipPath = "inset(" + trim + "% 0)";
      });
    };
    const resize = () => {
      width = el.parentElement!.clientWidth;
      const nextStep = nodes[1].getBoundingClientRect().left - nodes[0].getBoundingClientRect().left;
      if (step) shift *= nextStep / step;
      step = nextStep;
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el.parentElement!);
    const play = (_: number, delta: number) => {
      if (!step || paused || reduced.matches || window.scrollY > window.innerHeight * 1.5) return;
      shift = (shift + Math.min(delta, 50) * 0.034) % (step * 6);
      draw();
    };
    const stop = () => {
      paused = true;
    };
    const start = () => {
      paused = false;
    };
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
    resize();
    gsap.ticker.add(play);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(play);
      el.removeEventListener("mouseenter", stop);
      el.removeEventListener("mouseleave", start);
    };
  }, []);
  return (
    <div className="reel" aria-hidden="true">
      <div ref={track}>
        {[...projects, ...projects, ...projects].map(([name], i) => (
          <Link
            key={i}
            tabIndex={-1}
            href={url("work/" + name.toLowerCase() + "/")}
            style={{ backgroundImage: "url(/work/" + name.toLowerCase() + ".webp)" }}
          />
        ))}
      </div>
    </div>
  );
}

export function Projects({ fr, all = false }: Props & { all?: boolean }) {
  const { t, url, projects, types } = copy(fr);
  const [filter, setFilter] = useState(-1);
  const shown = all
    ? projects.filter(([, type]) => filter < 0 || type === filter || (filter === 2 && type === 3))
    : [projects[4], projects[5], projects[1], projects[3]];
  return (
    <>
      {all && (
        <div className="filters">
          {[t("All", "Tous"), ...types].map((label, i) => (
            <button key={label} aria-pressed={filter === i - 1} onClick={() => setFilter(i - 1)}>
              {label}
            </button>
          ))}
          <small aria-live="polite">
            {shown.length} {shown.length === 1 ? t("project", "projet") : t("projects", "projets")}
          </small>
        </div>
      )}
      <div className="projects">
        {shown.map(([name, , subtitle]) => (
          <Link className="project" key={name} href={url("work/" + name.toLowerCase() + "/")}>
            <div className="folder">
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ backgroundImage: "url(/work/" + name.toLowerCase() + ".webp)" }} />
              ))}
              <section>
                <strong>{name}</strong>
                {subtitle}
                <small>Concept · 2026</small>
                <i>
                  <ArrowRight />
                </i>
              </section>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export function FAQ({ fr }: Props) {
  const { faq } = copy(fr);
  const [choice, set] = useState(0);
  return (
    <div className="questions">
      {faq.map(([q, a], i) => (
        <div key={q} className={choice === i ? "expanded" : ""}>
          <button
            aria-expanded={choice === i}
            aria-controls={"answer" + i}
            onClick={() => {
              set(choice === i ? -1 : i);
            }}
          >
            <b>0{i + 1}</b>
            {q}
            <i>{choice === i ? <Minus /> : <Plus />}</i>
          </button>
          <div id={"answer" + i} aria-hidden={choice !== i}>
            <p>
              <strong>JARA Tech</strong>
              {a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Chat({ fr }: Props) {
  const { t, url, faq } = copy(fr);
  const [open, set] = useState(false);
  const [messages, update] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [open, messages]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  function reply(input: string) {
    const question = input.trim();
    if (!question) return;
    const index = faq.findIndex(([q]) => q === question);
    const match =
      index >= 0
        ? index
        : [
            /cost|price|budget|pricing|quote|devis|coût|tarif|prix/i,
            /how long|time|when|days|week|durée|délai|temps/i,
            /world|international|country|abroad|pays/i,
            /bot|\bai\b|assistant|\bia\b/i,
            /support|after|maintenance|suivi|après/i,
          ].findIndex((r) => r.test(question));
    const answer =
      faq[match]?.[1] ??
      (/service|build|design|web|app|product/i.test(question)
        ? t(
            "We design and develop websites, apps, dashboards and SaaS products. Visit Services for details.",
            "Nous concevons des sites, des applications, des tableaux de bord et des produits SaaS.",
          )
        : t(
            "I can help with pricing, timelines and services. For a specific project, use the contact form below.",
            "Je peux parler des tarifs, délais et services. Pour un projet précis, contactez notre équipe ci-dessous.",
          ));
    update((prev) => [...prev, question, answer]);
  }
  return (
    <aside className="chat">
      {open ? (
        <section>
          <div className="chat-top">
            <Mark />
            JARA Tech · FAQ
            <button aria-label={t("Close", "Fermer")} onClick={() => set(false)}>
              <X />
            </button>
          </div>
          <div className="thread" ref={box} aria-live="polite">
            <p>
              {t(
                "Hi! What would you like to know about working with JARA Tech?",
                "Bonjour ! Que souhaitez-vous savoir sur JARA Tech ?",
              )}
            </p>
            {faq.slice(0, 3).map(([q]) => (
              <button key={q} onClick={() => reply(q)}>
                {q}
              </button>
            ))}
            {messages.map((item, i) => (
              <p key={i} className={i % 2 ? "" : "question"}>
                {item}
              </p>
            ))}
            <Link href={url("contact/")}>{t("Contact the team", "Contacter l’équipe")} →</Link>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem("question") as HTMLInputElement;
              reply(input.value);
              input.value = "";
            }}
          >
            <input
              name="question"
              aria-label="Question"
              placeholder={t("Ask a question…", "Votre question…")}
              maxLength={400}
            />
            <button aria-label={t("Send", "Envoyer")}>
              <Send size={18} />
            </button>
          </form>
        </section>
      ) : (
        <span>
          {t("Hi! Ask me anything about your project.", "Bonjour ! Une question sur votre projet ?")}
        </span>
      )}
      <button aria-expanded={open} aria-label="Chat · JARA Tech" onClick={() => set(!open)}>
        {open ? <X /> : <MessageSquareMore size={21} />}
      </button>
    </aside>
  );
}

export function Top({ fr }: Props) {
  return (
    <button onClick={() => window.scrollTo({ top: 0 })}>
      {fr ? "Retour en haut" : "Back to top"} <ArrowUp size={14} />
    </button>
  );
}
