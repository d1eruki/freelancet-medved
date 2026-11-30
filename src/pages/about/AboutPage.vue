<!-- Страница компании с историей, напитками и наградами. -->
<script setup>
import { adminImage, adminLines, adminText } from '../../utils/admin-content.js'
import SiteImage from '../../components/site-image.vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import aboutHeroForegroundSource from '../../assets/heroes/about/foreground.png?responsive'
import aboutHeroMiddleSource from '../../assets/heroes/about/middle.png?responsive'
import aboutHeroBackgroundSource from '../../assets/heroes/about/background.png?responsive'
import SectionWatermark from '../../components/SectionWatermark.vue'
import { sitePath } from '../../utils/site-path'
import aboutCompanyImageUrlSource from '../../assets/about/about-company-enhanced.png'
import threeCategoryGlassesUrlSource from '../../assets/about/three-category-glasses.png'
import aboutDividerUrlSource from '../../assets/heroes/about/divider.png'
import durdinPortraitUrlSource from '../../assets/about/durdin-portrait.png'
import awardInterfood2007UrlSource from '../../assets/awards/award-interfood-2007.jpg'
import awardMedovukhaFest2016UrlSource from '../../assets/awards/award-medovukha-fest-2016.jpg'
import awardNewProduct2007UrlSource from '../../assets/awards/award-new-product-2007.jpg'
import awardMedovukhaFest2017ParticipantUrlSource from '../../assets/awards/award-medovukha-fest-2017-participant.jpg'
import awardMedovukhaFest2017TastingUrlSource from '../../assets/awards/award-medovukha-fest-2017-tasting.jpg'
import CircleArrow from '../../components/CircleArrow.vue'
import BaseButton from '../../components/BaseButton.vue'
import ContactActionSection from '../../components/contact-action-section.vue'
import AwardCard from './AwardCard.vue'
import PageHero from '../../components/PageHero.vue'
import HeroDivider from '../../components/HeroDivider.vue'
import CategoryGlass from './CategoryGlass.vue'

const aboutHeroForeground = adminImage('image.about.hero.foreground', aboutHeroForegroundSource)
const aboutHeroMiddle = adminImage('image.about.hero.middle', aboutHeroMiddleSource)
const aboutHeroBackground = adminImage('image.about.hero.cover', aboutHeroBackgroundSource)
const aboutCompanyImageUrl = adminImage('image.about.today.photo', aboutCompanyImageUrlSource)
const threeCategoryGlassesUrl = adminImage('image.about.categories.image', threeCategoryGlassesUrlSource)
const aboutDividerUrl = adminImage('image.about.hero.divider', aboutDividerUrlSource)
const durdinPortraitUrl = adminImage('image.about.durdin.portrait', durdinPortraitUrlSource)
const awardInterfood2007Url = adminImage('image.about.awards.interfood-image', awardInterfood2007UrlSource)
const awardMedovukhaFest2016Url = adminImage('image.about.awards.medovukha-fest-2016-image', awardMedovukhaFest2016UrlSource)
const awardNewProduct2007Url = adminImage('image.about.awards.new-product-image', awardNewProduct2007UrlSource)
const awardMedovukhaFest2017ParticipantUrl = adminImage('image.about.awards.medovukha-fest-2017-participant-image', awardMedovukhaFest2017ParticipantUrlSource)
const awardMedovukhaFest2017TastingUrl = adminImage('image.about.awards.medovukha-fest-2017-tasting-image', awardMedovukhaFest2017TastingUrlSource)

const categoriesSection = ref(null)
const categoriesSize = ref({ width: 1536, height: 1024 })
let categoriesResizeObserver
const categoriesStageStyle = computed(() => {
  const scale = Math.max(categoriesSize.value.width / 1536, categoriesSize.value.height / 1024)
  return { width: `${1536 * scale}px`, height: `${1024 * scale}px` }
})
const categoryGlasses = [
  {
    label: 'Медовуха', href: sitePath('/katalog/medovuha/'), image: threeCategoryGlassesUrl,
    bounds: { x: 394, y: 327, width: 232, height: 422 },
    contour: 'M 403 350 C 400 339 445 327 507 328 C 566 328 618 338 618 350 L 617 388 C 617 411 626 431 624 453 C 624 471 614 486 613 504 L 601 727 C 602 741 572 750 511 750 C 461 750 423 741 420 727 L 407 510 C 406 489 395 470 395 450 C 393 430 404 408 405 389 Z',
  },
  {
    label: 'Сидр', href: sitePath('/katalog/sidr/'), image: threeCategoryGlassesUrl,
    bounds: { x: 654, y: 335, width: 225, height: 419 },
    contour: 'M 661 350 C 661 339 706 335 766 336 C 825 336 873 340 874 350 L 872 389 C 872 413 880 433 880 451 C 880 470 869 485 869 505 L 858 731 C 858 746 819 754 769 754 C 718 754 679 745 678 731 L 666 509 C 665 488 654 471 654 453 C 653 434 662 412 663 391 Z',
  },
  {
    label: 'Пуаре', href: sitePath('/katalog/puare/'), image: threeCategoryGlassesUrl,
    bounds: { x: 909, y: 335, width: 227, height: 419 },
    contour: 'M 915 350 C 914 339 958 334 1019 335 C 1081 335 1128 340 1128 350 L 1126 389 C 1127 412 1135 433 1134 451 C 1134 472 1122 487 1121 507 L 1107 731 C 1106 746 1066 754 1019 754 C 974 754 934 745 932 731 L 918 510 C 917 489 907 472 907 453 C 906 434 915 412 916 391 Z',
  },
]

