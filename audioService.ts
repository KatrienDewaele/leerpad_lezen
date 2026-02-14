
import { GoogleGenAI, Modality } from "@google/genai";

// Simple in-memory cache to store base64 audio data for words already fetched
const audioCache = new Map<string, string>();

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const playFrenchWord = async (word: string) => {
  try {
    let base64Audio = audioCache.get(word);

    if (!base64Audio) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Dis clairement le mot suivant : ${word}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      
      if (base64Audio) {
        audioCache.set(word, base64Audio);
      }
    }

    if (!base64Audio) {
      throw new Error("L'API n'a pas renvoyé de données audio.");
    }

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const audioBuffer = await decodeAudioData(
      decode(base64Audio),
      audioContext,
      24000,
      1
    );

    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start();
  } catch (error: any) {
    console.error("TTS Error:", error);
    
    // Improved 429 error detection
    const isRateLimit = error?.message?.includes('429') || 
                        error?.status === 429 || 
                        error?.message?.includes('RESOURCE_EXHAUSTED') ||
                        error?.error?.status === 'RESOURCE_EXHAUSTED';

    if (isRateLimit) {
      alert("⚠️ Limite d'utilisation atteinte (Quota).\n\nLe service audio est temporairement saturé car trop de mots ont été consultés rapidement. Veuillez patienter une minute avant de réessayer d'écouter un nouveau mot.");
    } else {
      alert(`Erreur audio pour '${word}' : ${error.message || 'Problème de connexion'}`);
    }
  }
};
