<!-- Карточка сорта с изображением бокала, описанием и текстовыми характеристиками. -->
<script setup>
import { computed } from 'vue'
import SiteImage from '../../components/site-image.vue'
import { catalogCategories } from '../../data/catalog.js'

const props = defineProps({
  item: { type: Object, required: true },
})

// Берём бокал сорта из полного каталога, независимо от фильтра упаковки.
const glass = computed(() =>
  catalogCategories
    .flatMap((category) => category.items)
    .find((item) => item.name === props.item.name)
    ?.variants.find((variant) => variant.volume === '30 л'),
)
const attributes = computed(() =>
  (props.item.variants[0]?.details ?? props.item.details ?? '')
    .split(',')
    .map((detail) => detail.trim())
    .filter(Boolean)
    .map((label) => label.charAt(0).toUpperCase() + label.slice(1)),
)
const displayName = computed(() =>
  props.item.name.replace(/^(?:Сидр|Медовуха|Пуаре)\s+/u, ''),
)
</script>

<template>
  <li
    class="relative isolate flex min-h-80 flex-col overflow-hidden rounded-3xl bg-surface p-6 sm:p-8"
  >
    <svg
      class="pointer-events-none absolute -top-3 -right-3 -z-1 w-56 text-brand opacity-[0.1]"
      viewBox="0 0 160 200"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 25C49 9 103 6 129 31c29 28 11 70 18 106 3 19 10 38 16 53"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M38 16C25 18 16 13 8 5c12-3 25 0 30 11Zm25-3c-8 13-21 20-39 19 9-11 24-19 39-19Zm25 0C71 9 66 2 62-8c17 1 25 7 26 21Zm25 8c-18 7-34 5-47-3 18-6 34-6 47 3Zm16 10c-6-17-1-29 8-41 7 17 4 31-8 41Zm13 25c-17-1-31-11-39-27 18 2 33 12 39 27Zm2 25c2-17 12-28 29-35-3 17-13 30-29 35Zm0 24c-16-4-27-18-31-35 17 6 28 18 31 35Zm3 32c2-18 10-30 26-39 0 18-9 32-26 39Zm6 23c-17-5-28-17-33-36 18 7 30 19 33 36Z"
        fill="currentColor"
      />
    </svg>
    <span
      v-if="item.popular"
      class="absolute top-6 right-6 z-10 rounded-full bg-brand px-3 py-2 text-caption font-extrabold tracking-wide text-surface uppercase sm:top-8 sm:right-8"
    >
      Популярное
    </span>
    <div class="relative h-64 w-full">
      <SiteImage
        v-if="glass?.image"
        class="h-full w-full object-contain"
        :src="glass.image"
        :alt="`Бокал: ${item.name}`"
      />
      <div
        v-else
        class="flex h-full items-center justify-center text-body text-subtle"
      >
        Фото пока нет
      </div>
    </div>
    <div class="mt-auto pt-8">
      <h3 class="wrap-break-word font-display text-h4 hyphens-auto uppercase">
        {{ displayName }}
      </h3>
      <p class="mt-6 text-body font-medium text-subtle">
        {{ item.description }}
      </p>
    </div>
    <dl
      class="mt-10 rounded-2xl bg-brand/5 px-4 text-body sm:px-6"
      :aria-label="`Характеристики: ${item.name}`"
    >
      <div
        class="flex items-baseline justify-between gap-4 border-b border-brand/10 py-4"
      >
        <dt class="text-subtle">Крепость</dt>
        <dd class="font-display text-h4">4,9%</dd>
      </div>
      <div v-if="attributes.length" class="py-4">
        <dt class="sr-only">Особенности</dt>
        <dd class="font-medium">{{ attributes.join(', ') }}</dd>
      </div>
    </dl>
  </li>
</template>
