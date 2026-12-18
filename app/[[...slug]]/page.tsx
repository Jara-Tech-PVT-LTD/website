import { notFound } from "next/navigation";
import Image from "next/image";
import { company, copy } from "../content";
import { Actions, Action, Label } from "../ui";
import { Chat, Motion, Nav, Projects } from "../interactions";
import { Hero, Services, About, Care, Process, Questions, Footer } from "../sections";
import { Contact } from "../contact";

type Props = PageProps<"/[[...slug]]">;
export function generateStaticParams() {
  const { services, projects } = copy(false);
  const routes = [
    [],
    ["work"],
    ["about"],
    ["services"],
    ["contact"],
    ["insights"],
    ["privacy"],
    ["terms"],
    ...services.map(([slug]) => ["services", slug]),
    ...projects.map(([name]) => ["work", name.toLowerCase()]),
  ];
  return routes.flatMap((slug) => [{ slug }, { slug: ["fr", ...slug] }]);
}

async function route(params: Props["params"]) {
  const { slug = [] } = await params;
  const fr = slug[0] === "fr";
  const parts = fr ? slug.slice(1) : slug;
  const [page = "", item] = parts;
  const { t, pages, services, projects } = copy(fr);
  const names: Record<string, string> = {
    privacy: t("Privacy", "Confidentialité"),
    terms: t("Terms", "Conditions"),
    insights: t("Insights", "Articles"),
  };
  const service = services.find(([key]) => key === item);
  const project = projects.find(([name]) => name.toLowerCase() === item);
  const title = item
    ? page === "services"
      ? service?.[1]
      : page === "work"
        ? project?.[0]
        : null
    : (pages.find(([key]) => key === (page ? page + "/" : ""))?.[1] ?? names[page]);
  if (typeof title !== "string" || parts.length > 2) notFound();
  return { fr, page, service, project, title, path: parts.length ? parts.join("/") + "/" : "" };
}

export async function generateMetadata({ params }: Props) {
  const { fr, page, title } = await route(params);
  const { t } = copy(fr);
  return {
    title: (page ? title : t("From Idea to Launch", "De l’idée au lancement")) + " | " + company,
    description: t(
      "Explore digital product design, websites, apps and software development with JARA Tech.",
      "Découvrez la conception de produits numériques, sites et applications avec JARA Tech.",
    ),
  };
}

