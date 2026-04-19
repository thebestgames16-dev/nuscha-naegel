import InstagramIcon from "@/components/icons/InstagramIcon";

export default function Footer() {
  return (
    <footer className="bg-[#2C2420] text-white/60 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-heading text-lg text-white/90 tracking-wide">Nuscha Nägel</p>
          <p className="text-xs mt-1">Bahnhofstraße 2 · 72764 Reutlingen</p>
        </div>
        <p className="text-xs text-center">
          © {new Date().getFullYear()} Nuscha Nägel. Alle Rechte vorbehalten.
        </p>
        <a
          href="https://instagram.com/nuscha.naegel"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-[#D4AF7A] transition-colors cursor-pointer"
          aria-label="Instagram von Nuscha Nägel"
        >
          <InstagramIcon size={18} />
          <span className="text-xs">@nuscha.naegel</span>
        </a>
      </div>
    </footer>
  );
}
