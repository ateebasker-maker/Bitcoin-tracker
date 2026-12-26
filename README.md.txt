# Bitcoin Tracker - सेटअप निर्देश

इस फ़ोल्डर में आपके बिटकॉइन ट्रैकर ऐप की सभी ज़रूरी फ़ाइलें हैं:

1. `docker-compose.yml` — PostgreSQL, Redis और FastAPI ऐप सेवाओं के लिए।
2. `setup.sh` — स्वचालित सेटअप स्क्रिप्ट।
3. `render.yaml` — Render पर डिप्लॉय करने के लिए Blueprint।
4. `main.py` — FastAPI बैकएंड सोर्स कोड (इसे `app/main.py` में रखें)।
5. `Dockerfile` — ऐप का Docker इमेज (इसे `app/Dockerfile` में रखें)।
6. `mempoolService.ts` — Mempool.space REST API के लिए TypeScript सर्विस।

## लोकल सेटअप (Docker Compose)
1. `bitcoin-tracker/app/` फ़ोल्डर में `main.py` और `Dockerfile` रखें।
2. प्रोजेक्ट रूट में `docker-compose.yml` और `setup.sh` रखें।
3. टर्मिनल में चलाएँ:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
4. स्थिति देखने के लिए: `docker compose ps`

## GitHub पर अपलोड करें
- इन सभी फ़ाइलों को डाउनलोड करके अपने `ateebasker-maker/Bitcoin-tracker` रिपॉज़िटरी में Drag & Drop या Choose your files के ज़रिए अपलोड करें।
