import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CodeXml,
  Lightbulb,
  MousePointerClick,
  PenTool,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { company, copy, contact } from "./content";
import { Actions, Action, Label, Mark } from "./ui";
import { AnimatedWord, FAQ, Reel, Top } from "./interactions";

type Props = { fr: boolean };
export function Hero({ fr }: Props) {
  const { t, projects } = copy(fr);
  return (
    <>
      <section className="hero">
        <h1 aria-label={t("From Idea to Launch.", "De l’idée au produit.")}>
          {t("From Idea", "De l’idée")}
          <br />
          {fr ? "" : "to "}
          <AnimatedWord fr={fr} />
        </h1>
        <Reel fr={fr} />
        <p>
          {t(
            "JARA Tech designs and builds websites, apps, SaaS products and dashboards, from the first sketch to launch.",
            "JARA Tech conçoit des sites, des applications, des produits SaaS et des tableaux de bord, du croquis à la mise en ligne.",
          )}
        </p>
        <Actions fr={fr} home />
      </section>
      <div className="wrap brands">
        <small>{t("Project concepts", "Projets conceptuels")}</small>
        <div className="ticker">
          <div>
            {[...projects, ...projects, ...projects].map(([name], i) => (
              <b key={i} aria-hidden={i >= 6}>
                {name}
              </b>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function Services({ fr, home }: Props & { home?: boolean }) {
  const { t, url, services, types } = copy(fr);
  return (
    <section className="wrap block" id="services">
      <div className="intro reveal">
        <Label>{home ? "Services" : t("What we do", "Nos compétences")}</Label>
        <h2>
          {home
            ? t("One team from idea to launch.", "Une équipe, de l’idée au lancement.")
            : t("How we build your product.", "Comment nous créons votre produit.")}
        </h2>
        <p>
          {t(
            "Start with a single service or bring us in for the entire project.",
            "Choisissez une prestation ou confiez-nous le projet complet.",
          )}
        </p>
        {home && (
          <Action plain href={url("services/")}>
            {t("Explore services", "Voir nos services")}
          </Action>
        )}
      </div>
      {services.map(([slug, title, sub, body, tags], i) => (
        <Link className="service reveal" key={slug} href={url("services/" + slug + "/")}>
          <small>0{i + 1}</small>
          <div>
            <h3>{title}</h3>
            {sub}
          </div>
          <div>
            {body}
            <div className="tags">
              {tags.split("|").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
          <i>
            <ArrowRight />
          </i>
        </Link>
      ))}
      <div className="build">
        <small>{t("What we build", "Nos produits")}</small>
        <div className="tags">
          {[...types, "E-commerce"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ fr }: Props) {
  const { t, url } = copy(fr);
  const steps = [
    [t("Idea", "Idée"), t("Set the goal.", "Fixer l’objectif."), Lightbulb],
    ["UX", t("Plan the user journey.", "Tracer le parcours."), MousePointerClick],
    ["UI", t("Design each screen.", "Dessiner chaque écran."), PenTool],
    [
      t("Development", "Développement"),
      t("Build and connect the parts.", "Développer et intégrer."),
      CodeXml,
    ],
    [
      t("SEO & Security", "SEO et sécurité"),
      t("Test speed and access.", "Tester la vitesse et les accès."),
      ShieldCheck,
    ],
    [t("Launch", "Lancement"), t("Go live and keep improving.", "Publier et améliorer."), Rocket],
  ] as const;
  return (
    <section className="process grid-bg" id="process">
      <div className="wrap">
        <div className="intro reveal">
          <Label>{t("Process", "Méthode")}</Label>
          <h2>{t("From idea to launch, step by step.", "De l’idée au lancement, étape par étape.")}</h2>
          <p>{t("Follow your product through six stages.", "Suivez votre produit en six étapes.")}</p>
          <Action plain href={url("services/")}>
            {t("See how we work", "Notre approche")}
          </Action>
        </div>
        <div className="road">
          <svg viewBox="0 0 500 1000" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="trail"
              pathLength="1"
              d="M500 0 C500 130 0 60 0 200 C0 370 300 330 250 210 C210 130 105 310 296 322 S500 340 500 400 C500 510 0 460 0 600 S500 680 500 800 S0 860 0 1000"
            />
          </svg>
          {steps.map(([title, body, Icon], i) => (
            <div className="step" key={title}>
              <i>
                <Icon />
              </i>
              <div>
                <small>0{i + 1}</small>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ fr, page = false }: Props & { page?: boolean }) {
  const { t, url, book } = copy(fr);
  const Heading = page ? "h1" : "h2";
  const tools = ["Figma", "Geist", "React", "Next.js", "GSAP", "Node.js", "TypeScript", "CSS"];
  return (
    <section className={"wrap about " + (page ? "inner" : "block")}>
      <div className="split">
        <div className="intro">
          <Label>{page ? t("About JARA", "À propos de JARA") : company}</Label>
          <Heading>
            {t("Hello,", "Bonjour,")}
            <br />
            {t("we’re ", "nous sommes ")}
            <em>JARA Tech</em>.
          </Heading>
          <p>
            {t(
              "We’re a digital product studio. Our designers and developers work together from your first sketch through launch and support.",
              "Nous sommes un studio de produits numériques. Designers et développeurs collaborent du premier croquis au lancement et au suivi.",
            )}
          </p>
          {page ? (
            <Actions fr={fr} />
          ) : (
            <div className="actions">
              <Action href={url("contact/#contact-options")}>{book}</Action>
              <Action plain href={url("about/")}>
                {t("More about JARA", "À propos")}
              </Action>
            </div>
          )}
        </div>
        <Image
          className="studio"
          src="/studio.webp"
          alt={t("Concept rendering of a JARA Tech design studio", "Visualisation du studio JARA Tech")}
          width={900}
          height={1125}
          unoptimized
        />
      </div>
      <small>{t("Tools we use", "Nos outils")}</small>
      <div className="ticker tools">
        <div>
          {[...tools, ...tools, ...tools].map((x, i) => (
            <b key={i} aria-hidden={i >= tools.length}>
              {x}
            </b>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Care({ fr }: Props) {
  const { t, url } = copy(fr);
  return (
    <section className="wrap block care">
      <div className="quote grid-bg reveal">
        <Label>{t("Our approach", "Notre approche")}</Label>
        <p>
          {t(
            "Show the first working version early. Watching someone use it tells us which details matter.",
            "Présenter très tôt une première version fonctionnelle. Observer son utilisation révèle les détails qui comptent.",
          )}
        </p>
        <small>JARA Tech · {t("Design principles", "Principes de design")}</small>
        <Action plain href={url("work/")}>
          {t("View projects", "Nos projets")}
        </Action>
      </div>
      <h2 className="reveal">{t("What happens after launch?", "Et après le lancement ?")}</h2>
      <div className="support">
        <Link href={url("services/launch/")} className="dark">
          <Label>JARA Care</Label>
          <h3>{t("Keep your product running.", "Assurer la continuité.")}</h3>
          <p>
            {t(
              "Plan for hosting, updates and ongoing support with the team that built it.",
              "Prévoyez l’hébergement, les mises à jour et le support avec l’équipe de création.",
            )}
          </p>
          <ArrowRight />
        </Link>
        <Link href={url("services/marketing-strategy/")}>
          <Label>{t("Optional", "En option")}</Label>
          <h3>{t("Marketing strategy", "Stratégie marketing")}</h3>
          <p>
            {t(
              "Choose a first audience and decide how to measure results.",
              "Choisissez un premier public et définissez les indicateurs de succès.",
            )}
          </p>
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}

export function Questions({ fr }: Props) {
  const { t } = copy(fr);
  return (
    <section className="wrap block split faq" id="faq">
      <div className="intro">
        <Label>FAQ</Label>
        <h2>{t("Questions founders ask.", "Questions fréquentes.")}</h2>
        <p>
          {t(
            "Still curious? Ask our assistant or get in touch with the team.",
            "D’autres questions ? Écrivez à notre assistant ou à notre équipe.",
          )}
        </p>
      </div>
      <FAQ fr={fr} />
    </section>
  );
}

export function Footer({ fr }: Props) {
  const { t, url, pages, book, message, projects } = copy(fr);
  return (
    <>
      <div className="closing">
        <div className="wrap wordmark">
          <span>JARA</span>
          <Mark />
          <span>Tech</span>
        </div>
        <div className="wrap caption">
          <small>{t("Digital product studio", "Studio de produits numériques")}</small>
          <small>{t("From idea to launch", "De l’idée au lancement")}</small>
        </div>
        <section className="final grid-bg">
          <h2>
            {t("Have an idea?", "Une idée ?")}
            <br />
            {t("Let’s ", "")}
            <AnimatedWord fr={fr} ending />
          </h2>
          <p>
            {t(
              "Tell us what you’d like to build in a free discovery call.",
              "Discutons de votre projet lors d’un appel gratuit.",
            )}
          </p>
          <Actions fr={fr} />
        </section>
        <div className="ticker images">
          <div>
            {[...projects, ...projects].map(([name], i) => (
              <Image
                key={i}
                alt=""
                width={320}
                height={240}
                unoptimized
                src={"/work/" + name.toLowerCase() + ".webp"}
              />
            ))}
          </div>
        </div>
      </div>
      <footer className="grid-bg">
        <div className="wrap">
          <div className="links">
            <div>
              <Mark />
              <small>{company}</small>
              <small>© 2026</small>
            </div>
            <div>
              <small>Studio</small>
              {pages.slice(1).map(([route, label]) => (
                <Link key={route} href={url(route)}>
                  {label}
                </Link>
              ))}
              <Link href={url("insights/")}>{t("Insights", "Articles")}</Link>
            </div>
            <div>
              <small>Contact</small>
              {contact.email && <a href={"mailto:" + contact.email}>{contact.email}</a>}
              {contact.linkedIn && <a href={contact.linkedIn}>LinkedIn ↗</a>}
              {contact.whatsapp && <a href={"https://wa.me/" + contact.whatsapp}>WhatsApp ↗</a>}
              <Link href={url("contact/#contact-options")}>{book}</Link>
              <Link href={url("contact/#contact-form")}>{message}</Link>
            </div>
          </div>
          <div className="legal">
            <Link href={url("privacy/")}>{t("Privacy", "Confidentialité")}</Link>
            <Link href={url("terms/")}>{t("Terms", "Conditions")}</Link>
            <Top fr={fr} />
          </div>
          <div className="giant">JARA</div>
        </div>
      </footer>
    </>
  );
}
