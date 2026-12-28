<!-- Секция обращения в отдел оптовых поставок. -->
<script setup>
import { adminImage, adminText } from '../utils/admin-content.js'
import SiteImage from './site-image.vue'
import SectionLink from './SectionLink.vue'
import { sitePath } from '../utils/site-path'

defineProps({
  headingId: { type: String, required: true },
  title: { type: String, default: adminText('ru.shared.supply.title') },
  description: {
    type: String,
    default: adminText('ru.shared.supply.description'),
  },
  href: { type: String, default: () => sitePath('/kontakty/') },
  label: { type: String, default: adminText('ru.shared.supply.label') },
})

const image = adminImage('image.shared.supply.cover')
</script>

<template>
  <SectionLink data-content-group="supply"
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
      <span v-if="image.alt" class="sr-only" role="img" :aria-label="image.alt" />
    </template>
    <template #illustration>
      <SiteImage v-bind="image" decoding="async" class="block h-auto w-full" />
    </template>
  </SectionLink>
</template>
