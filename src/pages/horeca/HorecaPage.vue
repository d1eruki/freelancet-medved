<!-- Страница сотрудничества с барами и ресторанами с заявкой на дегустацию. -->
<script setup>
import { adminImage, adminLines, adminText } from '../../utils/admin-content.js'
import SiteImage from '../../components/site-image.vue'
import { ref } from 'vue'
import horecaHeroForegroundSource from '../../assets/heroes/horeca/foreground.png?responsive'
import horecaHeroMiddleSource from '../../assets/heroes/horeca/middle.png?responsive'
import horecaHeroBackgroundSource from '../../assets/heroes/horeca/background.png?responsive'
import PageHero from '../../components/PageHero.vue'
import HeroDivider from '../../components/HeroDivider.vue'
import ContactActionSection from '../../components/contact-action-section.vue'
import InfoCard from '../../components/InfoCard.vue'
import BaseButton from '../../components/BaseButton.vue'
import ContactFormDialog from '../../components/contact-form-dialog.vue'
import CatalogCategoryCard from '../catalog/CatalogCategoryCard.vue'
import HorecaCocktailsSection from './HorecaCocktailsSection.vue'
import { catalogCategories } from '../../data/catalog'
import { sitePath } from '../../utils/site-path'
import horecaDividerUrlSource from '../../assets/heroes/horeca/divider.png'
import deliveryHorseCartUrlSource from '../../assets/horeca/delivery-horse-cart.png'

const horecaHeroForeground = adminImage('image.horeca.hero.foreground', horecaHeroForegroundSource)
const horecaHeroMiddle = adminImage('image.horeca.hero.middle', horecaHeroMiddleSource)
const horecaHeroBackground = adminImage('image.horeca.hero.cover', horecaHeroBackgroundSource)
const horecaDividerUrl = adminImage('image.horeca.hero.divider', horecaDividerUrlSource)
const deliveryHorseCartUrl = adminImage('image.horeca.delivery.image', deliveryHorseCartUrlSource)

const isTastingFormOpen = ref(false)

const horecaHeroLayout = {
  mobile: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: false, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 2.5, x: 100, y: -100 },
    foreground: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 2, x: 0, y: -50 },
  },
  tablet: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 1.65, x: 100, y: 0 },
    foreground: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 1.65, x: 300, y: -50 },
  },
  desktop: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 0.9, x: 100, y: 0 },
    foreground: { enabled: true, constraints: { horizontal: 'center', vertical: 'bottom' }, scale: 0.9, x: 200, y: -100 },
  },
}

