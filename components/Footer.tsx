"use client";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/40 px-6 py-10 text-center">
      {/* İletişim / Künye (5651 sayılı Kanun) */}
      <section id="iletisim" aria-labelledby="iletisim-baslik" className="mb-6">
        <h2 id="iletisim-baslik" className="text-slate-400 text-sm font-semibold mb-2">
          İletişim / Künye
        </h2>
        <address className="not-italic text-slate-500 text-sm flex flex-wrap justify-center gap-x-2 gap-y-1">
          <span>Uğur Demiröz</span>
          <span aria-hidden="true">·</span>
          <a href="mailto:hello@tulpara.com" className="underline underline-offset-2 hover:text-slate-300">
            hello@tulpara.com
          </a>
          <span aria-hidden="true">·</span>
          <a href="tel:+19094532300" className="underline underline-offset-2 hover:text-slate-300">
            +1 909 453 2300
          </a>
        </address>
        <p className="text-slate-500 text-xs mt-1">
          Barındırma / Hosting: Vercel Inc. ·{" "}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-300"
          >
            vercel.com
          </a>
        </p>
      </section>
      <p className="text-slate-600 text-sm">© 2026 Uğur Demiröz</p>
    </footer>
  );
}
