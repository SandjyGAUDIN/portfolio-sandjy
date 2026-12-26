'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Linkedin } from 'lucide-react';
import { SiGithub } from "react-icons/si";
import { FormEvent, useState } from "react";

const CONTACT_EMAIL = "sandjy.gaudin@sandjygaudin.fr";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          _subject: "Nouveau message depuis le portfolio",
        }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="Contact" className="bg-gray-900 text-white py-24 px-4 md:px-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Contactez-moi</h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Une opportunité, une question ou simplement envie d&apos;échanger sur un projet ? Je suis à votre écoute.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 shadow-xl">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Nom complet</label>
                <Input id="name" name="name" type="text" autoComplete="name" required className="bg-gray-700 border-gray-600 text-white" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email professionnel</label>
                <Input id="email" name="email" type="email" autoComplete="email" required className="bg-gray-700 border-gray-600 text-white" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Votre message</label>
                <Textarea id="message" name="message" rows={5} required className="bg-gray-700 border-gray-600 text-white" />
              </div>
              {/* Champ piège anti-spam, invisible pour les visiteurs */}
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />
              <Button type="submit" disabled={status === "sending"} className="w-full bg-blue-600 hover:bg-blue-500 text-white">
                {status === "sending" ? "Envoi en cours..." : "Envoyer"}
              </Button>
              <p role="status" className="text-center text-sm">
                {status === "success" && <span className="text-green-400">Merci, votre message a bien été envoyé.</span>}
                {status === "error" && <span className="text-red-400">L&apos;envoi a échoué. Écrivez-moi directement à {CONTACT_EMAIL}.</span>}
              </p>
            </form>
          </div>

          <div className="flex flex-col justify-center space-y-10">
            <div className="flex items-start space-x-5">
              <div className="bg-blue-600/20 p-4 rounded-xl">
                <Mail className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Email</h3>
                <a href="mailto:sandjy.gaudin@sandjygaudin.fr" className="text-gray-400 hover:text-blue-400 transition-colors">
                  sandjy.gaudin@sandjygaudin.fr
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-5">
              <div className="bg-blue-600/20 p-4 rounded-xl">
                <MapPin className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Localisation</h3>
                <address className="text-gray-400 not-italic">Reims, Grand Est, France</address>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800">
              <h3 className="text-xl font-bold mb-6">Retrouvez-moi sur</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://github.com/SandjyGAUDIN" 
                  target="_blank" 
                  className="bg-gray-800 p-4 rounded-xl hover:bg-blue-600 transition-all hover:-translate-y-1"
                  aria-label="Profil GitHub de Sandjy Gaudin"
                >
                  <SiGithub className="h-6 w-6" aria-hidden="true" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/sandjy-gaudin-665525290/" 
                  target="_blank" 
                  className="bg-gray-800 p-4 rounded-xl hover:bg-blue-600 transition-all hover:-translate-y-1"
                  aria-label="Profil LinkedIn de Sandjy Gaudin"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}