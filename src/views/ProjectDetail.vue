<template>
  <Navbar />

  <!-- HERO -->
  <section :class="sectionPad" class="w-full">
    <section
      class="w-full flex flex-col items-center
             mt-44 my-20
             max-lg:mt-48 max-lg:my-16
             max-md:mt-40 max-md:my-12
             max-sm:mt-32 max-sm:my-10"
    >
      <header
        ref="projectTitle"
        class="w-full lg:w-6/8 mx-auto flex items-end
               gap-8
               [@media(min-width:1000px)_and_(max-width:1600px)]:gap-6
               max-lg:flex-col max-lg:gap-8"
      >
        <div class="w-1/2 flex flex-col gap-3 max-lg:w-full min-w-0">
          <h1
            class="font-bold font-display
                   text-4xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:text-4xl
                   max-lg:text-4xl max-md:text-4xl max-sm:text-3xl"
          >
            {{ project.title }}
          </h1>

          <h2
            class="font-light leading-snug text-base-300
                   text-xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:text-lg
                   max-md:text-lg max-sm:text-base"
          >
            {{ project.H2 }}
          </h2>
        </div>

        <div
          ref="skillsContainer"
          class="w-1/2 flex flex-wrap items-end justify-end
                 pt-6 gap-3
                 [@media(min-width:1000px)_and_(max-width:1600px)]:pt-3
                 [@media(min-width:1000px)_and_(max-width:1600px)]:gap-2
                 max-lg:w-full max-lg:pt-2 max-lg:items-start max-lg:justify-start
                 min-w-0"
        >
          <span
            v-for="skill in project.skills"
            :key="skill"
            class="skill-badge bg-stone-800 whitespace-nowrap rounded-full
                   text-md px-5 py-2
                   [@media(min-width:1000px)_and_(max-width:1600px)]:text-sm
                   [@media(min-width:1000px)_and_(max-width:1600px)]:px-4
                   [@media(min-width:1000px)_and_(max-width:1600px)]:py-1.5
                   max-md:text-base max-md:px-4 max-md:py-1.5
                   max-sm:text-sm max-sm:px-3 max-sm:py-1"
          >
            {{ skill }}
          </span>
        </div>
      </header>
    </section>
  </section>

  <!-- MEDIA -->
  <section
    :class="sectionPad"
    ref="projectVideo"
    class="w-full flex justify-center items-center
           my-20 rounded-4xl
           max-lg:my-14 max-md:my-10 max-sm:my-8"
  >
    <div class="w-full lg:w-6/8 mx-auto">
      <video
        v-if="project.video"
        :src="project.video"
        autoplay
        loop
        muted
        playsinline
        class="w-full h-full object-cover rounded-4xl"
      />
      <img
        v-else
        :src="project.coverImage"
        class="w-full h-full object-cover rounded-4xl aspect-video"
        :alt="`Homepage del progetto ${project.title} progettata da KLYK Studio`"
      />
    </div>
  </section>

  <!-- DESCRIPTION -->
  <section
    :class="sectionPad"
    class="w-full flex flex-col items-center
           mt-20 mb-10
           max-lg:mt-14"
  >
    <div class="w-full lg:w-6/8 mx-auto flex items-start">
      <div
        ref="projectDescription"
        class="flex flex-col gap-6 text-xl leading-relaxed text-base-300
               [@media(min-width:1000px)_and_(max-width:1600px)]:text-lg
               max-lg:w-full max-md:text-lg max-sm:text-base"
      >
        <p>{{ project.description }}</p>
      </div>
    </div>
  </section>

  <!-- DIVIDER -->
  <div :class="sectionPad" ref="lineEl" class="w-full flex flex-col items-center">
    <div
      id="line"
      class="w-full lg:w-6/8 mx-auto h-1 rounded-2xl bg-(--color-text-primary)
             my-10
             [@media(min-width:1000px)_and_(max-width:1600px)]:my-8
             max-md:my-8
             max-sm:my-6"
    />
  </div>

  <!-- GALLERY + CTA -->
  <section :class="sectionPad" class="w-full flex items-center justify-center mt-10 max-lg:mt-8">
    <div
      class="w-full lg:w-6/8 mx-auto flex items-stretch gap-20 mb-20
             [@media(min-width:1000px)_and_(max-width:1600px)]:gap-12
             [@media(min-width:1000px)_and_(max-width:1600px)]:mb-16
             max-lg:flex-col max-lg:items-stretch max-lg:gap-8
             max-md:mb-14"
    >
      <!-- Slider -->
      <div
        id="sliderGallery"
        ref="sliderGallery"
        class="w-[45%] relative rounded-4xl overflow-hidden min-h-110
               [@media(min-width:1000px)_and_(max-width:1600px)]:min-h-110
               max-lg:w-full max-lg:min-h-115
               max-md:min-h-95
               max-sm:min-h-80"
      >
        <button
          v-for="(image, index) in project.galleryImages"
          :key="index"
          type="button"
          class="absolute inset-0 block cursor-zoom-in"
          :class="index === slideIndex ? 'pointer-events-auto' : 'pointer-events-none'"
          :aria-label="`Open gallery image ${index + 1}`"
          @click="openLightbox(index)"
        >
          <img
            :src="image"
            class="w-full h-full object-cover rounded-4xl transition-all duration-700 ease-in-out will-change-transform"
            :class="index === slideIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02] pointer-events-none'"
            alt=""
          />
        </button>

        <div class="absolute bottom-4 right-4 z-10 flex items-center gap-4
                    max-sm:bottom-3 max-sm:right-3 max-sm:gap-3">
          <button
            @click="prevBtn"
            class="bg-bg-body text-(--color-text-primary)
                   px-3 py-1.5 pb-2 rounded-[100px] text-2xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:text-xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:px-2.5
                   [@media(min-width:1000px)_and_(max-width:1600px)]:py-1
                   max-sm:px-2.5 max-sm:py-1 max-sm:text-xl cursor-pointer border-2 border-(--color-text-primary)"
          >
            ←
          </button>
          <button
            @click="nextBtn"
            class="bg-bg-body text-(--color-text-primary)
                   px-3 py-1.5 pb-2 rounded-[100px] text-2xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:text-xl
                   [@media(min-width:1000px)_and_(max-width:1600px)]:px-2.5
                   [@media(min-width:1000px)_and_(max-width:1600px)]:py-1
                   max-sm:px-2.5 max-sm:py-1 max-sm:text-xl cursor-pointer border-2 border-(--color-text-primary)"
          >
            →
          </button>
        </div>
      </div>

      <!-- Text + CTA -->
      <div
        ref="textAndCta"
        class="w-[55%] flex flex-col gap-6 pl-6 items-end justify-end self-end
               [@media(min-width:1000px)_and_(max-width:1600px)]:pl-4
               max-lg:w-full max-lg:pl-0 max-lg:items-start max-lg:justify-start
               min-w-0"
      >
        <p
          class="w-full max-w-2xl text-xl leading-relaxed text-base-300 text-justify
                 [@media(min-width:1000px)_and_(max-width:1600px)]:text-lg
                  max-lg:w-full max-md:text-lg max-sm:text-base"
        >
          {{ project.secondDescription }}
        </p>

        <div
          class="flex gap-6 mt-10
                 [@media(min-width:1000px)_and_(max-width:1600px)]:mt-8
                 [@media(min-width:1000px)_and_(max-width:1600px)]:gap-4
                 max-md:flex-col max-md:w-full max-md:gap-4"
        >
          <Button
            v-if="project.link || project.buttonLabel"
            variant="outline"
            :href="project.link"
            target="_blank"
            :download="project.downloadFilename"
            :disabled="!project.link"
            :size="isMobileOrTablet ? 'small' : 'medium'"
            class="max-md:w-full"
          >
            <span>{{ project.buttonLabel || t("common.viewProject") }}</span>
          </Button>

          <Button
            variant="primary"
            href="mailto:klyk.studio@gmail.com"
            target="_blank"
            :size="isMobileOrTablet ? 'small' : 'medium'"
            class="text-bg-body! max-md:w-full"
          >
            <span class="text-bg-body">{{ t("common.connect") }}</span>
          </Button>
        </div>
      </div>
    </div>
  </section>

  <teleport to="body">
    <div
      v-if="lightboxOpen"
      class="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center px-6 py-8 max-sm:px-4"
      @click="closeLightbox"
    >
      <button
        type="button"
        class="absolute top-6 right-6 h-12 w-12 rounded-full border border-white/20 bg-white/10 text-white text-3xl leading-none cursor-pointer transition-colors hover:bg-white/20 max-sm:top-4 max-sm:right-4"
        :aria-label="t('common.close')"
        @click.stop="closeLightbox"
      >
        ×
      </button>

      <button
        v-if="project.galleryImages.length > 1"
        type="button"
        class="absolute left-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full border border-white/20 bg-white/10 text-white text-3xl cursor-pointer transition-colors hover:bg-white/20 max-sm:left-3 max-sm:h-12 max-sm:w-12"
        :aria-label="t('common.prev')"
        @click.stop="prevLightbox"
      >
        ←
      </button>

      <div class="w-full max-w-6xl flex flex-col items-center gap-5" @click.stop>
        <img
          :src="project.galleryImages[lightboxIndex]"
          :alt="`${project.title} gallery image ${lightboxIndex + 1}`"
          class="max-h-[78vh] w-auto max-w-full rounded-4xl object-contain shadow-2xl"
        />

        <div class="flex items-center justify-between w-full max-w-3xl gap-4 text-white/80 max-sm:flex-col">
          <p class="text-sm uppercase tracking-[0.2em]">
            {{ project.title }} · {{ lightboxIndex + 1 }}/{{ project.galleryImages.length }}
          </p>

          <p class="text-sm text-white/60">
            {{ t("common.lightboxHint") }}
          </p>
        </div>
      </div>

      <button
        v-if="project.galleryImages.length > 1"
        type="button"
        class="absolute right-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full border border-white/20 bg-white/10 text-white text-3xl cursor-pointer transition-colors hover:bg-white/20 max-sm:right-3 max-sm:h-12 max-sm:w-12"
        :aria-label="t('common.next')"
        @click.stop="nextLightbox"
      >
        →
      </button>
    </div>
  </teleport>

  <Footer />
