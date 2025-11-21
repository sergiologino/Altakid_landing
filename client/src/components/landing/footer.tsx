import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <Shield className="w-6 h-6" />
              <span className="text-2xl font-bold font-heading">AltaKid</span>
            </div>
            <p className="max-w-sm text-gray-400">
              Современное решение для родительского контроля. Мы помогаем детям безопасно исследовать цифровой мир, а родителям — сохранять спокойствие.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Продукт</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Возможности</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Тарифы</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Скачать</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Для школ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Поддержка</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Помощь</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Условия использования</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2025 AltaKid. Все права защищены.</p>
          <p>Сделано с любовью для родителей России ❤️</p>
        </div>
      </div>
    </footer>
  );
}
