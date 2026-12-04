# Génère la voix off de l'intro en une seule prise (voix neuronale Microsoft via edge-tts).
#   python tools/make-voice.py
# Modifiez le texte ci-dessous, relancez, puis `npm run build`.
# Écrit assets/audio/intro/voix.mp3 et assets/audio/intro/voix.json :
#   - "dur" : durée totale
#   - "cues" : instant (en secondes) où la voix prononce chaque mot-repère,
#     utilisé par l'intro pour changer d'hologramme pile sur le mot.
import asyncio, json, os, re, unicodedata
import edge_tts

VOICE = "fr-FR-VivienneMultilingualNeural"   # autres : fr-FR-DeniseNeural, fr-FR-RemyMultilingualNeural (homme)
RATE = "+12%"
PITCH = "+2Hz"

# Une seule phrase rythmée : peu de points, pour éviter les silences entre les idées.
TEXT = ("TOP Digital, votre image au top du digital ! "
        "Des sites internet rapides, livrés en sept jours, "
        "une identité qui marque les esprits, "
        "des visuels et des vidéos qui captent l'attention. "
        "Prix clairs, délais tenus, un seul interlocuteur : "
        "bienvenue chez TOP Digital.")

# scène de l'intro -> mot qui la déclenche (première occurrence après la scène précédente)
CUES = [("logo", "top"), ("site", "sites"), ("id", "identité"), ("gfx", "visuels"),
        ("trust", "prix"), ("end", "bienvenue")]

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "audio", "intro")

def norm(w):
    w = unicodedata.normalize("NFC", w.lower())
    return re.sub(r"[^\wàâäçéèêëîïôöùûüÿœ'-]", "", w)

async def main():
    os.makedirs(OUT, exist_ok=True)
    mp3 = os.path.join(OUT, "voix.mp3")
    try:
        com = edge_tts.Communicate(TEXT, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    except TypeError:  # anciennes versions d'edge-tts : WordBoundary par défaut
        com = edge_tts.Communicate(TEXT, VOICE, rate=RATE, pitch=PITCH)
    words = []
    with open(mp3, "wb") as fh:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                fh.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append((chunk["offset"] / 1e7, norm(chunk["text"])))
    dur = os.path.getsize(mp3) / 6000  # MP3 24 kHz, 48 kbit/s mono -> 6000 octets par seconde
    cues, i = [], 0
    for scene, word in CUES:
        while i < len(words) and words[i][1] != word:
            i += 1
        t = words[i][0] if i < len(words) else (cues[-1]["t"] + 2 if cues else 0)
        cues.append({"scene": scene, "t": round(t, 2)})
        i += 1
    cues[0]["t"] = 0.0
    with open(os.path.join(OUT, "voix.json"), "w", encoding="utf-8") as fh:
        json.dump({"voice": VOICE, "src": "/assets/audio/intro/voix.mp3", "dur": round(dur, 2),
                   "text": TEXT, "cues": cues}, fh, ensure_ascii=False, indent=2)
    print(f"voix.mp3  {dur:5.2f} s  ({len(words)} mots)")
    for c in cues:
        print(f"  {c['t']:5.2f} s  {c['scene']}")
    for f in os.listdir(OUT):  # anciennes prises scène par scène
        if re.fullmatch(r"\d\d\.mp3", f):
            os.remove(os.path.join(OUT, f))

asyncio.run(main())