const horecaHeroLayers = {
  background: {
    ...horecaHeroBackground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
    alt: 'Старинный бар с деревянными полками, бутылками и хмелем',
  },
  middle: {
    ...horecaHeroMiddle,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
  foreground: {
    ...horecaHeroForeground,
    sizes: '100vw',
    className: 'absolute inset-0 size-full object-cover object-center',
  },
}
</script>

<template>
  <div>
    <PageHero
      title-id="horeca-page-title"
      mobile-actions-bottom
      :title-z-index="0"
      :layers="horecaHeroLayers"
      :layer-layout="horecaHeroLayout"
    >
      <template #title>
        <template v-for="(line, index) in adminLines('ru.horeca.hero.title')" :key="index">
          <br v-if="index > 0">
          {{ line }}
        </template>
      </template>
      <span
        v-for="(line, index) in adminLines('ru.horeca.hero.description', true)"
        :key="index"
        class="wide:block wide:whitespace-nowrap"
      >{{ line }}</span>
      <template #actions>
        <BaseButton class="w-full max-w-xl px-6 py-4 sm:w-auto" aria-haspopup="dialog" @click="isTastingFormOpen = true">
          {{ adminText('ru.horeca.hero.tasting-link') }}
        </BaseButton>
      </template>
    </PageHero>

    <ContactFormDialog
      source="horeca-hero-tasting"
      v-if="isTastingFormOpen"
      id-prefix="horeca-tasting"
      :title="adminText('ru.horeca.hero.tasting-link')"
      @close="isTastingFormOpen = false"
    />

    <HeroDivider :image-url="horecaDividerUrl" />

    <div class="relative isolate bg-panel">
    <section class="horeca-assortment section-decorated bg-panel pt-20 pb-20 text-foreground sm:pt-24 sm:pb-24 wide:pt-40 wide:pb-28" aria-labelledby="horeca-assortment-title">
      <div class="site-container">
        <div class="grid items-end gap-6 site-grid nav:gap-8">
          <h2 id="horeca-assortment-title" class="font-display text-h2 break-words hyphens-auto uppercase nav:col-span-8">
            <template v-for="(line, index) in adminLines('ru.horeca.assortment.title')" :key="index">
              <br v-if="index > 0">
              {{ line }}
            </template>
          </h2>
          <p class="max-w-md text-body-large font-medium text-subtle nav:col-span-4">
            {{ adminText('ru.horeca.assortment.description') }}
          </p>
        </div>

        <ul class="mt-12 grid gap-4 sm:mt-16 site-grid">
          <CatalogCategoryCard v-for="category in catalogCategories" :key="category.slug" class="nav:col-span-4" :category="category" />
        </ul>
      </div>
    </section>

    <HorecaCocktailsSection />
    </div>

    <section class="bg-panel py-20 text-foreground sm:py-24 wide:py-28" aria-labelledby="horeca-formats-title">
      <div class="site-container grid items-start gap-12 site-grid sm:gap-16 nav:gap-8">
        <div class="nav:col-span-5">
          <h2 id="horeca-formats-title" class="font-display text-h2 break-words hyphens-auto uppercase">
            <template v-for="(line, index) in adminLines('ru.horeca.formats.title')" :key="index">
              <br v-if="index > 0">
              {{ line }}
            </template>
          </h2>
          <p class="mt-6 max-w-md text-body-large font-medium text-subtle">
            {{ adminText('ru.horeca.formats.description') }}
          </p>
        </div>

        <dl class="grid gap-12 sm:gap-16 nav:col-span-7">
          <div>
            <dt class="font-display text-h3 text-brand uppercase">{{ adminText('ru.horeca.formats.kegs-title') }}</dt>
            <dd class="mt-6 max-w-xl text-body-large font-medium text-subtle">
              {{ adminText('ru.horeca.formats.kegs-description') }}
            </dd>
          </div>
          <div>
            <dt class="font-display text-h3 text-brand uppercase">{{ adminText('ru.horeca.formats.pet-title') }}</dt>
            <dd class="mt-6 max-w-xl text-body-large font-medium text-subtle">
              {{ adminText('ru.horeca.formats.pet-description') }}
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="relative isolate overflow-hidden bg-panel py-20 text-surface sm:py-24 wide:py-28" aria-labelledby="horeca-delivery-title">
      <SiteImage
        :src="deliveryHorseCartUrl"
        alt=""
        aria-hidden="true"
        decoding="async"
        width="1776"
        height="888"
        class="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-right nav:object-center"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 bg-linear-to-l from-transparent from-15% via-black/60 via-45% to-black/60"
      />
      <div class="site-container relative">
        <h2 id="horeca-delivery-title" class="font-display text-h2 break-words hyphens-auto uppercase">
          <template v-for="(line, index) in adminLines('ru.horeca.delivery.title')" :key="index">
            <br v-if="index > 0">
            {{ line }}
          </template>
        </h2>
        <p class="mt-6 max-w-2xl text-body-large font-medium text-surface/75">
          {{ adminText('ru.horeca.delivery.description') }}
        </p>

        <ul class="mt-12 grid gap-4 sm:mt-16 site-grid">
          <InfoCard
            class="shadow-2xl/10 nav:col-span-4"
            :title="adminText('ru.horeca.delivery.local-title')"
            :text="adminText('ru.horeca.delivery.local-description')"
            variant="distribution"
            compact
          />
          <InfoCard
            class="shadow-2xl/10 nav:col-span-4"
            :title="adminText('ru.horeca.delivery.regions-title')"
            :text="adminText('ru.horeca.delivery.regions-description')"
            variant="distribution"
            compact
          />
        </ul>
      </div>
    </section>

    <ContactActionSection
      title-id="horeca-start-title"
      :title="adminText('ru.horeca.contact.title')"
      :href="sitePath('/kontakty/')"
      :action-label="adminText('ru.horeca.contact.action-label')"
      :action-title="adminText('ru.horeca.contact.action-title')"
    >
      <p>
        {{ adminText('ru.horeca.contact.inquiry') }}
      </p>
      <p>
        {{ adminText('ru.horeca.contact.tasting') }}
      </p>
    </ContactActionSection>
  </div>
</template>

<style scoped>
.horeca-assortment {
  overflow: visible;
  z-index: 1;
}
</style>
