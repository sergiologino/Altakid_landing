import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import {
  APP_RUSTORE_URL,
  APP_VERSIONS_URL,
  DEVELOPER_NAME,
  PARENTAL_CONTROL_REVIEW_PATH,
  PRIVACY_POLICY_URL,
  SUPPORT_EMAIL,
  WEB_PARENT_APP_URL,
} from "@/lib/links";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <Shield className="w-6 h-6 text-fuchsia-400" />
              <span className="text-2xl font-bold font-heading">AltaKid</span>
            </div>
            <p className="max-w-md text-zinc-400 leading-relaxed">
              Родительский контроль: детский клиент на Android, кабинет родителя — в приложении на Android или в браузере на iPhone (web.altakid.ru).
            </p>
            <p className="mt-4 text-sm">{DEVELOPER_NAME} · <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4">{SUPPORT_EMAIL}</a></p>
          </div>

          <div>
            <h2 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Разделы</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/funkcii" className="hover:text-white transition-colors">
                  Возможности
                </Link>
              </li>
              <li>
                <Link to="/kak-eto-rabotaet" className="hover:text-white transition-colors">
                  Как это работает
                </Link>
              </li>
              <li>
                <Link to="/dlya-iphone" className="hover:text-white transition-colors">
                  Веб для iPhone
                </Link>
              </li>
              <li>
                <Link to="/#tarify" className="hover:text-white transition-colors">
                  Тарифы
                </Link>
              </li>
              <li>
                <Link to={PARENTAL_CONTROL_REVIEW_PATH} className="hover:text-white transition-colors">
                  Сравнение приложений
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Скачать и войти</h2>
            <ul className="space-y-3">
              <li>
                <a href={APP_RUSTORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  RuStore
                </a>
              </li>
              <li>
                <a href={WEB_PARENT_APP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Веб-кабинет
                </a>
              </li>
              <li><a href={APP_VERSIONS_URL} className="hover:text-white transition-colors">История версий</a></li>
              <li><a href={PRIVACY_POLICY_URL} className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <p>© 2026 AltaKid. Все права защищены.</p>
          <p>Сделано для семей в России</p>
        </div>
      </div>
    </footer>
  );
}
