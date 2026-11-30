#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
BLIP MINI DARSLARI v1.0
Android / Pydroid 3 uchun AI dasturlash ustozining boshlang'ich versiyasi.

Birinchi ishga tushirish:
1) Pydroid 3 ga Android xotirasiga kirish ruxsatini bering.
2) Faylni /storage/emulated/0/Ai/ ichiga saqlang yoki istalgan joydan ishga tushiring.
3) Gemini API kalitini kiriting. Dastur uni /storage/emulated/0/.env fayliga saqlaydi.

DIQQAT: /storage/emulated/0 umumiy xotira. Bu yerdagi .env faylini boshqa ilovalar
ham o'qishi mumkin. Kalitni hech kimga yubormang va GitHub'ga joylamang.
"""

import os
import sys
import json
import csv
import getpass
import urllib.request
import urllib.error
from pathlib import Path
from datetime import datetime

# -------------------- SOZLAMALAR --------------------

STORAGE = Path("/storage/emulated/0")
ROOT = STORAGE / "Ai"
ENV_FILE = STORAGE / ".env"

LESSONS_DIR = ROOT / "Darslar"
HISTORY_DIR = ROOT / "Oquv_Tarixi"
PROJECTS_DIR = ROOT / "Loyihalar"
DOCS_DIR = ROOT / "Hujjatlar"
PROMPT_FILE = ROOT / "Gemini Prompt.txt"
PROGRESS_FILE = HISTORY_DIR / "progress.json"

# Model nomini .env ichidagi GEMINI_MODEL orqali o'zgartirish mumkin.
DEFAULT_MODEL = "gemini-3.8-flash"

LANGUAGES = {
    "1": ("Python", "Python"),
    "2": ("Java", "Java"),
    "3": ("JavaScript_HTML_CSS", "JavaScript, HTML va CSS"),
    "4": ("Kotlin", "Kotlin"),
    "5": ("Rust", "Rust"),
    "6": ("Go", "Go"),
    "7": ("PHP", "PHP"),
    "8": ("C", "C"),
    "9": ("C++", "C++"),
    "10": ("CSharp", "C#"),
    "11": ("TypeScript", "TypeScript"),
}

# -------------------- PAPKALAR VA ENV --------------------

def prepare_folders():
    """Kerakli papkalarni avtomatik yaratadi."""
    for folder in (ROOT, LESSONS_DIR, HISTORY_DIR, PROJECTS_DIR, DOCS_DIR):
        folder.mkdir(parents=True, exist_ok=True)

    for _, folder_name in LANGUAGES.values():
        (LESSONS_DIR / folder_name.replace("/", "_")).mkdir(
            parents=True, exist_ok=True
        )


def read_env():
    """Oddiy .env faylini o'qiydi."""
    values = {}
    if not ENV_FILE.exists():
        return values

    try:
        for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip().strip('"').strip("'")
    except OSError as exc:
        print(" .env faylini o'qib bo'lmadi:", exc)
    return values


def save_env(values):
    """Kalit va model sozlamalarini .env fayliga yozadi."""
    lines = [
        "# BLIP MINI DARSLARI sozlamalari",
        "GEMINI_API_KEY="YOUR_API_KEY"GEMINI_API_KEY", ""),
        "GEMINI_MODEL=" + values.get("GEMINI_MODEL", DEFAULT_MODEL),
    ]
    ENV_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")


