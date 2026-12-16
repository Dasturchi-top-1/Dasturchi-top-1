# BLIP GROUP

BLIP GROUP — bir nechta AI modelni bitta savol ustida hamkorlikda ishlatish uchun modul.

## Ishlash oqimi
1. Serverdan mavjud OpenRouter modellarini olish.
2. Foydalanuvchi kamida ikkita model tanlaydi.
3. Server tanlangan modellardan mustaqil javoblar oladi.
4. Black AI javoblarni tahlil qilib yakuniy xulosa tayyorlaydi.

## Papkalar
- `index.html` — asosiy sahifa.
- `group.css` — interfeys dizayni.
- `group.js` — UI va holat boshqaruvi.
- `core/orchestrator.js` — backend bilan xavfsiz so‘rov.
- `models/catalog.schema.json` — model ro‘yxati formati.
- `black-ai/` — yakuniy sintez qoidalari.
- `API-CONTRACT.md` — backend endpoint kelishuvi.

## Hozirgi bosqich
Frontend skeleti va API kontrakti tayyorlanmoqda. Backend endpointlari hali mavjud emas; shu sababli haqiqiy AI so‘rovlari hozircha ishlamaydi.

## Xavfsizlik
OpenRouter kalitini brauzerga joylamang. Kalit faqat Render server muhit o‘zgaruvchisida saqlanishi kerak.