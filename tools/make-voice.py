# Génère la voix off de l'intro (voix neuronale Microsoft via edge-tts).
#   python tools/make-voice.py
# Modifiez le texte ou la voix ci-dessous, relancez, puis `npm run build`.
# Écrit assets/audio/intro/NN.mp3 et assets/audio/intro/voix.json (durées pour la synchro).
import asyncio, json, os, sys
import edge_tts

VOICE = "fr-FR-VivienneMultilingualNeural"   # autres : fr-FR-DeniseNeural, fr-FR-RemyMultilingualNeural (homme)
RATE = "+3%"
PITCH = "+0Hz"
LINES = [
    "Bienvenue chez TOP Digital, votre agence digitale à Ouagadougou. Ici, votre image prend vie.",
    "Nous créons des sites internet élégants et rapides, pensés pour le téléphone, et livrés en sept jours.",
    "Nous donnons à votre marque une identité forte : un logo, des couleurs, une signature que l'on reconnaît au premier regard.",
    "Affiches, flyers, publications pour vos réseaux sociaux : des visuels qui arrêtent le regard.",
    "Et pour captiver votre public, des vidéos animées qui racontent votre histoire.",
    "Des délais tenus, des prix clairs, un seul interlocuteur. Avec TOP Digital, vous avancez en confiance.",
    "Votre image, au top du digital. Entrez, et découvrez tout ce que nous pouvons créer pour vous.",
]

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "audio", "intro")

async def main():
    os.makedirs(OUT, exist_ok=True)
    meta = []
    for i, text in enumerate(LINES, 1):
        f = os.path.join(OUT, f"{i:02d}.mp3")
        await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(f)
        dur = os.path.getsize(f) / 6000  # MP3 24 kHz, 48 kbit/s mono → 6000 octets par seconde
        meta.append({"src": f"/assets/audio/intro/{i:02d}.mp3", "dur": round(dur, 2), "text": text})
        print(f"{i:02d}.mp3  {dur:5.2f} s  {text}")
    with open(os.path.join(OUT, "voix.json"), "w", encoding="utf-8") as fh:
        json.dump({"voice": VOICE, "lines": meta}, fh, ensure_ascii=False, indent=2)

asyncio.run(main())
