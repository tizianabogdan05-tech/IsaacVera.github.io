import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Instagram, Mail, Menu, Play, Send, X, Youtube } from 'lucide-react';
import portraitPath from '../../../.conversation/attached_assets/687829744_18594253123020973_4079359211093440211_n_1787351405309.jpg';
import redilLogoPath from '../../../.conversation/attached_assets/504127907_17969612918906792_1528725769521771045_n_1787351431183.jpg';

type RevealProps = { children: ReactNode; className?: string };

const tracks = [
  { title: 'En Tu Presencia', artist: 'Redil Worship', id: '0HqFNsWLCR5B1hFBoMEOCQ' },
  { title: 'Vuelvo a Casa', artist: 'Isaac Vera', id: '7ItEJmOPIZcCIH5OvOMHDM' },
  { title: 'Cerca', artist: 'Redil Worship', id: '1YQpjsmYT80fpWxYRD6MNh' },
  { title: 'Donde Tú Estás', artist: 'Isaac Vera', id: '67AXMQ4MwESKCS3wmrUqZj' },
  { title: 'Todo Lo Que Soy', artist: 'Redil Worship', id: '1cpMmTkSLEdZK1Hf1qjhIs' },
  { title: 'Tu Voz', artist: 'Isaac Vera', id: '5vPtLTB2m4NUtWVVJ0mjid' },
  { title: 'Sin Miedo', artist: 'Redil Worship', id: '5iZih3vI8FKC5dfYKXZS0u' },
  { title: 'Respirar', artist: 'Isaac Vera', id: '4IpPZDPeRuybd9X0yCGZVW' },
  { title: 'Aquí', artist: 'Redil Worship', id: '23iVFNv3HV5sygS1VOid2o' },
  { title: 'Amén', artist: 'Isaac Vera', id: '2iRftgp8DhbOw199T5e4Oa' },
];