</template>


<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick } from "vue";
import { useRoute } from "vue-router";
import { absoluteUrl, breadcrumbSchema, useSeo } from "../utils/seo.js";
import { getProjects, localizedPath, useI18n } from "../i18n";

import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import Button from "../components/Button.vue";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);

const route = useRoute();
const { locale, t } = useI18n();
const project = getProjects(locale.value).find((p) => p.slug === route.params.slug);

const seoDescription = project
    ? `Scopri come KLYK Studio ha progettato ${project.skills.slice(0, 3).join(", ")} per ${project.title}, migliorando identita digitale, chiarezza e usabilita.`
    : "Case study KLYK Studio dedicato a branding, web design, UX/UI e soluzioni digitali per aziende e professionisti.";

useSeo(() => ({
    title: project ? `${project.title} | Case Study KLYK Studio` : "Case Study | KLYK Studio",
    description: seoDescription,
    path: localizedPath(locale.value, "projectDetail", { slug: route.params.slug }),
    lang: locale.value,
    image: project?.coverImage,
    alternates: [
        { hreflang: "it", path: localizedPath("it", "projectDetail", { slug: route.params.slug }) },
        { hreflang: "en", path: localizedPath("en", "projectDetail", { slug: route.params.slug }) },
        { hreflang: "x-default", path: localizedPath("it", "projectDetail", { slug: route.params.slug }) },
    ],
    schemas: [
        project && {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            url: absoluteUrl(localizedPath(locale.value, "projectDetail", { slug: project.slug })),
            image: absoluteUrl(project.coverImage),
            description: seoDescription,
            creator: {
                "@type": "Organization",
                name: "KLYK Studio",
                url: "https://klyk.studio/",
            },
        },
        breadcrumbSchema([
            { name: t("common.home"), path: localizedPath(locale.value, "home") },
            { name: t("nav.projects"), path: localizedPath(locale.value, "projects") },
            { name: project?.title || "Case study", path: localizedPath(locale.value, "projectDetail", { slug: route.params.slug }) },
        ]),
    ],
}));

