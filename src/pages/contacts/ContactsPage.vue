<!-- Страница контактов с данными отделов и картой проезда. -->
<script setup>
import { adminImage, adminLines, adminText } from '../../utils/admin-content.js'
import contactsHeroImageUrl from '../../assets/heroes/contacts/hero.png'
import contactsHeroMiddleUrlSource from '../../assets/heroes/contacts/middle.png'
import contactsDividerUrlSource from '../../assets/heroes/contacts/divider.png'
import BaseButton from '../../components/BaseButton.vue'
import BrandedMap from '../../components/branded-map.vue'
import ContactInfoCard from './ContactInfoCard.vue'
import PageHero from '../../components/PageHero.vue'
import HeroDivider from '../../components/HeroDivider.vue'
import ActionTile from '../../components/ActionTile.vue'
import { contacts } from '../../data/contacts.js'
import { sitePath } from '../../utils/site-path'

function departmentContent(id, department) {
  const key = `ru.contacts.departments.${id}`
  return {
    ...department,
    label: adminText(`${key}.label`, department.label),
    title: adminText(`${key}.title`, department.title),
    hours: adminText(`${key}.hours`, department.hours),
  }
}

const general = departmentContent('general', contacts.general)
const sales = {
  ...departmentContent('sales', contacts.sales),
  additionalContact: {
    ...contacts.sales.additionalContact,
    name: adminText('ru.contacts.departments.sales.manager', contacts.sales.additionalContact.name),
  },
}
const address = adminText('ru.contacts.address.street', contacts.address)
const routeUrl =
  address === contacts.address
    ? contacts.routeUrl
    : `https://yandex.ru/maps/?mode=routes&rtext=~${encodeURIComponent(address)}&rtt=auto`

const contactsHeroMiddleUrl = adminImage('image.contacts.hero.middle', contactsHeroMiddleUrlSource)
const contactsDividerUrl = adminImage('image.contacts.hero.divider', contactsDividerUrlSource)

const titleLines = adminLines('ru.contacts.hero.title')
const descriptionLines = adminLines('ru.contacts.hero.description')
const coverImage = adminImage('image.contacts.hero.cover', contactsHeroImageUrl)

const contactsHeroLayers = {
  background: {
    src: coverImage,
    className: 'absolute inset-0 size-full object-cover object-center',
    alt: 'Иллюстрация кирпичного промышленного здания у воды',
  },
  middle: {
    src: contactsHeroMiddleUrl,
    className: 'absolute left-0 h-auto w-[82vw] sm:w-[55vw] wide:w-[44vw]',
    alt: 'Рабочие загружают бочки в деревянную повозку у завода',
  },
}

const contactsHeroLayout = {
  mobile: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, scale: 3, x: -500, y: -200, constraints: { horizontal: 'left', vertical: 'bottom' } },
  },
  tablet: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, scale: 3, x: -600, y: -300, constraints: { horizontal: 'left', vertical: 'bottom' } },
  },
  desktop: {
    background: { enabled: true, scale: 1, x: 0, y: 0 },
    middle: { enabled: true, scale: 1.5, x: -100, y: -200, constraints: { horizontal: 'left', vertical: 'bottom' } },
  },
}
</script>

<template>
  <div>
    <PageHero
      class="contacts-hero"
      title-id="contacts-title"
      :layers="contactsHeroLayers"
      :layer-layout="contactsHeroLayout"
      layer-entrance="split-slide"
      animate-copy
    >
      <template #title>
        <template v-for="(line, index) in titleLines" :key="index"> <br v-if="index > 0" />{{ line }} </template>
      </template>
      <span v-for="(line, index) in descriptionLines" :key="index" class="wide:block wide:whitespace-nowrap"
        >{{ line }}{{ index < descriptionLines.length - 1 ? ' ' : '' }}</span
      >
    </PageHero>

    <HeroDivider :image-url="contactsDividerUrl" />

    <section
      class="section-decorated bg-panel pt-20 pb-20 text-foreground sm:pt-24 sm:pb-24 wide:pt-40 wide:pb-28"
      aria-labelledby="contacts-details-title"
    >
      <div class="site-container">
        <div class="grid items-end gap-6 site-grid nav:gap-8">
          <h2
            id="contacts-details-title"
            class="font-display text-h2 wrap-break-word hyphens-auto uppercase nav:col-span-8"
          >
            {{ adminText('ru.contacts.departments.title') }}
          </h2>
          <p class="max-w-md text-body-large font-medium text-subtle nav:col-span-4">
            {{ adminText('ru.contacts.departments.description') }}
          </p>
        </div>

        <div class="mt-12 grid gap-4 sm:mt-16 site-grid">
          <ContactInfoCard class="nav:col-span-6" v-bind="general" />
          <ContactInfoCard class="nav:col-span-6" v-bind="sales" />
        </div>
      </div>
    </section>

    <section class="bg-surface py-20 text-foreground sm:py-24 wide:py-28" aria-labelledby="contacts-address-title">
      <div class="site-container">
        <div class="grid gap-12 site-grid nav:gap-10">
          <div class="nav:col-span-5">
            <h2 id="contacts-address-title" class="font-display text-h2 wrap-break-word hyphens-auto uppercase">
              {{ adminText('ru.contacts.address.title') }}
            </h2>
            <address class="mt-6 max-w-3xl text-body-large font-bold not-italic">{{ address }}</address>
            <p class="mt-6 max-w-2xl text-body font-medium text-subtle">
              {{ adminText('ru.contacts.address.directions') }}
            </p>
            <BaseButton
              class="mt-10 inline-flex items-center justify-center"
              :href="routeUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ adminText('ru.contacts.address.route-link') }}
            </BaseButton>
          </div>
          <BrandedMap
            class="nav:col-span-7"
            :embed-url="contacts.mapEmbedUrl"
            :title="adminText('ru.contacts.address.map-title', contacts.mapTitle)"
            :marker-url="contacts.addressMapUrl"
          />
        </div>
      </div>
    </section>

    <section class="bg-foreground py-20 text-surface sm:py-24 wide:py-28" aria-labelledby="contacts-catalog-title">
      <div class="site-container">
        <div class="grid items-end gap-6 site-grid nav:gap-8">
          <h2 id="contacts-catalog-title" class="font-display text-h2 uppercase nav:col-span-7">
            {{ adminText('ru.contacts.catalog.title') }}
          </h2>
          <p class="max-w-md text-body-large font-medium text-surface/75 nav:col-span-5">
            {{ adminText('ru.contacts.catalog.description') }}
          </p>
        </div>
        <div class="mt-12 grid gap-4 sm:mt-16 site-grid">
          <ActionTile
            class="nav:col-span-6"
            :href="sitePath('/katalog/?packaging=kegs#assortment')"
            :label="adminText('ru.contacts.catalog.kegs-label')"
            :title="adminText('ru.contacts.catalog.kegs-title')"
            compact
          />
          <ActionTile
            class="nav:col-span-6"
            :href="sitePath('/katalog/?packaging=packaged#assortment')"
            :label="adminText('ru.contacts.catalog.packaged-label')"
            :title="adminText('ru.contacts.catalog.packaged-title')"
            tone="surface"
            compact
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contacts-hero :deep(.hero-overlay-bottom),
.contacts-hero :deep(.hero-overlay-center) {
  transform: scaleX(-1);
}

.contacts-hero :deep(.site-container > .flex) {
  align-items: flex-end;
  text-align: right;
}
</style>
