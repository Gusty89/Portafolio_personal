import { useEffect, useRef, useState } from 'react';

function ReadSection({ title, text, ariaLabel, audioSrc, preferTTS = false }) {
  const [speaking, setSpeaking] = useState(false);
  const [voice, setVoice] = useState(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const audioRef = useRef(null);
  const utteranceRef = useRef(null);
  const isCancelledRef = useRef(false);

  const selectSpanishVoice = (voices) => {
    if (!voices || voices.length === 0) return null;
    const spanishVoices = voices.filter(
      (v) => /es|spanish/i.test(v.lang) || /spanish/i.test(v.name)
    );
    const priority = ['es-419', 'es-AR', 'es-MX', 'es-ES', 'es'];
    for (const code of priority) {
      const match = spanishVoices.find((v) =>
        v.lang.toLowerCase().startsWith(code.toLowerCase())
      );
      if (match) return match;
    }
    if (spanishVoices.length > 0) return spanishVoices[0];
    return null;
  };

  // Divide textos largos en fragmentos cortos (~180 caracteres) respetando puntos y saltos de línea
  // para evitar el límite de buffer de Chrome en Windows
  const splitTextIntoChunks = (rawText, maxLength = 180) => {
    if (!rawText) return [];
    const normalized = rawText.replace(/\s+/g, ' ').trim();
    if (normalized.length <= maxLength) return [normalized];

    const sentences = normalized.match(/[^.!?;\n]+[.!?;]?/g) || [normalized];
    const chunks = [];
    let current = '';

    for (const sentence of sentences) {
      const trimmed = sentence.trim();
      if (!trimmed) continue;

      if ((current + ' ' + trimmed).trim().length <= maxLength) {
        current = (current + ' ' + trimmed).trim();
      } else {
        if (current) chunks.push(current);
        if (trimmed.length <= maxLength) {
          current = trimmed;
        } else {
          // Si una oración individual es muy larga, se parte por palabras
          const words = trimmed.split(' ');
          let subChunk = '';
          for (const word of words) {
            if ((subChunk + ' ' + word).trim().length <= maxLength) {
              subChunk = (subChunk + ' ' + word).trim();
            } else {
              if (subChunk) chunks.push(subChunk);
              subChunk = word;
            }
          }
          current = subChunk;
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  };

  useEffect(() => {
    if (!supported) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const selected = selectSpanishVoice(voices);
      setVoice(selected || null);
    };

    updateVoices();
    const voicesChangedListener = () => updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', voicesChangedListener);

    const delayedCheck = setTimeout(updateVoices, 500);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', voicesChangedListener);
      clearTimeout(delayedCheck);
      isCancelledRef.current = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const handleSpeak = async () => {
    if (!supported && !audioSrc) return;

    isCancelledRef.current = true;
    if (supported) {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }

    const voices = supported ? window.speechSynthesis.getVoices() : [];
    const selectedVoice = selectSpanishVoice(voices) || voice;

    const fallbackSpeech = () => {
      if (!supported) return;
      const chunks = splitTextIntoChunks(text, 180);
      if (chunks.length === 0) return;

      isCancelledRef.current = false;
      let index = 0;

      const speakNextChunk = () => {
        if (isCancelledRef.current || index >= chunks.length) {
          setSpeaking(false);
          utteranceRef.current = null;
          return;
        }

        const utterance = new SpeechSynthesisUtterance(chunks[index]);
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          utterance.lang = selectedVoice.lang || 'es-419';
        } else {
          utterance.lang = 'es-419';
        }
        utterance.volume = 1;
        utterance.rate = 1;
        utterance.pitch = 1;
        utteranceRef.current = utterance;

        utterance.onstart = () => {
          if (!isCancelledRef.current) setSpeaking(true);
        };

        utterance.onend = () => {
          index += 1;
          if (!isCancelledRef.current && index < chunks.length) {
            speakNextChunk();
          } else {
            setSpeaking(false);
            utteranceRef.current = null;
          }
        };

        utterance.onerror = () => {
          setSpeaking(false);
          utteranceRef.current = null;
        };

        window.speechSynthesis.speak(utterance);
      };

      // Pequeña pausa de 50ms tras cancel() para evitar bloqueo en Chrome Windows
      setTimeout(speakNextChunk, 50);
    };

    if (audioSrc && !preferTTS) {
      try {
        if (!audioRef.current) {
          audioRef.current = new Audio(audioSrc);
          audioRef.current.crossOrigin = 'anonymous';
          audioRef.current.addEventListener('ended', () => setSpeaking(false));
          audioRef.current.addEventListener('error', () => {
            setSpeaking(false);
            fallbackSpeech();
          });
        }
        await audioRef.current.play();
        setSpeaking(true);
        return;
      } catch (err) {
        fallbackSpeech();
        return;
      }
    }

    fallbackSpeech();
  };

  const handleStop = () => {
    let stopped = false;
    isCancelledRef.current = true;

    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      stopped = true;
    }

    if (supported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      stopped = true;
    }

    setSpeaking(false);
  };

  return (
    <div className="speech-controls" aria-label={ariaLabel}>
      <button
        type="button"
        className="button button-secondary speech-button"
        onClick={handleSpeak}
        aria-label={title ? `Escuchar ${title}` : 'Escuchar texto'}
        data-tooltip="Escuchar"
        disabled={!supported && !audioSrc}
      >
        <span aria-hidden="true">🔊</span>
      </button>
      <button
        type="button"
        className={`button button-secondary speech-button ${speaking ? 'speech-button-active' : ''}`}
        onClick={handleStop}
        aria-label={title ? `Detener lectura de ${title}` : 'Detener lectura'}
        data-tooltip="Detener"
        disabled={!speaking}
      >
        <span aria-hidden="true">⏹</span>
      </button>
    </div>
  );
}

export default ReadSection;