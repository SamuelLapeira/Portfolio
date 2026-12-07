import { useLang } from "../i18n";

const About = () => {
  const { t } = useLang();
  return (
    <section id="about" className="scroll-mt-24">
      <p className="text-xs font-semibold tracking-widest uppercase text-[#86868b] mb-3">
        {t({ es: "Sobre mí", en: "About Me" })}
      </p>
      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-8">
        {t({ es: "Pensado para la web.", en: "Designed for the web." })}
      </h2>
      <p className="text-xl sm:text-2xl text-[#86868b] font-normal leading-relaxed tracking-tight max-w-4xl">
        <span className="text-[#1d1d1f] font-medium">{t({ es: "Desarrollador Full Stack", en: "Full Stack Developer" })}</span>{" "}
        {t({
          es: "con experiencia desarrollando aplicaciones de empresa y dando soporte en entornos corporativos. Me apasiona crear software escalable con tecnologías modernas de frontend y backend, sin dejar de aprender y mejorar.",
          en: "with experience developing business applications and supporting corporate environments. Passionate about building scalable software using modern frontend and backend technologies while continuously learning and improving.",
        })}
      </p>
    </section>
  );
};

export default About;