/**
 * Временные иллюстрации (Unsplash, WebP). Скриншоты продукта: положить в
 * `client/public/images/landing/*.webp` и заменить пути тут или в секциях.
 * Фиксированные id фото — стабильные URL для кэширования.
 */
const q = "80";

export const photos = {
  heroFamily:
    `https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1400&h=1050&fit=crop&fm=webp&q=${q}`,
  heroParentPhone:
    `https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=1200&fit=crop&fm=webp&q=${q}`,
  familySofa:
    `https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=800&fit=crop&fm=webp&q=${q}`,
  screenTime:
    `https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=1000&fit=crop&fm=webp&q=${q}`,
  geoMap:
    `https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop&fm=webp&q=${q}`,
  lockDevice:
    `https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=1000&h=800&fit=crop&fm=webp&q=${q}`,
  childReading:
    `https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&h=800&fit=crop&fm=webp&q=${q}`,
  iphonesHands:
    `https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&h=700&fit=crop&fm=webp&q=${q}`,
} as const;
