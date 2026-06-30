import SEO from "../components/ui/SEO";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <>
      <SEO title="Page introuvable — Studio Lumière" description="Cette page n'existe pas." />
      <section className="container-x flex min-h-[80dvh] flex-col items-center justify-center gap-6 text-center">
        <span className="font-display text-[7rem] leading-none text-gold/80 md:text-[10rem]">404</span>
        <h1 className="font-display text-3xl text-ivory">Cette lumière s'est éteinte.</h1>
        <p className="max-w-md text-ash">La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Button to="/" variant="primary">Revenir à l'accueil</Button>
      </section>
    </>
  );
}
