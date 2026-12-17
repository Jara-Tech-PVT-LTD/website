"use client";

import { useState } from "react";
import { CalendarDays, MessageCircle, PencilLine, Check, ArrowRight } from "lucide-react";
import { company, contact, copy } from "./content";

export function Contact({ fr }: { fr: boolean }) {
  const { url, t, book, message, types } = copy(fr);
  const [state, setState] = useState("");
  const [length, setLength] = useState(0);
  const [call, setCall] = useState(false);
  const wa = contact.whatsapp ? "https://wa.me/" + contact.whatsapp : "";
  return (
    <>
      <div id="contact-options" className="options">
        <article className="dark">
          <small>{t("Recommended", "Recommandé")}</small>
          <i>
            <CalendarDays />
          </i>
          <h3>{book}</h3>
          <p>
            {contact.booking
              ? t(
                  "Pick a time to discuss your idea with our team.",
                  "Choisissez un créneau pour discuter avec notre équipe.",
                )
              : t(
                  "Tell us your time zone and availability. We’ll confirm a time by email.",
                  "Indiquez votre fuseau horaire et vos disponibilités. Nous confirmerons par e-mail.",
                )}
          </p>
          <a href={contact.booking || "#contact-form"} onClick={() => setCall(!contact.booking)}>
            {contact.booking ? t("Pick a time", "Choisir") : t("Request a call", "Demander un appel")}{" "}
            <ArrowRight />
          </a>
        </article>
        <article>
          <i>
            <MessageCircle />
          </i>
          <h3>{wa ? "WhatsApp" : t("Project questions", "Vos questions")}</h3>
          <p>
            {wa
              ? t("Start a conversation with us on WhatsApp.", "Discutez avec nous sur WhatsApp.")
              : t(
                  "Check the answers to common questions about costs, timelines and support.",
                  "Consultez les réponses sur nos tarifs, délais et services.",
                )}
          </p>
          <a href={wa || "#faq"}>
            {wa ? t("Open WhatsApp", "Ouvrir WhatsApp") : t("View FAQ", "Voir la FAQ")} <ArrowRight />
          </a>
        </article>
        <article>
          <i>
            <PencilLine />
          </i>
          <h3>{message}</h3>
          <p>
            {t(
              "Share a few details about the project you have in mind.",
              "Décrivez votre projet en quelques lignes.",
            )}
          </p>
          <a href="#contact-form" onClick={() => setCall(false)}>
            {t("Write to us", "Nous écrire")} <ArrowRight />
          </a>
        </article>
      </div>
      <div className="form-grid">
        <section id="contact-form">
          {state === "ok" ? (
            <div role="status">
              <Check size={34} />
              <h3>{t("Project received.", "Projet reçu.")}</h3>
              <p>
                {t(
                  "Thank you. Your details have been saved for the JARA Tech team.",
                  "Merci. Vos informations ont été enregistrées pour l’équipe JARA Tech.",
                )}
              </p>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const data = Object.fromEntries(new FormData(e.currentTarget));
                setState("busy");
                try {
                  const res = await fetch("/api/contact/", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                  });
                  setState(res.ok ? "ok" : res.status === 429 ? "wait" : "error");
                  if (res.ok) document.getElementById("contact-form")?.scrollIntoView();
                } catch {
                  setState("error");
                }
              }}
            >
              <h3>
                {call
                  ? t("Request a free call", "Demander un appel gratuit")
                  : t("Tell us about your project", "Parlez-nous de votre projet")}
              </h3>
              <p>{t("Fields marked * are required.", "Les champs marqués * sont obligatoires.")}</p>
              <div className="fields">
                <label>
                  {t("Name", "Nom")} *
                  <input name="name" required autoComplete="name" maxLength={120} pattern=".*\S.*" />
                </label>
                <label>
                  Email *
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    pattern=".+@.+\..+"
                  />
                </label>
              </div>
              <label>
                {t("Company / project name", "Entreprise ou projet")} *
                <input name="company" required maxLength={200} pattern=".*\S.*" />
              </label>
              <label>
                {t("Project type", "Type de projet")} *
                <select name="type" required defaultValue="">
                  <option value="" disabled>
                    {t("Choose…", "Choisir…")}
                  </option>
                  {[...types, t("Other", "Autre")].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Message *
                <textarea
                  name="message"
                  placeholder={t(
                    "What are you building and when would you like to launch?",
                    "Que voulez-vous créer et pour quand ?",
                  )}
                  minLength={30}
                  maxLength={4000}
                  required
                  onChange={(e) => setLength(e.target.value.trim().length)}
                />
                <span>{length} / 30 min</span>
              </label>
              <label className="check">
                <input type="checkbox" checked={call} onChange={(e) => setCall(e.target.checked)} />
                {t("I’d like a free call", "Je souhaite un appel gratuit")}
              </label>
              {call && (
                <label>
                  {t("Availability and time zone", "Disponibilités et fuseau horaire")} *
                  <input name="callTime" required maxLength={200} pattern=".*\S.*" />
                </label>
              )}
              <input name="honeypot" hidden tabIndex={-1} autoComplete="off" />
              <label className="check">
                <input name="consent" type="checkbox" required />
                <span>
                  {t(
                    "I agree that JARA Tech may use these details to reply to me. See our ",
                    "J’accepte que JARA Tech utilise ces informations pour me répondre. Voir la ",
                  )}
                  <a href={url("privacy/")}>{t("privacy policy", "politique de confidentialité")}</a>. *
                </span>
              </label>
              {state === "error" && (
                <p role="alert">
                  {t(
                    "Couldn’t save your request. Check the fields and try again.",
                    "Envoi impossible. Vérifiez les champs et réessayez.",
                  )}
                </p>
              )}
              {state === "wait" && (
                <p role="alert">
                  {t(
                    "Please wait 30 seconds and try again.",
                    "Veuillez patienter 30 secondes et réessayer.",
                  )}
                </p>
              )}
              <button className="cta" disabled={state === "busy"}>
                <span>{state === "busy" ? "…" : t("Send my project", "Envoyer mon projet")}</span>
                <i>
                  <ArrowRight />
                </i>
              </button>
            </form>
          )}
        </section>
        <article className="dark">
          <h3>{t("Contact details", "Coordonnées")}</h3>
          <p>{company}</p>
          {contact.email && <a href={"mailto:" + contact.email}>{contact.email}</a>}
          {wa && <a href={wa}>+{contact.whatsapp}</a>}
          {contact.linkedIn && <a href={contact.linkedIn}>LinkedIn ↗</a>}
          <p>
            {t("We’ll reply to the email address you provide.", "Nous répondrons à l’adresse indiquée.")}
          </p>
        </article>
      </div>
    </>
  );
}