/* ✅ padding laterale come negli altri dettagli */
const sectionPad = "px-22 max-md:px-16 max-sm:px-7";

// slider (0-based)
const slideIndex = ref(0);
let intervalId = null;
const lightboxOpen = ref(false);
const lightboxIndex = ref(0);

function nextBtn() {
    const total = project?.galleryImages?.length ?? 0;
    if (!total) return;
    slideIndex.value = (slideIndex.value + 1) % total;
}

function prevBtn() {
    const total = project?.galleryImages?.length ?? 0;
    if (!total) return;
    slideIndex.value = (slideIndex.value - 1 + total) % total;
}

function startAutoplay() {
    stopAutoplay();
    intervalId = setInterval(() => {
        nextBtn();
    }, 5000);
}

function stopAutoplay() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

function syncBodyScrollLock() {
    if (typeof document === "undefined") return;
    document.body.style.overflow = lightboxOpen.value ? "hidden" : "";
}

function openLightbox(index) {
    lightboxIndex.value = index;
    lightboxOpen.value = true;
    syncBodyScrollLock();
}

function closeLightbox() {
    lightboxOpen.value = false;
    syncBodyScrollLock();
}

function nextLightbox() {
    const total = project?.galleryImages?.length ?? 0;
    if (!total) return;
    lightboxIndex.value = (lightboxIndex.value + 1) % total;
}

