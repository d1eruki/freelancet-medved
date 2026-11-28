import meadCardImageUrl from '../assets/products/category-glasses/mead-glass.png'
import ciderCardImageUrl from '../assets/products/category-glasses/cider-glass.png'
import perryCardImageUrl from '../assets/products/category-glasses/perry-glass.png'
import meadCategoryCardUrl from '../assets/products/mead/mead-category-glass.png'
import ciderCategoryCardUrl from '../assets/products/cider/cider-category-glass.png'
import perryCategoryCardUrl from '../assets/products/perry/perry-category-glass.png'
import categoryHeroBackgroundUrl from '../assets/heroes/drink-category/background.png'
import categoryHeroDecorationUrl from '../assets/heroes/drink-category/side-ingredients.png'

const categoryHeroArtwork = {
  heroBackground: categoryHeroBackgroundUrl,
  heroDecoration: categoryHeroDecorationUrl,
}

export const catalogCategoryDefinitions = [
  {
    slug: 'medovuha',
    ...categoryHeroArtwork,
    name: 'Медовуха',
    tagline: 'Фрукты, ягоды и пряности',
    description:
      'Девять сортов медовухи: светлая и тёмная медовуха, фруктовые и ягодные вкусы.',
    heroDescription: [
      'Мягкий вкус, ',
      'сочные фруктовые ноты ',
      'и яркий аромат пряностей.',
    ],
    introduction:
      'В линейке — «Мэрион» Берри, манго, лесные ягоды, облепиха, слива, чёрная смородина, светлая, тёмная и вишнёвая медовуха.',
    image: meadCardImageUrl,
    cardImage: meadCategoryCardUrl,
    imageAlt: 'Бокал медовухи',
    products: [
      { id: 'light-mead' },
      { id: 'dark-mead' },
      { id: 'berry-mead', enabled: false },
      { id: 'mango-mead', enabled: false },
      { id: 'cranberry-mead', enabled: false },
      { id: 'forest-berries-mead' },
      { id: 'sea-buckthorn-mead' },
      { id: 'plum-mead' },
      { id: 'blackcurrant-mead', enabled: false },
      { id: 'cherry-mead' },
    ],
  },
  {
    slug: 'sidr',
    ...categoryHeroArtwork,
    name: 'Сидр',
    tagline: 'Свежесть спелых яблок',
    description: 'Пять сортов сидра: сухой, полусухие и полусладкие.',
    heroDescription: [
      'Яблочная свежесть, ',
      'приятная кислинка ',
      'и выразительный фруктовый вкус.',
    ],
    introduction:
      'В линейке — «Хмеляр», «Вудсток», «Ветка Антоновки», вишневый и классический полусухой «Валентайн».',
    image: ciderCardImageUrl,
    cardImage: ciderCategoryCardUrl,
    imageAlt: 'Бокал яблочного сидра',
    products: [
      { id: 'hop-cider' },
      { id: 'woodstock-cider' },
      { id: 'valentine-cider' },
      { id: 'cherry-cider' },
      { id: 'antonovka-cider' },
    ],
  },
  {
    slug: 'puare',
    ...categoryHeroArtwork,
    name: 'Пуаре',
    tagline: 'Тонкий вкус груши',
    description: 'Пуаре «Мистер Вильямс» из сока прямого отжима спелых груш.',
    heroDescription: [
      'Мягкий вкус спелой груши ',
      'дополняют лёгкая свежесть ',
      'и деликатная терпкость.',
    ],
    introduction:
      'Традиционный неосветлённый и нефильтрованный полусухой пуаре с нотами лемонграсса.',
    image: perryCardImageUrl,
    cardImage: perryCategoryCardUrl,
    imageAlt: 'Бокал грушевого пуаре',
    products: [{ id: 'pear-perry' }],
  },
]