def get_api_settings():
    values = read_env()
    api_key = values.get("GEMINI_API_KEY", "").strip()

    if not api_key:
        print("\nGemini API kaliti topilmadi.")
        print("Kalitni Google AI Studio'dan olgan bo'lishingiz kerak.")
        try:
            api_key = getpass.getpass("Gemini API kalitini kiriting: ").strip()
        except Exception:
            api_key = input("Gemini API kalitini kiriting: ").strip()

        if not api_key:
            print("Kalit kiritilmadi. Gemini funksiyalari ishlamaydi.")
            return None, DEFAULT_MODEL

        values["GEMINI_API_KEY"] = api_key
        values["GEMINI_MODEL"] = values.get("GEMINI_MODEL", DEFAULT_MODEL)
        try:
            save_env(values)
            print(".env fayli saqlandi:", ENV_FILE)
        except OSError as exc:
            print(".env faylini saqlab bo'lmadi:", exc)
            print("Android xotira ruxsatini tekshiring.")
            return None, DEFAULT_MODEL

    model = values.get("GEMINI_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL
    return api_key, model


# -------------------- GEMINI --------------------

def gemini_request(prompt, api_key, model):
    """Gemini REST API ga so'rov yuboradi. Qo'shimcha kutubxona talab qilmaydi."""
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        + model
        + ":generateContent"
    )
    payload = {
        "contents": [{
            "role": "user",
            "parts": [{"text": prompt}]
        }],
        "generationConfig": {
            "temperature": 0.65,
            "maxOutputTokens": 7000
        }
    }

    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=90) as response:
            result = json.loads(response.read().decode("utf-8"))
        candidates = result.get("candidates", [])
        if not candidates:
            raise RuntimeError("Gemini javob qaytarmadi. Model yoki API sozlamasini tekshiring.")
        parts = candidates[0].get("content", {}).get("parts", [])
        answer = "\n".join(
            part.get("text", "") for part in parts if part.get("text")
        ).strip()
        if not answer:
            raise RuntimeError("Gemini javobi bo'sh keldi.")
        return answer

    except urllib.error.HTTPError as exc:
        try:
            details = exc.read().decode("utf-8", errors="replace")
            data = json.loads(details)
            message = data.get("error", {}).get("message", "Noma'lum API xatosi")
        except Exception:
            message = "HTTP xatosi: " + str(exc.code)
        # Eski model yopilgan bo'lsa, yangi modelga avtomatik o'tish.
        if (
            model != "gemini-3.8-flash"
            and (
                "no longer available" in message.lower()
                or "not available to new users" in message.lower()
                or "model not found" in message.lower()
            )
        ):
            print("\nEski Gemini modeli mavjud emas. gemini-3.8-flash modeliga o'tilmoqda...")
            settings = read_env()
            settings["GEMINI_API_KEY"] = api_key
            settings["GEMINI_MODEL"] = "gemini-3.8-flash"
            try:
                save_env(settings)
                print(".env modeli yangilandi.")
            except OSError:
                print(".env yangilanmadi; yangi model shu urinishda ishlatiladi.")
            return gemini_request(prompt, api_key, "gemini-3.8-flash")

        raise RuntimeError(
            "Gemini API xatosi: " + message
            + "\nModel nomini va API kalitini tekshiring. Kalit ekranga chiqarilmadi."
        )
    except urllib.error.URLError as exc:
        raise RuntimeError("Internetga ulanib bo'lmadi: " + str(exc.reason))
    except TimeoutError:
        raise RuntimeError("Gemini javobi uchun vaqt tugadi. Qayta urinib ko'ring.")


