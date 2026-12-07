import { useLang, type Lang } from "../i18n";

const links = [
  { id: "about", label: { es: "Sobre mí", en: "About" } },
  { id: "skills", label: { es: "Habilidades", en: "Skills" } },
  { id: "experience", label: { es: "Experiencia", en: "Experience" } },
  { id: "projects", label: { es: "Proyectos", en: "Projects" } },
  { id: "contact", label: { es: "Contacto", en: "Contact" } },
];

const langs: Lang[] = ["es", "en"];

const Navbar = () => {
  const { lang, setLang, t } = useLang();

  return (
    <header className="fixed top-0 left-0 w-full ios-glass border-b border-gray-200 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center h-14 px-6 sm:px-8">
        <h2 className="font-semibold text-sm tracking-tight text-[#1d1d1f] hover:text-gray-600 transition-colors duration-200">
          <a href="#">Samuel Lapeira</a>
        </h2>

        <div className="flex items-center gap-7">
          <nav className="hidden sm:block">
            <ul className="flex gap-7 text-xs font-medium text-[#86868b]">
              {links.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-[#1d1d1f] transition-colors duration-200"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            role="group"
            aria-label={t({ es: "Idioma", en: "Language" })}
            className="flex items-center rounded-full bg-[#e8e8ed] p-0.5 text-[11px] font-semibold"
          >
            {langs.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors duration-200 ${
                  lang === code ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#6e6e73] hover:text-[#1d1d1f]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
