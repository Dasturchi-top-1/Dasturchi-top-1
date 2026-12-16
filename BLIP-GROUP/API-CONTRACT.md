# BLIP GROUP API contract

Backend bazasi: Render'dagi BLIP Flask backend. OpenRouter kaliti faqat server muhit o‘zgaruvchisida saqlanadi.

## GET /api/blip-group/models

Javob:
```json
{
  "models": [
    { "id": "provider/model-id", "name": "Model nomi", "icon": "AI", "free": true }
  ]
}
```

Model identifikatorlari serverdan keladi; frontend ularni o‘zi taxmin qilmaydi. Bepul model mavjudligi va limitlari o‘zgarishi mumkin.

## POST /api/blip-group/run

So‘rov:
```json
{
  "question": "Foydalanuvchi savoli",
  "model_ids": ["provider/model-a", "provider/model-b"]
}
```

Javob:
```json
{
  "answers": [
    { "model": "provider/model-a", "name": "Model A", "answer": "..." },
    { "model": "provider/model-b", "name": "Model B", "answer": "..." }
  ],
  "conclusion": "Black AI yakuniy xulosasi"
}
```

## Server talablari
- OpenRouter API kaliti hech qachon HTML yoki JavaScript ichiga yozilmaydi.
- Server model ID'larini ruxsat etilgan ro‘yxat bilan tekshiradi.
- Savol uzunligi, model soni, timeout va foydalanish limiti tekshiriladi.
- Xatolar kalit yoki maxfiy server ma'lumotlarini oshkor qilmaydi.
- Javoblar xavfsizlik va format tekshiruvidan o‘tkaziladi.

Ushbu kontrakt hozircha kelishilgan interfeys; endpointlar hali backendda yaratilmagan.