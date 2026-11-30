<!-- Страница каталога с категориями напитков и ассортиментом. -->
<script setup>
import { adminImage, adminLines, adminText } from '../../utils/admin-content.js'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import catalogHeroForegroundSource from '../../assets/heroes/catalog/foreground.png?responsive'
import catalogHeroMiddleSource from '../../assets/heroes/catalog/middle.png?responsive'
import catalogHeroBackgroundSource from '../../assets/heroes/catalog/background.png?responsive'
import CatalogAssortment from './catalog-assortment.vue'
import CatalogCategoryCard from './CatalogCategoryCard.vue'
import {
  catalogCategories,
  catalogPackagingOptions,
} from '../../data/catalog.js'
import PageHero from '../../components/PageHero.vue'
import HeroDivider from '../../components/HeroDivider.vue'
import SupplySection from '../../components/supply-section.vue'
import catalogDividerUrlSource from '../../assets/heroes/catalog/divider.png'

const catalogHeroForeground = adminImage('image.catalog.hero.foreground', catalogHeroForegroundSource)
const catalogHeroMiddle = adminImage('image.catalog.hero.middle', catalogHeroMiddleSource)
const catalogHeroBackground = adminImage('image.catalog.hero.cover', catalogHeroBackgroundSource)
const catalogDividerUrl = adminImage('image.catalog.hero.divider', catalogDividerUrlSource)

defineProps({
  lenis: { type: Object, default: null },
  catalogReady: { type: Boolean, default: false },
})

const showAssortment = ref(false)

function readCatalogView() {
  const params = new URLSearchParams(window.location.search)
  showAssortment.value =
    window.location.hash === '#assortment' ||
    catalogPackagingOptions.some(
      (option) => option.value === params.get('packaging'),
    ) ||
    catalogCategories.some((category) => category.slug === params.get('drink'))
}

onMounted(() => {
  readCatalogView()
  window.addEventListener('popstate', readCatalogView)
  window.addEventListener('hashchange', readCatalogView)
})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', readCatalogView)
  window.removeEventListener('hashchange', readCatalogView)
})

const catalogHeroLayout = {
  mobile: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: {
      enabled: true,
      constraints: { horizontal: 'right', vertical: 'top' },
      scale: 3,
      x: 700,
      y: 150,
    },
    foreground: {
      enabled: true,
      constraints: { horizontal: 'center', vertical: 'bottom' },
      scale: 2,
      x: 150,
      y: -40,
    },
  },
  tablet: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: {
      enabled: true,
      constraints: { horizontal: 'center', vertical: 'bottom' },
      scale: 3,
      x: 50,
      y: 150,
    },
    foreground: {
      enabled: true,
      constraints: { horizontal: 'center', vertical: 'bottom' },
      scale: 1.5,
      x: 350,
      y: -50,
    },
  },
  desktop: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: {
      enabled: true,
      constraints: { horizontal: 'right', vertical: 'bottom' },
      scale: 1,
      x: 500,
      y: 250,
    },
    foreground: {
      enabled: true,
      constraints: { horizontal: 'center', vertical: 'bottom' },
      scale: 0.75,
      x: 325,
      y: -50,
    },
  },
}

const catalogHeroLayers = {
  background: {
    ...catalogHeroBackground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
    alt: 'Старинная иллюстрация: цветущие деревья у реки и город на дальнем берегу',
  },
  middle: {
    ...catalogHeroMiddle,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
  foreground: {
    ...catalogHeroForeground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
}
</script>

<template>
  <div>
    <PageHero
      title-id="catalog-title"
      :title-z-index="0"
      :layers="catalogHeroLayers"
      :layer-layout="catalogHeroLayout"
      layer-entrance="foreground-first"
    >
      <template #title>
        <template v-for="(line, index) in adminLines('ru.catalog.hero.title')" :key="index">
          <br v-if="index > 0">
          {{ line }}
        </template>
      </template>
      <span
        v-for="(line, index) in adminLines('ru.catalog.hero.description', true)"
        :key="index"
        class="wide:block wide:whitespace-nowrap"
      >{{ line }}</span>
    </PageHero>

    <HeroDivider :image-url="catalogDividerUrl" />

    <section
      v-if="!showAssortment"
      class="section-decorated bg-panel pt-20 pb-20 text-foreground sm:pt-24 sm:pb-24 wide:pt-40 wide:pb-28"
      aria-labelledby="catalog-categories-title"
    >
      <div class="site-container">
        <div class="grid items-end gap-6 site-grid nav:gap-8">
          <h2
            id="catalog-categories-title"
            class="font-display text-h2 break-words hyphens-auto uppercase nav:col-span-8"
          >
            {{ adminText('ru.catalog.categories.title') }}
          </h2>
          <p
            class="max-w-md text-body-large font-medium text-subtle nav:col-span-4"
          >
            {{ adminText('ru.catalog.categories.description') }}
          </p>
        </div>

        <ul class="mt-12 grid gap-4 sm:mt-16 site-grid">
          <CatalogCategoryCard
            v-for="category in catalogCategories"
            :key="category.slug"
            class="nav:col-span-4"
            :category="category"
          />
        </ul>
      </div>
    </section>

    <CatalogAssortment v-else :lenis="lenis" :ready="catalogReady" />

    <SupplySection heading-id="catalog-contact-title" />
  </div>
</template>
