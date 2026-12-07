import { useLang } from "../i18n";

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="w-full text-center py-10 text-xs font-medium text-[#86868b] border-t border-gray-200 mt-20">
      <div className="max-w-5xl mx-auto px-6">
        © 2026 Samuel Lapeira Pérez. {t({ es: "Todos los derechos reservados.", en: "All rights reserved." })}
      </div>
    </footer>
  );
};

export default Footer;