import type { Metadata } from "next";
import { HomeCharacterAnimator } from "@/components/home/HomeCharacterAnimator";
import { Badge, Button, Section } from "@/components/ui";
import { homeContent } from "@/content/home";
import { loadInlineArt } from "@/lib/art";
import { CHARACTER_FILE, SCENE_FILES, SCENE_IDS } from "@/lib/character-ids";

export const metadata: Metadata = {
  title: homeContent.metadata.title,
  description: homeContent.metadata.description,
  openGraph: {
    title: homeContent.metadata.title,
    description: homeContent.metadata.description,
  },
};

function renderSceneBackground(svgMarkup: string) {
  return (
    <div
      className="h-full w-full opacity-25 md:opacity-100"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}

export default function HomePage() {
  const { hello, crams, reache, services, contact } = homeContent.scenes;

  const characterSvg = loadInlineArt(CHARACTER_FILE, {
    className: "h-full w-full",
  });

  const sceneMarkupById = Object.fromEntries(
    SCENE_FILES.map((scene) => [
      scene.id,
      loadInlineArt(scene.path, {
        className: "h-full w-full",
        preserveAspectRatio: "xMidYMid slice",
      }),
    ])
  ) as Record<(typeof SCENE_IDS)[keyof typeof SCENE_IDS], string>;

  return (
    <>
      <HomeCharacterAnimator />
      <div
        id="character-slot"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      >
        {/* Static fallback position on the right side; GSAP overrides this when active */}
        <div
          id="nod-stage"
          className="absolute top-[22vh] right-[6vw] h-[280px] w-[168px] sm:h-[340px] sm:w-[204px] lg:h-[420px] lg:w-[252px]"
          dangerouslySetInnerHTML={{ __html: characterSvg }}
        />
      </div>

      <Section
        id={hello.id}
        data-scene={hello.id}
        spacing="lg"
        className="flex min-h-[70vh] items-center lg:min-h-[82vh]"
        background={renderSceneBackground(sceneMarkupById[SCENE_IDS.hello])}
      >
        <div className="max-w-xl space-y-5">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {hello.heading}
          </h1>
          <p className="text-lg leading-relaxed text-muted sm:text-xl">
            {hello.subheading}
          </p>
        </div>
      </Section>

      <Section
        id={crams.id}
        data-scene={crams.id}
        surface="muted"
        spacing="lg"
        className="flex min-h-[70vh] items-center lg:min-h-[82vh]"
        background={renderSceneBackground(sceneMarkupById[SCENE_IDS.crams])}
      >
        <div className="max-w-xl space-y-5">
          <Badge variant="primary">{crams.badge}</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {crams.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {crams.subheading}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href={crams.primaryCta.href}>{crams.primaryCta.label}</Button>
            <Button href={crams.secondaryCta.href} variant="outline">
              {crams.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section
        id={reache.id}
        data-scene={reache.id}
        spacing="lg"
        className="flex min-h-[70vh] items-center lg:min-h-[82vh]"
        background={renderSceneBackground(sceneMarkupById[SCENE_IDS.reache])}
      >
        <div className="max-w-xl space-y-5">
          <Badge variant="neutral">{reache.badge}</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {reache.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {reache.subheading}
          </p>
          <div className="pt-2">
            <Button href={reache.cta.href} variant="secondary">
              {reache.cta.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section
        id={services.id}
        data-scene={services.id}
        surface="muted"
        spacing="lg"
        className="flex min-h-[70vh] items-center lg:min-h-[82vh]"
        background={renderSceneBackground(sceneMarkupById[SCENE_IDS.services])}
      >
        <div className="max-w-xl space-y-5">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {services.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {services.subheading}
          </p>
          <div className="pt-2">
            <Button href={services.cta.href}>{services.cta.label}</Button>
          </div>
        </div>
      </Section>

      <Section
        id={contact.id}
        data-scene={contact.id}
        spacing="lg"
        className="flex min-h-[70vh] items-center lg:min-h-[82vh]"
        background={renderSceneBackground(sceneMarkupById[SCENE_IDS.contact])}
      >
        <div className="max-w-xl space-y-5">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {contact.heading}
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {contact.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href={contact.bookingCta.href}>
              {contact.bookingCta.label}
            </Button>
            <p className="text-sm text-muted">
              {contact.emailLabel}{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {contact.email}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