export default async function Page({ params }: Props) {
  const { fr, page, path, service, project, title } = await route(params);
  const { t, url, types } = copy(fr);
  const work = page === "work";
  const intro = (label: string, heading: string, body: string, actions = true) => (
    <div className="wrap inner">
      <div className="intro">
        <Label>{label}</Label>
        <h1>{heading}</h1>
        <p>{body}</p>
        {actions && <Actions fr={fr} />}
      </div>
    </div>
  );
  const portfolio = (all: boolean) => (
    <section id="work" className="wrap block">
      {!all && (
        <div className="intro reveal">
          <Label>{t("Selected work", "Sélection")}</Label>
          <h2>{t("A closer look at our concepts.", "Découvrez nos concepts.")}</h2>
          <p>
            {t(
              "Explore the design decisions behind each product concept.",
              "Découvrez les choix de conception de chaque produit.",
            )}
          </p>
          <Action plain href={url("work/")}>
            {t("View all projects", "Voir tous les projets")}
          </Action>
        </div>
      )}
      <Projects all={all} fr={fr} />
    </section>
  );
  let content;
  if (!page)
    content = (
      <>
        <Hero fr={fr} />
        {portfolio(false)}
        <Services fr={fr} home />
        <Process fr={fr} />
        <About fr={fr} />
        <Care fr={fr} />
      </>
    );
  else if (project)
    content = (
      <section className="wrap inner split">
        <div className="intro">
          <Label>Concept · {types[project[1]]}</Label>
          <h1>{title}</h1>
          <h3>{project[2]}</h3>
          <p>{project[3]}</p>
          <Action plain href={url("work/")}>
            {t("All concepts", "Tous les concepts")}
          </Action>
        </div>
        <Image
          className="detail"
          src={"/work/" + title.toLowerCase() + ".webp"}
          alt={project[2]}
          unoptimized
          width={508}
          height={508}
        />
      </section>
    );
  else if (work)
    content = (
      <>
        {intro(
          title,
          t("Our product concepts.", "Nos concepts de produits."),
          t(
            "Explore six design studies for the web and mobile. These are studio concepts, independent of client commissions.",
            "Six études de conception pour le web et le mobile, réalisées indépendamment de toute commande client.",
          ),
        )}
        {portfolio(true)}
      </>
    );
  else if (service)
    content = (
      <>
        {intro("Services · " + service[2], title, service[3])}
        <section className="wrap block intro">
          <Label>{t("What to expect", "La prestation")}</Label>
          <h2>{service[2]}</h2>
          <p>{service[5]}</p>
          <div className="tags">
            {service[4].split("|").map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <Action plain href={url("services/")}>
            {t("All services", "Tous les services")}
          </Action>
        </section>
      </>
    );
  else if (page === "services")
    content = (
      <>
        {intro(
          title,
          t(
            "One studio. One process. From idea to launch.",
            "Un studio. Une méthode. De l’idée au lancement.",
          ),
          t(
            "Work directly with the people who plan, design, build and maintain your product.",
            "Travaillez avec l’équipe qui planifie, conçoit, développe et maintient votre produit.",
          ),
        )}
        <Services fr={fr} />
        <Process fr={fr} />
      </>
    );
  else if (page === "about")
    content = (
      <>
        <About fr={fr} page />
        <Process fr={fr} />
        <Care fr={fr} />
      </>
    );
  else if (page === "contact")
    content = (
      <>
        {intro(
          title,
          t("Have an idea? Let’s build it.", "Une idée ? Réalisons-la."),
          t(
            "Request a free call or tell us about your project. We’ll get back to you by email.",
            "Demandez un appel gratuit ou présentez votre projet. Nous vous répondrons par e-mail.",
          ),
          false,
        )}
        <section className="wrap">
          <Contact fr={fr} />
        </section>
      </>
    );
  else if (page === "insights")
    content = (
      <>
        {intro(
          title,
          t("How to brief a product team.", "Préparer un brief produit."),
          t(
            "Start with one person and one task. For a booking app, describe what a returning visitor needs to do when a date changes. That short story helps the team spot missing steps.",
            "Commencez par une personne et une tâche. Pour une application de réservation, expliquez comment modifier une date. Ce récit aide à repérer les étapes manquantes.",
          ),
          false,
        )}
        <div className="wrap intro">
          <h2>{t("What belongs in version one?", "Que faut-il dans la première version ?")}</h2>
          <p>
            {t(
              "List the steps that make that task possible. Mark the ones that require an external system, a decision or data you don’t have yet. Bring those questions to the first call.",
              "Listez les étapes nécessaires et repérez les intégrations, les décisions et les données manquantes. Apportez ces questions au premier appel.",
            )}
          </p>
        </div>
      </>
    );
  else
    content = intro(
      company,
      title,
      page === "privacy"
        ? t(
            "The contact form saves your name, email, project details and any call preferences on our server so we can respond. To request access or deletion, contact us through the form. The FAQ assistant processes questions in your browser. External services have their own privacy policies.",
            "Le formulaire enregistre vos coordonnées, votre projet et vos disponibilités sur notre serveur pour vous répondre. Demandez l’accès ou la suppression via le formulaire. La FAQ fonctionne dans votre navigateur. Les services externes appliquent leurs propres politiques.",
          )
        : t(
            "The projects shown here are design concepts. A call request does not reserve a time. We confirm appointments by email and agree on scope, fees and delivery dates separately before work begins.",
            "Les projets présentés sont des concepts. Les appels sont confirmés par e-mail. Le périmètre, le tarif et les délais sont convenus séparément avant le début des travaux.",
          ),
      false,
    );
  return (
    <div key={path}>
      <a className="skip" href="#main">
        {t("Skip to content", "Aller au contenu")}
      </a>
      <Nav fr={fr} path={path} />
      <main id="main">
        {content}
        {!work && page !== "terms" && page !== "privacy" && <Questions fr={fr} />}
      </main>
      <Footer fr={fr} />
      <Chat fr={fr} />
      <Motion />
    </div>
  );
}