def load_teacher_prompt():
    if PROMPT_FILE.exists():
        return PROMPT_FILE.read_text(encoding="utf-8")

    prompt = """SEN BLIP MINI DARSLARI dasturining sabrli va talabchan AI dasturlash ustozisan.

QOIDALAR:
- O'quvchi boshlang'ich darajadan boshlaydi.
- O'zbek tilida, sodda va bosqichma-bosqich tushuntir.
- Bir darsda faqat bitta asosiy yangi mavzuni o'rgat.
- Atamalarni izohla va kichik misollar ko'rsat.
- O'quvchiga tayyor javobni ko'chirishga majburlama; mustaqil bajarishga unda.
- Har dars oxirida aniq amaliy vazifa ber.
- Vazifa uchun kerakli fayl nomini ko'rsat.
- Oldingi natijalarga qarab keyingi darsni moslashtir.
- Noto'g'ri tushunchani muloyim, ammo aniq tuzat.
- Hech qachon API kaliti, parol yoki maxfiy ma'lumot so'rama.
- O'quvchi yuborgan kodni xavfsizlik nuqtayi nazaridan ko'rib chiq; noma'lum kodni ishga tushirishni talab qilma.
- Baholashda faqat kodning natijasini emas, tushunishni ham hisobga ol.

DARS FORMAT:
1. Dars nomi va maqsadi
2. Sodda tushuntirish
3. Misollar va ularning izohi
4. Terminalda bajarish uchun vazifa
5. Vazifani qaysi faylga yozish
6. O'zini tekshirish uchun savollar
"""
    PROMPT_FILE.write_text(prompt, encoding="utf-8")
    return prompt


def read_progress():
    if not PROGRESS_FILE.exists():
        return {"languages": {}, "created": datetime.now().isoformat(timespec="seconds")}
    try:
        return json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        print("O'quv tarixi fayli buzilgan. Yangi tarix boshlanadi.")
        return {"languages": {}}


