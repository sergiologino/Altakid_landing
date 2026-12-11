import { PhoneOff, VideoOff, Volume2, VolumeX } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageLightbox } from "@/components/ImageLightbox";
import { appScreens } from "@/lib/appScreens";

const communication = [
  { title: "Звонки с номеров вне контактов", status: "Фильтр включён", icon: PhoneOff },
  { title: "Ролики в каналах MAX", status: "Фильтр включён", icon: VideoOff },
];

export function FamilyControls() {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
      <article className="rounded-3xl border border-primary/15 bg-violet-50 p-6 shadow-sm sm:p-8 md:col-span-2">
        <h3 className="text-2xl font-heading font-bold text-foreground">Управляйте громкостью звонка на телефоне ребёнка</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-8">
          <p className="flex gap-3 leading-relaxed text-muted-foreground">
            <Volume2 className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <span><strong className="text-foreground">После уроков.</strong> Если ребёнок забыл вернуть звук, включите громкость звонка на максимум в AltaKid и позвоните как обычно.</span>
          </p>
          <p className="flex gap-3 leading-relaxed text-muted-foreground">
            <VolumeX className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <span><strong className="text-foreground">Перед уроком.</strong> Проверьте громкость звонка в карточке устройства и при необходимости переведите телефон в беззвучный режим.</span>
          </p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Нужна связь с детским Android. На некоторых устройствах потребуется разрешение в разделе «Помощь». Режим «Не беспокоить» может помешать включению звука.</p>
        <Link to="/funkcii/geolokatsiya" className="mt-3 inline-block font-semibold text-primary hover:underline">
          Как проверить и изменить громкость
        </Link>
      </article>
      <article className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-heading font-bold text-foreground">Блокировка телефона по расписанию</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Задайте до 10 режимов на ребёнка в веб-кабинете. Выберите дни и часы для уроков, сна или семейного ужина.
            В кабинете видно, получил ли телефон новые настройки. После синхронизации расписание работает и без интернета.
          </p>
          <Link to="/funkcii/raspisanie-blokirovki" className="mt-3 inline-block font-semibold text-primary hover:underline">
            Как настроить расписание
          </Link>
        </div>
        <div className="mt-auto border-t border-primary/10 bg-gradient-to-br from-violet-50 to-indigo-100/70 p-4 sm:p-6">
          <div className="mx-auto grid max-w-xs grid-cols-2 gap-3 sm:gap-4">
            {[
              { screen: appScreens.parentSchedule, label: "Настройка расписания" },
              { screen: appScreens.childLocked, label: "Экран ребёнка" },
            ].map(({ screen, label }) => (
              <figure key={screen.src}>
                <ImageLightbox
                  src={screen.src}
                  alt={screen.alt}
                  className="w-full overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm"
                  imgClassName="aspect-[7/15] w-full object-contain"
                />
                <figcaption className="mt-2 text-center text-xs font-medium text-muted-foreground">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </article>

      <article className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-heading font-bold text-foreground">Настройки звонков и MAX</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            В профиле ребёнка можно разрешить MAX при блокировке и включить фильтр входящих с номеров вне контактов.
            Для фильтра звонков нужно выдать разрешение на совместимом Android-устройстве.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Фильтр роликов в MAX экспериментальный: некоторые видео могут открываться.
          </p>
        </div>
        <figure className="mt-auto border-t border-primary/10 bg-gradient-to-br from-violet-50 to-fuchsia-100/70 p-4 sm:p-6">
          <div className="rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
            <p className="mb-2 text-sm font-bold text-foreground">Настройки общения</p>
            <ul className="divide-y divide-border/70">
              {communication.map(({ title, status, icon: Icon }) => (
                <li key={title} className="flex items-center gap-3 py-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{status}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted-foreground">Пример настроек</figcaption>
        </figure>
      </article>
    </div>
  );
}
