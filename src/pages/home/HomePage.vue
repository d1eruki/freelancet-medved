<!-- Главная страница с первым экраном, слайдером продукции и секцией о компании. -->
<script setup>
import SiteImage from '../../components/site-image.vue'
import HomeHeroSection from './HomeHeroSection.vue'
import HomeProductsSection from './HomeProductsSection.vue'
import HomeAboutSection from './HomeAboutSection.vue'
import hopPaddleDivider from '../../assets/heroes/home/hop-paddle-divider.png?responsive'
</script>

<template>
  <HomeHeroSection />
  <div
    class="pointer-events-none relative z-10 h-0"
    aria-hidden="true"
  >
    <SiteImage
      width="2172"
      height="724"
      class="home-product-divider absolute top-0 left-0 h-auto w-full max-w-none"
      :src="hopPaddleDivider.src"
      :srcset="hopPaddleDivider.srcset"
      sizes="100vw"
      alt=""
      decoding="async"
    />
  </div>
  <HomeProductsSection />
  <HomeAboutSection />
</template>

<style scoped>
.home-product-divider {
  /* Центр рисунка, с учётом прозрачных полей исходного PNG. */
  transform: translateY(-51%);
}

</style>
