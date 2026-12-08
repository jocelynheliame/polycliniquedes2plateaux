"use client";

import { useRef, useState, type FormEvent } from "react";
import { developer } from "@/content/site";

const fields = ["nom", "email", "telephone", "motif", "message"] as const;
type Field = (typeof fields)[number];

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");

  function validate(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const next: Partial<Record<Field, string>> = {};
    for (const name of fields) {
      const input = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (input.required && !input.value.trim()) next[name] = "Renseignez ce champ pour tester le formulaire.";
      else if (!input.validity.valid) next[name] = name === "email" ? "Saisissez une adresse e-mail valide." : "Vérifiez le format de ce champ.";
    }
    setErrors(next);
    const first = fields.find(name => next[name]);
    setStatus(first
      ? "Vérifiez les champs indiqués. Aucun message n’a été envoyé."
      : "Démonstration uniquement : aucun message n’a été envoyé. Pour joindre le créateur, utilisez ses coordonnées ci-dessus.");
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
  }

  const accessibility = (name: Field) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": `contact-${name}-error${name === "message" ? " contact-message-hint" : ""}`,
  });
  const error = (name: Field) => <p id={`contact-${name}-error`} className="mt-2 text-sm font-semibold text-brand-deep">{errors[name]}</p>;

  return (
    <form ref={formRef} onSubmit={validate} noValidate aria-label="Formulaire de démonstration" aria-describedby="contact-demo">
      <div id="contact-demo" className="rounded-[20px] border border-brand-deep/30 bg-mint p-5 text-brand-deep">
        <p className="font-bold">Formulaire de démonstration — envoi désactivé.</p>
        <p className="mt-1 text-[15px]">Pour parler de cette démo, <a href={developer.whatsapp} target="_blank" rel="noopener noreferrer" className="underline">écrivez au créateur sur WhatsApp</a>. N’envoyez aucune information médicale.</p>
      </div>
      <p className="my-6 text-sm text-muted">Les champs sont obligatoires, sauf le téléphone. Pour cet essai, utilisez des informations fictives.</p>
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="mb-2 block font-semibold">Nom</label>
          <input id="contact-nom" name="nom" autoComplete="name" required maxLength={100} className="contact-field" {...accessibility("nom")} />
          {error("nom")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block font-semibold">E-mail</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className="contact-field" {...accessibility("email")} />
          {error("email")}
        </div>
        <div>
          <label htmlFor="contact-telephone" className="mb-2 block font-semibold">Téléphone <span className="font-normal text-muted">(facultatif)</span></label>
          <input id="contact-telephone" name="telephone" type="tel" autoComplete="tel" maxLength={40} pattern="[+0-9 .\(\)\-]{6,40}" className="contact-field" {...accessibility("telephone")} />
          {error("telephone")}
        </div>
        <div>
          <label htmlFor="contact-motif" className="mb-2 block font-semibold">Motif</label>
          <select id="contact-motif" name="motif" autoComplete="off" required defaultValue="" className="contact-field" {...accessibility("motif")}>
            <option value="" disabled>Choisir un motif</option>
            <option>Informations pratiques</option>
            <option>Rendez-vous</option>
            <option>Assurances</option>
            <option>Autre demande</option>
          </select>
          {error("motif")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-2 block font-semibold">Message</label>
          <p id="contact-message-hint" className="mb-3 text-sm text-muted">N’indiquez aucune information médicale ou donnée de santé.</p>
          <textarea id="contact-message" name="message" autoComplete="off" required maxLength={2000} rows={5} className="contact-field resize-y" {...accessibility("message")} />
          {error("message")}
        </div>
      </div>
      {/* Sans bouton submit, aucun envoi HTML implicite n'est possible, même sans JavaScript. */}
      <button type="button" onClick={() => validate()} className="btn btn-dark mt-7 w-full sm:w-auto">Tester l’envoi</button>
      <p role="status" aria-live="polite" aria-atomic="true" className="mt-4 font-semibold text-brand-deep">{status}</p>
      <noscript><p className="mt-4 text-sm">La vérification des champs nécessite JavaScript. Aucun envoi n’est possible.</p></noscript>
    </form>
  );
}
