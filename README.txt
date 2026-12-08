Ryze store demo — копия amboras-creator-demo.vercel.app с заменой бренда Amboras → Ryze.
Статический сайт (Next.js export-like). Деплой: Vercel → New Project → загрузить эту папку (Framework: Other, без build). vercel.json внутри уже настроен:
  /            → /v2/home
  /api/website-previews → заглушка {"state":"unavailable"}
Экраны: /v2/home (чат агента), /v2/research, /v2/ab-testing, /v2/online-store/themes, /v2/integrations, /v2/analytics и остальные пункты меню.
Управление демо (панель Creator guide сверху): New chat · Fill entire chat · Product & steps (выбор сценария и товара) · Enter Chat · Filming mode (клавиша G прячет панель).
Магазин SOWN и прочие витрины грузятся во фрейме с amboras-store-kits.vercel.app (внешний хост, без надписи Amboras на экране).