onMounted(() => {
  categoriesResizeObserver = new ResizeObserver(([entry]) => {
    categoriesSize.value = { width: entry.contentRect.width, height: categoriesSection.value.offsetHeight }
  })
  categoriesResizeObserver.observe(categoriesSection.value)
})

onBeforeUnmount(() => categoriesResizeObserver?.disconnect())

const awardsTrack = ref(null)
const canScrollAwardsBack = ref(false)
const canScrollAwardsForward = ref(false)
let awardsResizeObserver

function updateAwardsNavigation() {
  const track = awardsTrack.value
  if (!track) return
  canScrollAwardsBack.value = track.scrollLeft > 2
  canScrollAwardsForward.value = track.scrollLeft < track.scrollWidth - track.clientWidth - 2
}

function scrollAwards(direction) {
  const track = awardsTrack.value
  const firstSlide = track?.firstElementChild
  if (!firstSlide) return
  const step = firstSlide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
  track.scrollBy({
    left: direction * step,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

function handleAwardsKeydown(event) {
  if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  scrollAwards(event.key === 'ArrowLeft' ? -1 : 1)
}

onMounted(() => {
  awardsResizeObserver = new ResizeObserver(updateAwardsNavigation)
  awardsResizeObserver.observe(awardsTrack.value)
  updateAwardsNavigation()
})

onBeforeUnmount(() => {
  awardsResizeObserver?.disconnect()
})

const aboutHeroLayout = {
  mobile: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: false, constraints: { horizontal: 'right', vertical: 'bottom' }, scale: 1, x: 40, y: -100 },
    foreground: { enabled: true, constraints: { horizontal: 'right', vertical: 'bottom' }, scale: 3, x: 350, y: 0 },
  },
  tablet: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 2.3, x: -200, y: -50 },
    foreground: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 1.7, x: -50, y: -50 },
  },
  desktop: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, constraints: { horizontal: 'right', vertical: 'bottom' }, scale: 1, x: 0, y: 0 },
    foreground: { enabled: true, constraints: { horizontal: 'right', vertical: 'bottom' }, scale: 0.9, x: 0, y: -50 },
  },
}