def save_progress(progress):
    progress["updated"] = datetime.now().isoformat(timespec="seconds")
    PROGRESS_FILE.write_text(
        json.dumps(progress, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def language_progress(progress, key):
    return progress.setdefault("languages", {}).setdefault(
        key,
        {"last_lesson": 0, "scores": [], "strengths": [], "needs_review": []}
    )


# -------------------- DARSLAR --------------------

def make_lesson(language_key, language_name, api_key, model, progress):
    state = language_progress(progress, language_key)
    lesson_number = int(state.get("last_lesson", 0)) + 1
    folder = LESSONS_DIR / language_key
    folder.mkdir(parents=True, exist_ok=True)

    lesson_file = folder / f"{lesson_number}_Dars_Gemini.txt"
    answer_file = folder / f"{lesson_number}_Dars_Blip.txt"
    result_file = folder / f"{lesson_number}_Dars_Natija.txt"

    if lesson_file.exists():
        print("\nBu dars fayli oldin yaratilgan:")
        print(lesson_file)
        choice = input("Uni qayta yaratamizmi? (ha/yo'q): ").strip().lower()
        if choice not in ("ha", "h", "yes", "y"):
            print("Mavjud dars saqlab qolindi.")
            print("Vazifa fayli:", answer_file)
            return

    teacher_prompt = load_teacher_prompt()
    previous = {
        "last_lesson": state.get("last_lesson", 0),
        "scores": state.get("scores", [])[-5:],
        "strengths": state.get("strengths", []),
        "needs_review": state.get("needs_review", [])
    }

    prompt = f"""
{teacher_prompt}

HOZIRGI TOPSHIRIQ:
Dasturlash tili: {language_name}
Dars raqami: {lesson_number}
O'quvchi darajasi: boshlang'ich, lekin oldingi natijalarga qarab moslashtir.
O'quvchining oldingi holati:
{json.dumps(previous, ensure_ascii=False, indent=2)}

Faqat shu darsni tayyorla. Darsni o'zbek tilida yoz.
O'quvchi hali mavzuni biladi deb taxmin qilma. Amaliy vazifa aniq va bajarish mumkin bo'lsin.
Dars matnini to'g'ridan-to'g'ri TXT faylga saqlash uchun tayyor ko'rinishda ber.
"""

    print("\nGemini", language_name, "bo'yicha", lesson_number, "-darsni tayyorlamoqda...")
    print("Terminal vazifasi: AI ustozdan yangi dars va amaliy topshiriq so'rash.")
    try:
        lesson_text = gemini_request(prompt, api_key, model)
        lesson_file.write_text(
            f"BLIP MINI DARSLARI\n{language_name} — {lesson_number}-DARS\n"
            f"Yaratilgan vaqt: {datetime.now():%Y-%m-%d %H:%M}\n\n"
            + lesson_text,
            encoding="utf-8"
        )
        if not answer_file.exists():
            answer_file.write_text(
                f"BLIP MINI DARSLARI — O'QUVCHI JAVOBI\n"
                f"Til: {language_name}\nDars: {lesson_number}\n\n"
                "Javob va kodingizni shu faylga yozing.\n"
                "Agar kod bo'lsa, uni ``` belgilarisiz ham oddiy matn sifatida yozishingiz mumkin.\n\n",
                encoding="utf-8"
            )
        print("\nDars tayyor!")
        print("Dars fayli:", lesson_file)
        print("Vazifa fayli:", answer_file)
        print("\nTerminaldagi vazifa: darsni oching, o'rganing va javobingizni")
        print("1_Dars_Blip.txt fayliga yozib saqlang. So'ng menyudan tekshirtiring.")
        print("\n--- DARS BOSHI ---\n")
        print(lesson_text[:4500])
        if len(lesson_text) > 4500:
            print("\n... To'liq dars TXT faylida saqlandi.")
        print("\n--- DARS OXIRI ---")
    except Exception as exc:
        print("\nDars yaratilmadi:", exc)


def grade_lesson(language_key, language_name, api_key, model, progress):
    state = language_progress(progress, language_key)
    lesson_number = int(state.get("last_lesson", 0)) + 1
    folder = LESSONS_DIR / language_key
    lesson_file = folder / f"{lesson_number}_Dars_Gemini.txt"
    answer_file = folder / f"{lesson_number}_Dars_Blip.txt"
    result_file = folder / f"{lesson_number}_Dars_Natija.txt"

    if not lesson_file.exists():
        print("Avval shu til bo'yicha dars yarating.")
        return
    if not answer_file.exists():
        print("Javob fayli topilmadi:", answer_file)
        return

    answer = answer_file.read_text(encoding="utf-8").strip()
    if len(answer) < 20 or "Javob va kodingizni shu faylga yozing" in answer:
        print("Javob fayli hali to'ldirilmaganga o'xshaydi.")
        print("Faylni matn muharririda to'ldiring va qayta urinib ko'ring.")
        return

    lesson = lesson_file.read_text(encoding="utf-8")
    prompt = f"""
Sen BLIP MINI DARSLARI dasturining o'qituvchisisan.
O'quvchi {language_name} tilining {lesson_number}-darsini bajardi.

DARS:
{lesson[:18000]}

O'QUVCHI JAVOBI:
{answer[:18000]}

Vazifa:
- Javobni sinchiklab tekshir.
- Ishlamagan kodni ishga tushirdim deb da'vo qilma.
- Kodni faqat matn bo'yicha tahlil qil; bajarilmagan testlarni bajarildi deb yozma.
- To'g'ri joylarini ko'rsat.
- Har bir xatoni sodda o'zbek tilida tushuntir.
- Yaxshilash yo'lini va kichik tuzatilgan misolni ko'rsat.
- O'quvchi mavzuni tushungan-tushunmaganini bahola.
- Yakunda 100 ballik baho va batafsil izoh ber.
- Agar asosiy tushuncha noto'g'ri bo'lsa, keyingi darsga o'tishdan oldin takrorlash tavsiya qil.
- Maxfiy kalit yoki parolni so'rama.

JAVOB FORMATI:
1. Umumiy baho: __/100
2. Nimalar to'g'ri?
3. Xatolar va sabablari
4. Qanday tuzatish kerak?
5. Mavzuni tushunish darajasi
6. Keyingi qadam: davom etish yoki takrorlash
7. O'quvchiga qisqa rag'batlantiruvchi izoh
"""
    print("\nTerminal vazifasi: javob faylini Gemini'ga yuborish va baholash.")
    print("Gemini javobni tekshirmoqda...")
    try:
        result = gemini_request(prompt, api_key, model)
        result_file.write_text(
            f"BLIP MINI DARSLARI — NATIJA\n{language_name} — {lesson_number}-DARS\n"
            f"Tekshirilgan vaqt: {datetime.now():%Y-%m-%d %H:%M}\n\n"
            + result,
            encoding="utf-8"
        )

        # Dars tekshirildi. Keyingi raqamga o'tish uchun progress saqlanadi.
        state["last_lesson"] = lesson_number
        state.setdefault("history", []).append({
            "lesson": lesson_number,
            "result_file": str(result_file),
            "checked_at": datetime.now().isoformat(timespec="seconds")
        })
        save_progress(progress)

        print("\n--- GEMINI BAHOSI ---\n")
        print(result[:6000])
        if len(result) > 6000:
            print("\n... To'liq natija faylda saqlandi.")
        print("\nNatija fayli:", result_file)
    except Exception as exc:
        print("\nTekshirish amalga oshmadi:", exc)


def show_history(progress):
    print("\n=== O'QUV TARIXI ===")
    languages = progress.get("languages", {})
    if not languages:
        print("Hali darslar boshlanmagan.")
        return
    for key, state in languages.items():
        label = LANGUAGES.get(key, (key, key))[1]
        print(f"- {label}: tekshirilgan darslar: {state.get('last_lesson', 0)}")
        for score in state.get("scores", [])[-3:]:
            print("  Baho:", score)


# -------------------- FAYL YARATISH --------------------

def create_document_file():
    """Oddiy TXT/PY/HTML/CSS/JS/CSV hamda kutubxona bo'lsa DOCX/XLSX/PDF yaratadi."""
    print("\n=== FAYL YARATISH ===")
    print("1. TXT   2. PY    3. HTML   4. CSS")
    print("5. JS    6. CSV   7. DOCX   8. XLSX   9. PDF")
    choice = input("Formatni tanlang: ").strip()
    formats = {
        "1": ".txt", "2": ".py", "3": ".html", "4": ".css",
        "5": ".js", "6": ".csv", "7": ".docx", "8": ".xlsx", "9": ".pdf"
    }
    extension = formats.get(choice)
    if not extension:
        print("Noto'g'ri tanlov.")
        return

    filename = input("Fayl nomi (masalan, mening_ishim): ").strip()
    if not filename:
        print("Fayl nomi kiritilmadi.")
        return
    filename = Path(filename).name
    if not filename.endswith(extension):
        filename += extension
    target = DOCS_DIR / filename

    if target.exists():
        confirm = input("Fayl bor. Ustidan yozilsinmi? (ha/yo'q): ").strip().lower()
        if confirm not in ("ha", "h", "yes", "y"):
            print("Bekor qilindi.")
            return

    if extension in (".txt", ".py", ".html", ".css", ".js"):
        content = input("Fayl ichidagi matn/kod: ")
        target.write_text(content + "\n", encoding="utf-8")
    elif extension == ".csv":
        headers = input("Ustun nomlarini vergul bilan yozing: ")
        rows = input("Bitta qator ma'lumot (vergul bilan): ")
        with target.open("w", newline="", encoding="utf-8-sig") as file:
            writer = csv.writer(file)
            writer.writerow([x.strip() for x in headers.split(",")])
            writer.writerow([x.strip() for x in rows.split(",")])
    elif extension == ".docx":
        try:
            from docx import Document
            doc = Document()
            doc.add_heading(filename, 0)
            doc.add_paragraph(input("Hujjat matni: "))
            doc.save(str(target))
        except ImportError:
            print("DOCX uchun Pydroid terminalida: pip install python-docx")
            return
    elif extension == ".xlsx":
        try:
            from openpyxl import Workbook
            wb = Workbook()
            ws = wb.active
            ws.title = "BLIP"
            headers = input("Ustun nomlari (vergul bilan): ")
            values = input("Birinchi qator (vergul bilan): ")
            ws.append([x.strip() for x in headers.split(",")])
            ws.append([x.strip() for x in values.split(",")])
            wb.save(str(target))
        except ImportError:
            print("XLSX uchun Pydroid terminalida: pip install openpyxl")
            return
    elif extension == ".pdf":
        try:
            from reportlab.lib.pagesizes import A4
            from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
            from reportlab.lib.styles import getSampleStyleSheet
            from reportlab.lib.units import cm
            doc = SimpleDocTemplate(str(target), pagesize=A4)
            styles = getSampleStyleSheet()
            text = input("PDF matni: ").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            doc.build([
                Paragraph(filename, styles["Title"]),
                Spacer(1, 0.5 * cm),
                Paragraph(text.replace("\n", "<br/>"), styles["BodyText"])
            ])
        except ImportError:
            print("PDF uchun Pydroid terminalida: pip install reportlab")
            return

    print("Fayl yaratildi:", target)


# -------------------- MENYU --------------------

def choose_language():
    print("\n=== BLIP MINI DARSLARI ===")
    for number, (_, name) in LANGUAGES.items():
        print(f"{number}. {name}")
    print("12. O'quv tarixim")
    print("13. Oxirgi darsni davom ettirish")
    print("14. Fayl yaratish (TXT/Word/Excel/PDF va boshqalar)")
    print("exit. Chiqish")
    return input("\nTanlang: ").strip()


def work_with_language(key, api_key, model, progress):
    language_key, language_name = LANGUAGES[key]
    print(f"\n=== {language_name} ===")
    print("1. Yangi dars olish")
    print("2. Javobimni tekshirtirish")
    print("3. Dars fayllari joylashuvini ko'rish")
    print("0. Orqaga")
    choice = input("Tanlang: ").strip()

    if choice == "1":
        make_lesson(language_key, language_name, api_key, model, progress)
    elif choice == "2":
        grade_lesson(language_key, language_name, api_key, model, progress)
    elif choice == "3":
        print("Darslar papkasi:", LESSONS_DIR / language_key)
    elif choice == "0":
        return
    else:
        print("Noto'g'ri tanlov.")


def main():
    print("=" * 42)
    print("       BLIP MINI DARSLARI v1.0")
    print("       AI DASTURLASH USTOZI")
    print("=" * 42)

    try:
        prepare_folders()
    except OSError as exc:
        print("Papkalarni yaratib bo'lmadi:", exc)
        print("Pydroid 3 uchun Android xotira ruxsatini yoqing.")
        return

    load_teacher_prompt()
    api_key, model = get_api_settings()
    progress = read_progress()

    if api_key:
        print("\nGemini modeli:", model)
        print("API kaliti .env faylidan yuklandi. Kalit ko'rsatilmaydi.")
    else:
        print("\nGemini hozircha ulanmagan. Kalitni .env fayliga qo'shib, qayta ishga tushiring.")

    while True:
        choice = choose_language()
        if choice.lower() == "exit":
            print("Xayr! O'qishni davom ettirish uchun yana qayting.")
            break
        if choice in LANGUAGES:
            if not api_key:
                print("Gemini uchun API kaliti kerak.")
                continue
            work_with_language(choice, api_key, model, progress)
        elif choice == "12":
            show_history(progress)
        elif choice == "13":
            # Oxirgi ishlatilgan tilni aniqlab davom ettirish.
            languages = progress.get("languages", {})
            if not languages:
                print("Hali boshlagan darsingiz yo'q. Avval til tanlang.")
            else:
                last_key = list(languages.keys())[-1]
                if last_key in LANGUAGES:
                    work_with_language(last_key, api_key, model, progress)
        elif choice == "14":
            create_document_file()
        else:
            print("Tanlov noto'g'ri. Qayta urinib ko'ring.")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nDastur to'xtatildi. Xayr!")

# Ishlab chiqaruvchi: Blip
