import { useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  FileText,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Smartphone,
  User,
} from 'lucide-react';
import { CONTACT, EXPERTISES, getProduct, type ExpertiseId } from '../data/catalog';
import { getShopProduct, getSolution } from '../data/shop';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const CHANNELS = [
  {
    icon: Phone,
    label: 'Standard',
    value: CONTACT.phoneStandard,
    href: CONTACT.phoneStandardHref,
    hint: 'Accueil & demandes générales',
  },
  {
    icon: Smartphone,
    label: 'Mobiles',
    value: `${CONTACT.mobile} · ${CONTACT.mobile2}`,
    href: CONTACT.mobileHref,
    hint: 'Le premier numéro est joignable sur WhatsApp',
  },
  {
    icon: Mail,
    label: 'E-mails',
    value: CONTACT.email,
    href: CONTACT.emailHref,
    hint: `Direction : ${CONTACT.emailDirection} · Support : ${CONTACT.emailSupport}`,
  },
  {
    icon: Globe,
    label: 'Site web',
    value: CONTACT.website,
    href: CONTACT.websiteHref,
    hint: 'Rubis Entreprises IRT',
  },
];

export default function ContactPage() {
  const [params] = useSearchParams();
  const productSlug = params.get('produit') ?? undefined;
  const familyProduct = getProduct(productSlug);
  const shopProduct = getShopProduct(productSlug);
  const solution = getSolution(params.get('solution'));
  const productName = shopProduct?.name ?? familyProduct?.name ?? solution?.name;
  const formRef = useRef<HTMLFormElement>(null);

  const [nom, setNom] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [expertise, setExpertise] = useState<string>(
    familyProduct?.expertise ??
      (shopProduct ? (shopProduct.category === 'Serveur' ? 'informatique' : 'telephonie') : '')
  );
  const [message, setMessage] = useState(
    shopProduct
      ? `Bonjour, je souhaite obtenir un devis pour : ${shopProduct.name} (${shopProduct.brand}, ${shopProduct.category}).`
      : familyProduct
        ? `Bonjour, je souhaite échanger au sujet de : ${familyProduct.name}.`
        : solution
          ? `Bonjour, je souhaite échanger au sujet de votre solution : ${solution.name}.`
          : ''
  );
  const [sent, setSent] = useState<'email' | 'whatsapp' | null>(null);

  const selectedExpertise = useMemo(
    () => EXPERTISES.find((item) => item.id === (expertise as ExpertiseId)),
    [expertise]
  );

  const buildBody = () =>
    [
      `Nom : ${nom}`,
      organisation ? `Organisation : ${organisation}` : null,
      `E-mail : ${email}`,
      telephone ? `Téléphone : ${telephone}` : null,
      selectedExpertise ? `Expertise concernée : ${selectedExpertise.title}` : null,
      '',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n');

  const buildSubject = () =>
    `Demande de devis — ${selectedExpertise ? selectedExpertise.title : 'Projet technologique'}${
      organisation ? ` (${organisation})` : ''
    }`;

  const handleEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const href = `${CONTACT.emailHref}?subject=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBody())}`;
    setSent('email');
    window.location.href = href;
  };

  const handleWhatsApp = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    const text = `Bonjour Rubis Entreprises IRT,\n\n${buildBody()}`;
    setSent('whatsapp');
    window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageHero
        index="04"
        kicker="Contact"
        title={
          <>
            Parlons de votre projet. <span className="text-ruby-gradient">Concrètement.</span>
          </>
        }
        text="Un besoin à qualifier, une demande de devis, une question technique ? Choisissez le canal qui vous convient : téléphone, e-mail ou WhatsApp."
      />

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Canaux */}
          <div>
            <SectionHeading
              index="01"
              kicker="Nos coordonnées"
              title={
                <>
                  Un interlocuteur <span className="text-outline">proche de vos équipes.</span>
                </>
              }
            />

            <div className="mt-9 space-y-3.5">
              {CHANNELS.map((channel, index) => {
                const Icon = channel.icon;
                return (
                  <Reveal key={channel.label} delay={index * 0.06}>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-ruby/45 hover:bg-white/[0.04]"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby transition-colors duration-500 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                          {channel.label}
                        </span>
                        <span className="mt-1 block break-words font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ivory">
                          {channel.value}
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-mist">{channel.hint}</span>
                      </span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ruby-bright"
                        aria-hidden="true"
                      />
                    </a>
                  </Reveal>
                );
              })}

              <Reveal delay={0.28}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Adresse</span>
                    <p className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ivory">
                      {CONTACT.address}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2 !text-[10px]">
                        Itinéraire
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2 !text-[10px]">
                        <FileText className="h-3.5 w-3.5 text-ruby" aria-hidden="true" />
                        Catalogue PDF
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="mt-6">
              <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-mist/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ruby" aria-hidden="true" />
                Aucun horaire d’ouverture n’est publié sur ce site : privilégiez le standard ou WhatsApp pour connaître
                nos disponibilités.
              </p>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon p-6 sm:p-9">
              <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-ruby/[0.16] blur-[110px]"
              />

              <div className="relative">
                <div className="eyebrow-dot">
                  <span>02</span>
                  <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                  <span>Demande de devis</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Décrivez votre besoin
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Renseignez les champs ci-dessous, puis choisissez votre canal d’envoi. Votre message est prérempli,
                  vous gardez la main jusqu’à l’envoi.
                </p>

                {productName && (
                  <p className="mt-5 rounded-xl border border-ruby/30 bg-ruby/10 px-4 py-3 text-[13px] leading-relaxed text-ivory">
                    Demande concernant : <strong className="font-semibold">{productName}</strong>
                  </p>
                )}

                <form ref={formRef} onSubmit={handleEmail} className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-nom" className="field-label">
                      Nom complet <span className="text-ruby">*</span>
                    </label>
                    <input
                      id="contact-nom"
                      name="nom"
                      type="text"
                      required
                      autoComplete="name"
                      value={nom}
                      onChange={(event) => setNom(event.target.value)}
                      placeholder="Prénom et nom"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-organisation" className="field-label">
                      Organisation
                    </label>
                    <input
                      id="contact-organisation"
                      name="organisation"
                      type="text"
                      autoComplete="organization"
                      value={organisation}
                      onChange={(event) => setOrganisation(event.target.value)}
                      placeholder="Entreprise, administration…"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      E-mail <span className="text-ruby">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="vous@organisation.ci"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-tel" className="field-label">
                      Téléphone
                    </label>
                    <input
                      id="contact-tel"
                      name="telephone"
                      type="tel"
                      autoComplete="tel"
                      value={telephone}
                      onChange={(event) => setTelephone(event.target.value)}
                      placeholder="+225 …"
                      className="field"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-expertise" className="field-label">
                      Expertise concernée
                    </label>
                    <select
                      id="contact-expertise"
                      name="expertise"
                      value={expertise}
                      onChange={(event) => setExpertise(event.target.value)}
                      className="field appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22%3E%3Cpath d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%23a6a3ae%22 stroke-width=%221.6%22/%3E%3C/svg%3E')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10"
                    >
                      <option value="" className="bg-carbon">
                        Je ne sais pas encore
                      </option>
                      {EXPERTISES.map((item) => (
                        <option key={item.id} value={item.id} className="bg-carbon">
                          {item.index} — {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="field-label">
                      Votre message <span className="text-ruby">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Contexte, sites concernés, nombre de postes, délais souhaités…"
                      className="field resize-y"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                    <button type="submit" className="btn-primary group flex-1">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Envoyer par e-mail
                    </button>
                    <button type="button" onClick={handleWhatsApp} className="btn-outline flex-1">
                      <MessageSquare className="h-4 w-4 text-[#3ddc84]" aria-hidden="true" />
                      Envoyer sur WhatsApp
                    </button>
                  </div>

                  <p className="flex items-start gap-2.5 text-[12px] leading-relaxed text-mist/75 sm:col-span-2" role="status">
                    <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ruby" aria-hidden="true" />
                    {sent === 'email'
                      ? 'Votre messagerie s’ouvre avec le message prérempli. Si rien ne se passe, écrivez directement à ' + CONTACT.email + '.'
                      : sent === 'whatsapp'
                        ? 'WhatsApp s’ouvre avec votre message prérempli. Vous pouvez encore le relire avant de l’envoyer.'
                        : 'Ce formulaire ne stocke aucune donnée : il prépare simplement un e-mail ou un message WhatsApp.'}
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Carte */}
      <section className="border-t border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="03"
              kicker="Nous trouver"
              title={
                <>
                  Cocody Bonoumin Extension, <span className="text-ruby-gradient">Rond Point ADO.</span>
                </>
              }
              text={CONTACT.address}
            />
            <Reveal delay={0.1}>
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="btn-light group w-fit">
                Ouvrir dans Google Maps
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-night">
              <iframe
                title="Localisation de Rubis Entreprises IRT sur Google Maps"
                src={CONTACT.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[380px] w-full grayscale-[35%] contrast-[1.05] sm:h-[460px]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
