import type { FeatureSlug } from "@/content/featureArticles";

/** Скриншоты приложения AltaKid в `public/images/landing/`. */

const b = "/images/landing";

export const appScreens = {
  childLocked: {
    src: `${b}/block.webp`,
    alt: "Экран заблокированного телефона с доступными звонками, сообщениями и учебными приложениями",
  },
  childBlockTimer: {
    src: `${b}/block_child_timer.webp`,
    alt: "Детский экран в режиме «Домашка» с обратным отсчётом до конца блокировки",
  },
  parentStatistics: {
    src: `${b}/statistics.webp`,
    alt: "Раздел «Статистика» с графиком экранного времени и списком приложений",
  },
  parentAppBlock: {
    src: `${b}/app-check.webp`,
    alt: "В разделе «Статистика» у TikTok стоит отметка «Заблокировано», а школьный дневник доступен",
  },
  parentRestrictions: {
    src: `${b}/restrictions.webp`,
    alt: "Раздел «Ограничения»: режим «Время сна» и настройка расстояния от экрана до глаз",
  },
  parentLocation: {
    src: `${b}/geo-locate.webp`,
    alt: "Раздел «Где ребёнок» с картой, статусом связи и зарядом телефона",
  },
  parentSchedule: {
    src: `${b}/schedule.webp`,
    alt: "Экран расписания блокировки с режимами для уроков и домашней работы",
  },
} as const;

/** Иллюстрация для страницы функции. */
export const featureScreenBySlug: Record<
  FeatureSlug,
  (typeof appScreens)[keyof typeof appScreens]
> = {
  "ekrannoe-vremya": appScreens.childBlockTimer,
  geolokatsiya: appScreens.parentLocation,
  "blokirovka-prilozhenij": appScreens.parentAppBlock,
  "raspisanie-blokirovki": appScreens.parentSchedule,
  "zaschita-zreniya": appScreens.parentRestrictions,
};