function prevLightbox() {
    const total = project?.galleryImages?.length ?? 0;
    if (!total) return;
    lightboxIndex.value = (lightboxIndex.value - 1 + total) % total;
}

function handleKeydown(event) {
    if (!lightboxOpen.value) return;

    if (event.key === "Escape") {
        closeLightbox();
    } else if (event.key === "ArrowRight") {
        nextLightbox();
    } else if (event.key === "ArrowLeft") {
        prevLightbox();
    }
}

/* responsive flag (<= 1024px) */
const isMobileOrTablet = ref(false);
let mql;

function syncViewportFlag() {
    isMobileOrTablet.value = !!mql?.matches;
}

// refs animazioni
const projectTitle = ref(null);
const skillsContainer = ref(null);
const projectVideo = ref(null);
const projectDescription = ref(null);
const sliderGallery = ref(null);
const textAndCta = ref(null);
const lineEl = ref(null);

let ctx = null;

onMounted(async () => {
    startAutoplay();
    window.addEventListener("keydown", handleKeydown);

    // matchMedia
    mql = window.matchMedia("(max-width: 1024px)");
    syncViewportFlag();
    if (mql.addEventListener) mql.addEventListener("change", syncViewportFlag);
    else mql.addListener(syncViewportFlag);

    await nextTick();
    ScrollTrigger.refresh();

    // Titolo
    if (projectTitle.value) {
        gsap.from(projectTitle.value, {
            opacity: 0,
            y: -100,
            duration: 2,
            delay: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: projectTitle.value,
                start: "top 80%",
                toggleActions: "play reverse play reverse",
            },
        });
    }

    // Skills
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!reduceMotion && skillsContainer.value) {
        ctx = gsap.context(() => {
            const badges = skillsContainer.value.querySelectorAll(".skill-badge");

            gsap.from(badges, {
                opacity: 0,
                y: -24,
                duration: 2,
                ease: "power3.out",
                stagger: 0.3,
                clearProps: "transform",
                delay: 1,
                scrollTrigger: {
                    trigger: skillsContainer.value,
                    start: "top 80%",
                    toggleActions: "play reverse play reverse",
                },
            });
        }, skillsContainer.value);
    }

    // Media
    if (projectVideo.value) {
        gsap.from(projectVideo.value, {
            opacity: 0,
            y: 200,
            duration: 3,
            delay: 1.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: projectVideo.value,
                start: "top 80%",
                toggleActions: "play reverse play reverse",
            },
        });
    }

    // Description
    if (projectDescription.value) {
        gsap.fromTo(
            projectDescription.value,
            { opacity: 0, x: -70 },
            {
                opacity: 1,
                x: 0,
                duration: 0.9,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: projectDescription.value,
                    start: "top 50%",
                    end: "bottom 0%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    }

    // Divider
    if (lineEl.value) {
        gsap.fromTo(
            lineEl.value,
            { opacity: 0, scaleX: 0 },
            {
                opacity: 1,
                scaleX: 1,
                duration: 0.9,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: lineEl.value,
                    start: "top 70%",
                    end: "bottom 0%",
                    toggleActions: "play reverse play reverse",
                },
            }
        );
    }

    // Slider + CTA
    if (sliderGallery.value && textAndCta.value) {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sliderGallery.value,
                start: "top 62%",
                end: "bottom 0%",
                toggleActions: "play reverse play reverse",
            },
        });

        tl.fromTo(sliderGallery.value, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" })
            .fromTo(textAndCta.value, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, 0.18);
    }
});

onBeforeUnmount(() => {
    stopAutoplay();
    closeLightbox();
    window.removeEventListener("keydown", handleKeydown);
    ctx?.revert();
    ScrollTrigger.getAll().forEach((t) => t.kill());

    if (mql) {
        if (mql.removeEventListener) mql.removeEventListener("change", syncViewportFlag);
        else mql.removeListener(syncViewportFlag);
    }
});
</script>

