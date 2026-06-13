from pathlib import Path
from uuid import uuid4

import torch
import torchaudio
import soundfile as sf
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from TTS.api import TTS


BASE_DIR = Path(__file__).resolve().parent
VOICE_SAMPLE_PATH = BASE_DIR / "voice.wav"
GENERATED_DIR = BASE_DIR / "generated"
MODEL_NAME = "tts_models/multilingual/multi-dataset/xtts_v2"

app = FastAPI(title="Swasthya Setu Coqui XTTS Voice Service")
app.state.tts = None


_torch_load = torch.load


def _load_trusted_coqui_checkpoint(*args, **kwargs):
    kwargs.setdefault("weights_only", False)
    return _torch_load(*args, **kwargs)


torch.load = _load_trusted_coqui_checkpoint


def _load_wav_with_soundfile(path, *args, **kwargs):
    del args, kwargs
    audio, sample_rate = sf.read(path, dtype="float32", always_2d=True)
    return torch.from_numpy(audio.T), sample_rate


torchaudio.load = _load_wav_with_soundfile


class GenerateSpeechRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=1200)


class GenerateSpeechResponse(BaseModel):
    filename: str
    audioUrl: str


@app.on_event("startup")
def load_xtts() -> None:
    if not VOICE_SAMPLE_PATH.exists():
        raise RuntimeError(
            f"Missing cloned voice sample at {VOICE_SAMPLE_PATH}. "
            "Place your voice.wav file in backend/voice-service/voice.wav."
        )

    GENERATED_DIR.mkdir(parents=True, exist_ok=True)
    device = "cuda" if torch.cuda.is_available() else "cpu"
    app.state.tts = TTS(MODEL_NAME).to(device)


app.mount("/generated", StaticFiles(directory=GENERATED_DIR), name="generated")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "model": MODEL_NAME}


@app.post("/generate", response_model=GenerateSpeechResponse)
def generate_speech(request: GenerateSpeechRequest) -> GenerateSpeechResponse:
    if app.state.tts is None:
        raise HTTPException(status_code=503, detail="XTTS model is not loaded yet.")

    filename = f"{uuid4()}.wav"
    output_path = GENERATED_DIR / filename

    app.state.tts.tts_to_file(
        text=request.text.strip(),
        speaker_wav=str(VOICE_SAMPLE_PATH),
        language="en",
        file_path=str(output_path),
    )

    return GenerateSpeechResponse(filename=filename, audioUrl=f"/generated/{filename}")
