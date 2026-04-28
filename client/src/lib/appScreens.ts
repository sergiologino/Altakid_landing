import type { FeatureSlug } from "@/content/featureArticles";

/** Скриншоты приложения AltaKid (WebP в `public/images/landing/`, см. `scripts/convert-app-screens.mjs`). */

const b = "/images/landing";

export const appScreens = {
  childLocked: {
    src: `${b}/screen-child-locked.webp`,
    alt: "Телефон ребёнка: экран «Телефон заблокирован» в AltaKid",
  },
  parentStatistics: {
    src: `${b}/screen-parent-statistics.webp`,
    alt: "Родительское приложение: статистика экрана, график по дням, список приложений",
  },
  parentRestrictions: {
    src: `${b}/screen-parent-restrictions.webp`,
    alt: "Ограничения: расстояние от экрана до глаз, блокировка при слишком близко, слайдер дистанции",
  },
  parentLocation: {
    src: `${b}/screen-parent-location.webp`,
    alt: "Где ребёнок: карта с меткой местоположения и обновлением",
  },
  parentUnlockModal: {
    src: `${b}/screen-parent-unlock-modal.webp`,
    alt: "Статистика: временная разблокировка телефона с выбором длительности",
  },
  visionPromo: {
    src: `${b}/screen-vision-promo.webp`,
    alt: "AltaKid: защита зрения — экран блокируется при слишком близком расстоянии, настройка дистанции",
  },
  /** Иллюстрация «Защита зрения» на странице /funkcii (родительский экран). */
  visionHub: {
    src: `${b}/screen-vision-hub.webp`,
    alt: "Родительское приложение AltaKid: ограничения и защита зрения",
  },
} as const;

/** Иллюстрация для страницы функции. */
export const featureScreenBySlug: Record<
  FeatureSlug,
  (typeof appScreens)[keyof typeof appScreens]
> = {
  "ekrannoe-vremya": appScreens.parentStatistics,
  geolokatsiya: appScreens.parentLocation,
  "blokirovka-prilozhenij": appScreens.childLocked,
  "zaschita-zreniya": appScreens.parentRestrictions,
};