const aboutHeroLayers = {
  background: {
    ...aboutHeroBackground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
    alt: 'Старинная иллюстрация: мастер работает с медовыми сотами у окна с видом на Петербург',
  },
  middle: {
    ...aboutHeroMiddle,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
  foreground: {
    ...aboutHeroForeground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
}

const awards = [
  {
    id: 'interfood',
    year: adminText('ru.about.awards.interfood.year'),
    title: adminText('ru.about.awards.interfood.title'),
    text: adminText('ru.about.awards.interfood.text'),
    image: awardInterfood2007Url,
  },
  {
    id: 'new-product',
    year: adminText('ru.about.awards.new-product.year'),
    title: adminText('ru.about.awards.new-product.title'),
    text: adminText('ru.about.awards.new-product.text'),
    image: awardNewProduct2007Url,
  },
  {
    id: 'medovukha-fest-2016',
    year: adminText('ru.about.awards.medovukha-fest-2016.year'),
    title: adminText('ru.about.awards.medovukha-fest-2016.title'),
    text: adminText('ru.about.awards.medovukha-fest-2016.text'),
    image: awardMedovukhaFest2016Url,
  },
  {
    id: 'medovukha-fest-2017-participant',
    year: adminText('ru.about.awards.medovukha-fest-2017-participant.year'),
    title: adminText('ru.about.awards.medovukha-fest-2017-participant.title'),
    text: adminText('ru.about.awards.medovukha-fest-2017-participant.text'),
    image: awardMedovukhaFest2017ParticipantUrl,
  },
  {
    id: 'medovukha-fest-2017-tasting',
    year: adminText('ru.about.awards.medovukha-fest-2017-tasting.year'),
    title: adminText('ru.about.awards.medovukha-fest-2017-tasting.title'),
    text: adminText('ru.about.awards.medovukha-fest-2017-tasting.text'),
    image: awardMedovukhaFest2017TastingUrl,
  },
]

</script>

<template>
  <div>
    <PageHero
      title-id="about-page-title"
      :title-z-index="0"
      :layers="aboutHeroLayers"
      :layer-layout="aboutHeroLayout"
      layer-entrance="foreground-first"
    >
      <template #title>
        <template v-for="(line, index) in adminLines('ru.about.hero.title')" :key="index">
          <br v-if="index > 0">
          {{ line }}
        </template>
      </template>
      <span
        v-for="(line, index) in adminLines('ru.about.hero.description', true)"
        :key="index"
        class="wide:block wide:whitespace-nowrap"
      >{{ line }}</span>
    </PageHero>

    <HeroDivider :image-url="aboutDividerUrl" />

    <section class="bg-surface pt-20 pb-20 text-foreground sm:pt-24 sm:pb-24 wide:pt-40 wide:pb-28" aria-labelledby="tradition-title">
      <div class="site-container grid gap-12 site-grid wide:gap-y-16">
        <div class="nav:col-span-12">
          <p class="font-display text-h1 text-brand uppercase">{{ adminText('ru.about.tradition.drink') }}</p>
          <p class="mt-3 text-label font-extrabold tracking-widest uppercase">{{ adminText('ru.about.tradition.caption') }}</p>
        </div>

        <div class="nav:col-span-12">
          <h2 id="tradition-title" class="font-display text-h2 uppercase">
            <template v-for="(line, index) in adminLines('ru.about.tradition.title')" :key="index">
              <br v-if="index > 0">
              {{ line }}
            </template>
          </h2>
          <div class="mt-6 grid gap-6 text-body-large font-medium text-subtle">
            <p>
              {{ adminText('ru.about.tradition.origins') }}
            </p>
            <p>
              {{ adminText('ru.about.tradition.industrial-history') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="relative min-h-svh overflow-hidden bg-brand pt-20 text-surface sm:pt-24 nav:pb-24 wide:py-28" aria-labelledby="durdin-title">
      <SectionWatermark :text="adminText('ru.about.durdin.caption-title')" />

      <div class="site-container relative z-10">
        <div class="grid gap-12 site-grid nav:gap-6">
          <div class="contents nav:block nav:col-span-5">
            <div class="nav:contents">
              <p class="font-display text-h1 text-surface">1874</p>
              <p class="mt-3 text-label font-extrabold tracking-widest uppercase">{{ adminText('ru.about.durdin.caption') }}</p>
            </div>
            <SiteImage width="1024" height="1536"
              class="order-last mx-auto -mb-10 block h-auto w-full max-w-64 -scale-x-100 nav:absolute nav:order-none nav:mt-75 nav:mb-0 nav:ml-35 nav:max-w-sm nav:-scale-x-250 nav:scale-250"
              :src="durdinPortraitUrl"
              :alt="adminText('ru.about.durdin.portrait-alt')"
              decoding="async"
            />
          </div>

          <div class="nav:col-span-7">
            <h2 id="durdin-title" class="max-w-4xl font-display text-h2 uppercase">
              {{ adminText('ru.about.durdin.title') }}
            </h2>
            <p class="mt-6 max-w-3xl text-body-large font-medium text-surface/75">
              {{ adminText('ru.about.durdin.description') }}
            </p>

            <div class="mt-10 grid gap-4 sm:grid-cols-2">
              <article class="rounded-3xl bg-surface p-6 text-foreground sm:p-8">
                <p class="font-display text-h4 text-brand uppercase">{{ adminText('ru.about.durdin.crest-title') }}</p>
                <p class="mt-6 text-body font-medium text-subtle">{{ adminText('ru.about.durdin.crest-description') }}</p>
              </article>
              <article class="rounded-3xl border border-surface/30 bg-brand p-6 sm:p-8">
                <p class="font-display text-h4 text-surface uppercase">{{ adminText('ru.about.durdin.delivery-title') }}</p>
                <p class="mt-6 text-body font-medium text-surface/70">{{ adminText('ru.about.durdin.delivery-description') }}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-decorated bg-panel py-20 text-foreground sm:py-24 wide:py-28" aria-labelledby="today-title">
      <div class="site-container grid gap-4 site-grid">
        <figure class="relative min-h-120 overflow-hidden rounded-3xl nav:col-span-5 nav:min-h-160">
          <SiteImage width="1024" height="1536"
            class="absolute inset-0 size-full object-cover"
            :src="aboutCompanyImageUrl"
            :alt="adminText('ru.about.today.photo-alt')"
          />
          <span class="absolute inset-0 bg-linear-to-t from-foreground/75 via-transparent to-transparent" aria-hidden="true" />
          <figcaption class="absolute right-6 bottom-6 left-6 text-label font-extrabold tracking-widest text-surface uppercase sm:right-8 sm:bottom-8 sm:left-8">
            {{ adminText('ru.about.today.established') }}
          </figcaption>
        </figure>

        <article class="flex min-h-120 flex-col rounded-3xl bg-surface p-6 sm:p-8 nav:col-span-7 nav:min-h-160 wide:p-12">
            <h2 id="today-title" class="max-w-4xl font-display text-h2 uppercase">
            {{ adminText('ru.about.today.title') }}
          </h2>
          <div class="mt-6 grid gap-6 text-body-large font-medium text-subtle sm:grid-cols-2">
            <p>
              {{ adminText('ru.about.today.history') }}
            </p>
            <p>
              {{ adminText('ru.about.today.description') }}
            </p>
          </div>
        </article>
      </div>
    </section>

    <section ref="categoriesSection" class="relative isolate flex min-h-svh flex-col overflow-hidden bg-brand py-20 text-surface sm:py-24 wide:py-28" aria-labelledby="products-title" aria-describedby="products-description">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" :style="categoriesStageStyle">
        <SiteImage width="1536" height="1024" :src="threeCategoryGlassesUrl" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 size-full"/>
        <CategoryGlass v-for="glass in categoryGlasses" :key="glass.label" v-bind="glass" />
      </div>
      <span class="pointer-events-none absolute inset-0 bg-linear-to-b from-foreground/75 via-transparent to-transparent" aria-hidden="true" />
      <div class="site-container pointer-events-none relative z-10 flex flex-1 flex-col items-center text-center">
        <h2 id="products-title" class="font-display text-h2 uppercase">{{ adminText('ru.about.categories.title') }}</h2>
        <p id="products-description" class="mt-6 max-w-3xl text-body-large font-medium">{{ adminText('ru.about.categories.description') }}</p>

        <BaseButton class="pointer-events-auto mt-auto gap-4" variant="surface" :href="sitePath('/katalog/')">
          <span>{{ adminText('ru.about.categories.link') }}</span>
          <span class="text-body-large" aria-hidden="true">→</span>
        </BaseButton>
      </div>
    </section>

    <section class="overflow-hidden bg-surface py-20 text-brand sm:py-24 wide:py-28" aria-labelledby="awards-title">
      <div class="site-container">
        <div class="flex flex-wrap items-end justify-between gap-10">
          <div class="flex max-w-4xl flex-col gap-6">
            <h2 id="awards-title" class="font-display text-h2 uppercase">
              <template v-for="(line, index) in adminLines('ru.about.awards.title')" :key="index">
                <br v-if="index > 0">
                {{ line }}
              </template>
            </h2>
            <p class="max-w-xl text-body-large font-medium text-subtle">
              {{ adminText('ru.about.awards.description') }}
            </p>
          </div>
          <div class="flex gap-4" aria-label="Управление галереей дипломов">
            <button
              type="button"
              class="rounded-full transition-opacity focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:cursor-default disabled:opacity-30"
              aria-label="Предыдущий диплом"
              aria-controls="awards-track"
              :disabled="!canScrollAwardsBack"
              @click="scrollAwards(-1)"
            >
              <CircleArrow direction="left" />
            </button>
            <button
              type="button"
              class="rounded-full transition-opacity focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:cursor-default disabled:opacity-30"
              aria-label="Следующий диплом"
              aria-controls="awards-track"
              :disabled="!canScrollAwardsForward"
              @click="scrollAwards(1)"
            >
              <CircleArrow />
            </button>
          </div>
        </div>

        <ul
          id="awards-track"
          ref="awardsTrack"
          class="mt-12 ml-[calc(50%-50vw)] flex w-screen snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto overscroll-x-contain px-4 py-3 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-brand sm:mt-16 sm:scroll-px-[max(24px,calc((100vw-1480px)/2+24px))] sm:gap-8 sm:px-[max(24px,calc((100vw-1480px)/2+24px))] [&::-webkit-scrollbar]:hidden"
          tabindex="0"
          aria-label="Дипломы и награды"
          data-lenis-prevent-touch
          @scroll.passive="updateAwardsNavigation"
          @keydown="handleAwardsKeydown"
        >
          <AwardCard
            v-for="award in awards"
            :key="award.id"
            :award="award"
          />
        </ul>
      </div>
    </section>

    <ContactActionSection
      title-id="partnership-title"
      :title="adminText('ru.about.partners.title')"
      :href="sitePath('/kontakty/')"
      :action-label="adminText('ru.about.partners.action-label')"
      :action-title="adminText('ru.about.partners.action')"
    >
      <p>
        {{ adminText('ru.about.partners.description') }}
      </p>
    </ContactActionSection>
  </div>
</template>
