# Swasthya Setu Voice Service

FastAPI sidecar for Coqui XTTS voice cloning.

## Setup

Place your cloned voice sample here:

```text
backend/voice-service/voice.wav
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the service:

```bash
uvicorn main:app --host 0.0.0.0 --port 8001
```

NestJS calls:

```text
POST http://127.0.0.1:8001/generate
```

The Android emulator receives generated audio URLs as:

```text
http://10.0.2.2:8001/generated/<filename>.wav
```