function Reveal({ children, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="eyebrow flex items-center gap-3 text-[hsl(var(--primary))]">
      <span className="text-[hsl(var(--muted-foreground))]">{number}</span>
      <span className="h-px w-8 bg-[hsl(var(--primary)/.55)]" />
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    document.title = 'Isaac Vera — Producción musical con propósito';
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute('content', 'Isaac Vera es productor musical, baterista y fundador de Redil Studio. Producción, mezcla y mastering para canciones que necesitan decir algo.');
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) {
      setFormError('Completa tu nombre, correo y cuéntame un poco sobre tu proyecto.');
      return;
    }
    setFormSent(true);
    form.reset();
  };

  return (
    <main className="site-shell noise min-h-[100dvh] text-[hsl(var(--foreground))]">
      <header className="fixed left-0 right-0 top-0 z-30 border-b hairline bg-[hsl(var(--background)/.84)] backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 lg:px-10">
          <a href="#inicio" data-testid="link-home" className="group flex items-center gap-3">
            <img src={redilLogoPath} alt="Redil" className="h-8 w-8 rounded-full object-cover mix-blend-screen opacity-90" />
            <span className="font-mono-custom text-[11px] uppercase tracking-[.24em] text-[hsl(var(--foreground))]">Isaac Vera</span>
          </a>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Navegación principal">
            <a href="#escucha" data-testid="link-nav-escucha" className="eyebrow text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--primary))]">Escucha</a>
            <a href="#proceso" data-testid="link-nav-proceso" className="eyebrow text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--primary))]">Proceso</a>
            <a href="#sobre-isaac" data-testid="link-nav-sobre" className="eyebrow text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--primary))]">Sobre Isaac</a>
          </nav>
          <button onClick={scrollToContact} data-testid="button-header-contact" className="button-shine hidden border border-[hsl(var(--primary)/.6)] px-5 py-3 font-mono-custom text-[10px] uppercase tracking-[.18em] text-[hsl(var(--primary))] transition-colors hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] md:block">Hablemos</button>
          <button onClick={() => setMenuOpen(!menuOpen)} data-testid="button-mobile-menu" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} className="md:hidden text-[hsl(var(--primary))]">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t hairline bg-[hsl(var(--background))] px-6 py-5 md:hidden" aria-label="Menú móvil">
            <a href="#escucha" data-testid="link-mobile-escucha" onClick={() => setMenuOpen(false)} className="block border-b hairline py-4 font-mono-custom text-[11px] uppercase tracking-[.18em]">01 / Escucha</a>
            <a href="#proceso" data-testid="link-mobile-proceso" onClick={() => setMenuOpen(false)} className="block border-b hairline py-4 font-mono-custom text-[11px] uppercase tracking-[.18em]">02 / Proceso</a>
            <a href="#sobre-isaac" data-testid="link-mobile-sobre" onClick={() => setMenuOpen(false)} className="block border-b hairline py-4 font-mono-custom text-[11px] uppercase tracking-[.18em]">03 / Sobre Isaac</a>
            <button onClick={scrollToContact} data-testid="button-mobile-contact" className="pt-4 font-mono-custom text-[11px] uppercase tracking-[.18em] text-[hsl(var(--primary))]">04 / Hablemos</button>
          </nav>
        )}
      </header>

      <section id="inicio" className="relative flex min-h-[760px] items-end px-6 pb-16 pt-32 lg:min-h-[900px] lg:px-10 lg:pb-24">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_70%_28%,hsl(12_26%_27%/.42),transparent_43%),linear-gradient(115deg,hsl(var(--background))_17%,transparent_70%)]" />
        <div className="absolute right-[9%] top-[24%] -z-0 hidden h-48 w-48 rounded-full border border-[hsl(var(--primary)/.13)] md:block" />
        <div className="absolute right-[calc(9%+24px)] top-[calc(24%+24px)] -z-0 hidden h-36 w-36 rounded-full border border-[hsl(var(--primary)/.16)] md:block" />
        <div className="mx-auto grid w-full max-w-[1280px] items-end gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative z-10">
            <Reveal><SectionLabel number="00">Redil Studio / Santiago, Chile</SectionLabel></Reveal>
            <Reveal className="delay-1">
              <h1 className="mt-7 max-w-4xl font-display text-[clamp(4.5rem,11vw,9.8rem)] font-semibold leading-[.82] tracking-[-.065em] text-[hsl(var(--foreground))]">
                Que tu<br /><em className="text-[hsl(var(--primary))]">canción</em><br />respire.
              </h1>
            </Reveal>
            <Reveal className="delay-2">
              <div className="mt-9 flex max-w-lg items-start gap-5">
                <span className="mt-2 h-px w-10 shrink-0 bg-[hsl(var(--accent))]" />
                <p className="text-balance text-base leading-7 text-[hsl(var(--muted-foreground))]">Producción musical, mezcla y mastering para artistas que no quieren sonar como nadie más.</p>
              </div>
            </Reveal>
            <Reveal className="delay-3">
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button onClick={scrollToContact} data-testid="button-hero-contact" className="button-shine group flex items-center gap-4 bg-[hsl(var(--primary))] px-6 py-4 font-mono-custom text-[10px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1">
                  Cuéntame tu canción <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
                <a href="#vsl" data-testid="link-hero-vsl" className="flex items-center gap-3 font-mono-custom text-[10px] uppercase tracking-[.18em] text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--primary))]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[hsl(var(--foreground)/.28)]"><Play size={12} fill="currentColor" /></span> Ver el estudio
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="delay-2 relative hidden lg:block">
            <div className="absolute -left-12 bottom-28 z-10 max-w-[170px] border-l border-[hsl(var(--primary))] pl-4">
              <p className="font-mono-custom text-[9px] uppercase leading-5 tracking-[.14em] text-[hsl(var(--muted-foreground))]">Una canción no se arregla.<br /><span className="text-[hsl(var(--foreground))]">Se revela.</span></p>
            </div>
            <div className="portrait-frame relative ml-auto w-[72%] max-w-[450px]">
              <img src={portraitPath} alt="Isaac Vera, productor musical y baterista" data-testid="img-hero-portrait" className="aspect-[4/5] w-full object-cover object-center grayscale-[.15] contrast-[.92]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background)/.8)] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />
                <span className="font-mono-custom text-[9px] uppercase tracking-[.18em]">Grabando desde 2015</span>
              </div>
            </div>
          </Reveal>
        </div>
        <a href="#vsl" data-testid="link-scroll-down" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono-custom text-[9px] uppercase tracking-[.18em] text-[hsl(var(--muted-foreground))] md:flex">Baja el volumen <ArrowDown size={13} /></a>
      </section>

      <section id="vsl" className="border-y hairline bg-[hsl(34_17%_10%)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <Reveal><SectionLabel number="01">Antes de mezclar, escucho</SectionLabel></Reveal>
          <div className="mt-9 grid items-end gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal className="delay-1">
              <h2 className="font-display text-5xl leading-[.98] tracking-[-.045em] md:text-7xl">La parte que<br /><em className="text-[hsl(var(--accent))]">nadie escucha.</em></h2>
              <p className="mt-7 max-w-md text-sm leading-7 text-[hsl(var(--muted-foreground))]">Hay una decisión invisible detrás de cada disco que permanece. Aquí te cuento cómo la encontramos.</p>
            </Reveal>
            <Reveal className="delay-2">
              <div className="vsl-grid group relative flex aspect-video min-h-[260px] items-center justify-center overflow-hidden border hairline bg-[hsl(35_20%_8%)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(9_40%_58%/.22),transparent_38%)] transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute left-6 top-6 flex items-center gap-2 font-mono-custom text-[9px] uppercase tracking-[.18em] text-[hsl(var(--muted-foreground))]"><span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]" /> VSL / 04:12</div>
                <div className="relative flex flex-col items-center">
                  <button onClick={() => setIsPlaying(!isPlaying)} data-testid="button-vsl-play" aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'} className={`pulse-ring flex h-20 w-20 items-center justify-center rounded-full border border-[hsl(var(--primary)/.75)] text-[hsl(var(--primary))] transition-colors hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] ${isPlaying ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : ''}`}>
                    {isPlaying ? <span className="flex gap-1"><i className="h-5 w-1 bg-current" /><i className="h-5 w-1 bg-current" /></span> : <Play size={21} fill="currentColor" />}
                  </button>
                  <span className="mt-5 font-mono-custom text-[9px] uppercase tracking-[.2em] text-[hsl(var(--foreground)/.7)]">{isPlaying ? 'Reproduciendo' : 'Dale play'}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-end gap-1 opacity-60">
                  {[16, 27, 39, 22, 52, 31, 66, 42, 24, 51, 34, 19, 47, 28, 55, 32, 20, 44, 29, 62, 35, 24, 49, 38, 22, 53, 30, 40, 26, 57].map((height, index) => <span key={index} className="bar h-12 flex-1 bg-[hsl(var(--primary))]" style={{ height: `${height}px` }} />)}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="escucha" className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <Reveal><SectionLabel number="02">Escucha el trabajo</SectionLabel></Reveal>
          <Reveal className="delay-1">
            <div className="mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-display text-5xl leading-[.98] tracking-[-.05em] md:text-7xl">La emoción también<br /><em className="text-[hsl(var(--primary))]">tiene sonido.</em></h2>
              <p className="max-w-xs text-sm leading-6 text-[hsl(var(--muted-foreground))]">Una selección de producciones, canciones y espacios sonoros creados en Redil.</p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track, index) => (
              <Reveal key={track.id} className={`delay-${(index % 4) + 1}`}>
                <div className="group relative border hairline bg-[hsl(var(--card)/.7)] p-3 transition-colors hover:border-[hsl(var(--primary)/.45)]">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="flex items-center gap-3"><span className="font-mono-custom text-[10px] text-[hsl(var(--primary))]">{String(index + 1).padStart(2, '0')}</span><div><p data-testid={`text-track-title-${index}`} className="text-xs font-semibold">{track.title}</p><p className="font-mono-custom text-[9px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">{track.artist}</p></div></div>
                    <span className="h-2 w-2 rounded-full bg-[#a6cf54] opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <iframe title={`Spotify — ${track.title}`} data-testid={`iframe-spotify-${index}`} className="spotify-embed h-[152px] w-full border-0" src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=0`} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="delay-2">
            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t hairline pt-6">
              <p className="font-mono-custom text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">También en Spotify / YouTube / Instagram</p>
              <div className="flex items-center gap-4 text-[hsl(var(--muted-foreground))]"><a href="https://open.spotify.com/" target="_blank" rel="noreferrer" data-testid="link-spotify" aria-label="Spotify" className="transition-colors hover:text-[hsl(var(--primary))]"><span className="font-mono-custom text-[10px]">SPOTIFY</span></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" data-testid="link-youtube" aria-label="YouTube" className="transition-colors hover:text-[hsl(var(--primary))]"><Youtube size={17} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" data-testid="link-instagram" aria-label="Instagram" className="transition-colors hover:text-[hsl(var(--primary))]"><Instagram size={17} /></a></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="proceso" className="border-y hairline bg-[hsl(34_17%_10%)] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1280px]">
          <Reveal><SectionLabel number="03">El proceso</SectionLabel></Reveal>
          <div className="mt-12 grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
            <Reveal className="delay-1">
              <h2 className="font-display text-5xl leading-[.98] tracking-[-.05em] md:text-6xl">Menos<br /><em className="text-[hsl(var(--accent))]">ruido.</em><br />Más verdad.</h2>
            </Reveal>
            <div>
              {[
                ['01', 'Preproducción', 'Encontramos la intención de tu canción antes de tocar un solo fader. Arreglo, referencias y dirección.'],
                ['02', 'Producción', 'Construimos un universo que te pertenece. Sonidos con carácter, decisiones con propósito.'],
                ['03', 'Mezcla & Mastering', 'El último 10% que cambia todo: profundidad, traducción y ese momento en que el track se abre.'],
              ].map(([number, title, text], index) => (
                <Reveal key={number} className={`delay-${index + 1}`}>
                  <div className="group grid grid-cols-[52px_1fr] gap-5 border-t hairline py-7 md:grid-cols-[80px_180px_1fr] md:gap-7">
                    <span className="font-mono-custom text-[11px] text-[hsl(var(--primary))]">{number}</span>
                    <h3 className="font-display text-2xl italic">{title}</h3>
                    <p className="col-span-2 max-w-md text-sm leading-6 text-[hsl(var(--muted-foreground))] md:col-span-1">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="delay-3">
            <div className="mt-12 flex items-center gap-5 border-t hairline pt-8">
              <div className="flex -space-x-2">
                {['I', 'R', 'M'].map((letter) => <span key={letter} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[hsl(34_17%_10%)] bg-[hsl(var(--accent))] font-display text-sm text-[hsl(var(--foreground))]">{letter}</span>)}
              </div>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Un equipo pequeño. Una escucha muy grande.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="sobre-isaac" className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <div className="portrait-frame relative mx-auto max-w-[390px] lg:mx-0">
              <img src={portraitPath} alt="Retrato de Isaac Vera" data-testid="img-about-portrait" className="aspect-[4/5] w-full object-cover grayscale-[.2]" />
              <div className="absolute bottom-5 left-5 font-mono-custom text-[9px] uppercase tracking-[.2em] text-[hsl(var(--foreground)/.72)]">IV / 1989—∞</div>
            </div>
          </Reveal>
          <Reveal className="delay-2">
            <SectionLabel number="04">Sobre Isaac</SectionLabel>
            <h2 className="mt-8 max-w-2xl font-display text-5xl leading-[.98] tracking-[-.05em] md:text-7xl">La música<br />como <em className="text-[hsl(var(--primary))]">lugar.</em></h2>
            <div className="mt-8 grid max-w-2xl gap-5 text-sm leading-7 text-[hsl(var(--muted-foreground))] md:grid-cols-2 md:gap-10">
              <p>Isaac Vera es cantautor, baterista y productor musical chileno. Reconocido a nivel nacional tras obtener el prestigioso Botón de Oro en Got Talent Chile, trabaja desde Santiago buscando siempre el pulso humano detrás de la toma perfecta.</p>
              <p>Ha consolidado su carrera liderando Redil Worship y operando desde Redil Studio. Su enfoque no es solo hacer música: es crear experiencias sonoras con propósito. Porque un buen sonido no impresiona: <span className="text-[hsl(var(--foreground))]">te hace quedarte.</span></p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {['Productor musical', 'Baterista', 'Redil Studio', 'Redil Worship'].map((tag) => <span key={tag} className="border border-[hsl(var(--foreground)/.2)] px-3 py-2 font-mono-custom text-[9px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">{tag}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contacto" className="relative border-t hairline bg-[hsl(9_26%_19%)] px-6 py-24 lg:px-10 lg:py-32">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/.22),transparent_65%)]" />
        <div className="relative mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <SectionLabel number="05">Abramos la conversación</SectionLabel>
            <h2 className="mt-8 max-w-xl font-display text-5xl leading-[.96] tracking-[-.05em] md:text-7xl">Tu canción<br />merece un<br /><em className="text-[hsl(var(--primary))]">lugar.</em></h2>
            <p className="mt-8 max-w-sm text-sm leading-7 text-[hsl(var(--foreground)/.64)]">Cuéntame dónde está tu proyecto. Te respondo personalmente dentro de 48 horas.</p>
            <div className="mt-10 flex items-center gap-3 text-[hsl(var(--foreground)/.7)]"><Mail size={15} /><span className="font-mono-custom text-[10px] tracking-[.1em]">hola@redilstudio.cl</span></div>
          </Reveal>
          <Reveal className="delay-2">
            {formSent ? (
              <div data-testid="status-form-success" className="flex min-h-[420px] flex-col justify-center border border-[hsl(var(--primary)/.55)] bg-[hsl(var(--background)/.3)] p-8 md:p-12">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"><Check size={20} /></span>
                <h3 className="mt-7 font-display text-4xl">Mensaje recibido.</h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-[hsl(var(--foreground)/.65)]">Gracias por confiarme un pedacito de tu proyecto. Te voy a escribir pronto.</p>
                <button onClick={() => setFormSent(false)} data-testid="button-send-another" className="mt-8 flex w-fit items-center gap-3 font-mono-custom text-[10px] uppercase tracking-[.16em] text-[hsl(var(--primary))] hover:underline">Enviar otro mensaje <ArrowRight size={14} /></button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-[hsl(var(--foreground)/.16)] bg-[hsl(var(--background)/.25)] p-6 md:p-10">
                <div className="grid gap-7 md:grid-cols-2">
                  <label className="block"><span className="eyebrow mb-3 block text-[hsl(var(--muted-foreground))]">Tu nombre</span><input name="name" data-testid="input-name" type="text" placeholder="¿Cómo te llamas?" className="w-full border-b border-[hsl(var(--foreground)/.25)] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[hsl(var(--foreground)/.35)] focus:border-[hsl(var(--primary))]" /></label>
                  <label className="block"><span className="eyebrow mb-3 block text-[hsl(var(--muted-foreground))]">Correo</span><input name="email" data-testid="input-email" type="email" placeholder="tu@correo.com" className="w-full border-b border-[hsl(var(--foreground)/.25)] bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[hsl(var(--foreground)/.35)] focus:border-[hsl(var(--primary))]" /></label>
                  <label className="block md:col-span-2"><span className="eyebrow mb-3 block text-[hsl(var(--muted-foreground))]">Qué necesitas</span><select name="service" data-testid="select-service" defaultValue="" className="w-full border-b border-[hsl(var(--foreground)/.25)] bg-transparent py-3 text-sm text-[hsl(var(--foreground))] outline-none focus:border-[hsl(var(--primary))]"><option value="" disabled className="bg-[hsl(var(--background))]">Elige un servicio</option><option value="produccion" className="bg-[hsl(var(--background))]">Producción musical</option><option value="mezcla" className="bg-[hsl(var(--background))]">Mezcla</option><option value="mastering" className="bg-[hsl(var(--background))]">Mastering</option><option value="otro" className="bg-[hsl(var(--background))]">No estoy seguro todavía</option></select></label>
                  <label className="block md:col-span-2"><span className="eyebrow mb-3 block text-[hsl(var(--muted-foreground))]">Tu proyecto</span><textarea name="message" data-testid="input-message" rows={4} placeholder="Háblame de la canción, los plazos y lo que quieres que haga sentir..." className="w-full resize-none border-b border-[hsl(var(--foreground)/.25)] bg-transparent py-3 text-sm leading-6 outline-none transition-colors placeholder:text-[hsl(var(--foreground)/.35)] focus:border-[hsl(var(--primary))]" /></label>
                </div>
                {formError && <p data-testid="status-form-error" className="mt-5 text-xs text-[#e5a094]">{formError}</p>}
                <button type="submit" data-testid="button-submit-contact" className="button-shine mt-9 flex items-center gap-4 bg-[hsl(var(--primary))] px-6 py-4 font-mono-custom text-[10px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-1">Enviar mensaje <Send size={14} /></button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <footer className="px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-7 border-t hairline pt-7 md:flex-row md:items-end">
          <div><img src={redilLogoPath} alt="Redil Studio" className="mb-4 h-10 w-10 rounded-full object-cover mix-blend-screen" /><p className="font-mono-custom text-[9px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Redil Studio / Santiago de Chile</p></div>
          <div className="flex flex-col gap-3 text-left md:items-end"><p className="font-display text-lg italic">Hecho para sonar a ti.</p><p className="font-mono-custom text-[9px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">© {new Date().getFullYear()} Isaac Vera</p></div>
        </div>
      </footer>
    </main>
  );
}

export default App;