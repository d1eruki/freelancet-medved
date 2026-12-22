<!-- Первый экран категории напитков с иллюстрацией и навигацией по категориям. -->
<script setup>
import { adminImage, adminLines, adminText } from '../../utils/admin-content.js'
import SiteImage from '../../components/site-image.vue'
import { catalogCategories } from '../../data/catalog'
import { sitePath } from '../../utils/site-path'

defineProps({
  category: { type: Object, required: true },
})

</script>

<template>
  <section class="relative isolate min-h-svh overflow-hidden bg-foreground text-surface" :aria-labelledby="`${category.slug}-title`">
    <SiteImage critical v-if="category.heroBackground" :src="adminImage(`image.${category.slug}.hero.cover`, category.heroBackground)" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 size-full object-cover object-center"/>
    <SiteImage critical v-if="category.heroDecoration" :src="adminImage(`image.${category.slug}.hero.decoration`, category.heroDecoration)" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 size-full object-cover object-center"/>

    <div class="site-container absolute inset-x-0 top-28 z-2 sm:top-40">
      <nav class="mx-auto mt-6 flex w-max max-w-full gap-3 overflow-x-auto nav:absolute nav:top-0 nav:left-1/2 nav:mt-0 nav:-translate-x-1/2" :aria-label="adminText('ru.shared.categories.navigation')">
        <a
          v-for="drink in catalogCategories"
          :key="drink.slug"
          class="inline-flex min-h-12 shrink-0 items-center rounded-full border border-surface/60 px-5 py-3 text-label font-extrabold uppercase transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-surface"
          :class="drink.slug === category.slug ? 'bg-surface text-foreground' : 'text-surface hover:bg-surface hover:text-foreground'"
          :href="sitePath(`/katalog/${drink.slug}/`)"
          :aria-current="drink.slug === category.slug ? 'page' : undefined"
        >
          {{ adminText(`ru.${drink.slug}.hero.title`, drink.name) }}
        </a>
      </nav>
    </div>
    <div class="site-container relative z-1 flex min-h-svh flex-col items-center justify-center pt-28 pb-40 text-center sm:pt-36 sm:pb-48">
      <h1 :id="`${category.slug}-title`" class="font-display text-h1 break-words hyphens-auto uppercase">{{ adminText(`ru.${category.slug}.hero.title`, category.name) }}</h1>
      <p class="mt-6 max-w-2xl text-body-large font-medium text-surface/80">
        <span
        v-for="(line, index) in adminLines(`ru.${category.slug}.hero.description`, true)"
        :key="index"
        class="wide:block wide:whitespace-nowrap"
      >{{ line }}</span>
      </p>
    </div>
    <SiteImage critical class="absolute top-[70%] left-1/2 w-[32.256vw] max-w-none -translate-x-1/2 sm:top-[66%] sm:w-[23.22432vw] nav:top-[64%] nav:w-[19.3536vw]" :src="adminImage(`image.${category.slug}.hero.glass`, category.image)" :alt="adminText(`ru.${category.slug}.hero.image-alt`, category.imageAlt)"/>
  </section>
</template>
