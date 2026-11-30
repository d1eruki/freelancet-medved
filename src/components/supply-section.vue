<!-- Секция обращения в отдел оптовых поставок. -->
<script setup>
import { adminImage, adminText } from '../utils/admin-content.js'
import SiteImage from './site-image.vue'
import SectionLink from './SectionLink.vue'
import { sitePath } from '../utils/site-path'
import deliveryHorseCartUrl from '../assets/horeca/delivery-horse-cart-catalog.png'

defineProps({
  headingId: { type: String, required: true },
  title: { type: String, default: adminText('ru.shared.supply.title') },
  description: {
    type: String,
    default: adminText('ru.shared.supply.description'),
  },
  href: { type: String, default: () => sitePath('/kontakty/') },
  label: { type: String, default: adminText('ru.shared.supply.label') },
  imageUrl: { type: String, default: adminImage('image.shared.supply.cover', deliveryHorseCartUrl) },
})
</script>

<template>
  <SectionLink
    :heading-id="headingId"
    :title="title.replaceAll('\n', ' ')"
    :description="description.replaceAll('\n', ' ')"
    :href="href"
    :label="label"
    background="foreground"
    button-below
  >
    <template #title>
      <span v-for="(line, index) in title.split('\n')" :key="index" class="block">{{ line }}</span>
    </template>
    <template #description>
      <span v-for="(line, index) in description.split('\n')" :key="index" class="nav:block">{{ `${line} ` }}</span>
    </template>
    <template #illustration>
      <SiteImage
        :src="imageUrl"
        alt=""
        decoding="async"
        class="block h-auto w-full"
      />
    </template>
  </SectionLink>
</template>
