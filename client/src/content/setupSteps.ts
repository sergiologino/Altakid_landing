import { Download, QrCode, UserPlus, UserRound } from "lucide-react";

export const setupSteps = [
  {
    icon: UserPlus,
    title: "Зарегистрируйтесь как родитель",
    text: "Откройте AltaKid на своём Android или зайдите в веб-кабинет web.altakid.ru. Из личных данных для регистрации нужна только электронная почта.",
    color: "bg-violet-600",
  },
  {
    icon: Download,
    title: "Установите приложение ребёнку",
    text: "Скачайте AltaKid из RuStore на Android ребёнка и выдайте разрешения по подсказкам приложения.",
    color: "bg-sky-600",
  },
  {
    icon: QrCode,
    title: "Привяжите телефон по QR-коду",
    text: "Откройте QR-код в родительском приложении или веб-кабинете и отсканируйте его с телефона ребёнка.",
    color: "bg-emerald-600",
  },
  {
    icon: UserRound,
    title: "Настройте профиль ребёнка",
    text: "Укажите имя или псевдоним. По желанию добавьте аватар. Для профиля достаточно этих настроек.",
    color: "bg-fuchsia-600",
  },
];
