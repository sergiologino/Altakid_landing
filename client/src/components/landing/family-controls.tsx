import { CalendarDays, CircleCheck, Moon, PhoneOff, School, VideoOff } from "lucide-react";

const schedule = [
  { title: "Время учёбы", time: "Будни · 08:30–14:00", icon: School },
  { title: "Время сна", time: "Каждый день · 21:30–07:00", icon: Moon },
];

const communication = [
  { title: "Звонки с номеров вне контактов", status: "Фильтр включён", icon: PhoneOff },
  { title: "Ролики в каналах MAX", status: "Фильтр включён", icon: VideoOff },
];

export function FamilyControls() {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
      <article className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-white shadow-sm">
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-heading font-bold text-foreground">Блокировка по расписанию</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Задайте до 10 режимов на ребёнка в веб-кабинете. Выберите дни и часы для уроков, сна или семейного ужина.
            В кабинете видно, получил ли телефон новые настройки. После синхронизации расписание работает и без интернета.
          </p>
        </div>
        <figure className="mt-auto border-t border-primary/10 bg-gradient-to-br from-violet-50 to-indigo-100/70 p-4 sm:p-6">
          <div className="rounded-2xl border border-primary/10 bg-white p-4 shadow-sm">
            <p className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
              <CalendarDays className="size-5 shrink-0 text-primary" aria-hidden /> Расписание
            </p>
            <ul className="divide-y divide-border/70">
              {schedule.map(({ title, time, icon: Icon }) => (
                <li key={title} className="flex items-center gap-3 py-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{time}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-800">
              <CircleCheck className="size-4 shrink-0" aria-hidden /> Получено детским устройством
            </p>
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted-foreground">Пример расписания</figcaption>
        </figure>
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
