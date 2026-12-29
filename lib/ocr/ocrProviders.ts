import { preprocesarImagen } from './preprocess';

export type OcrResult = {
  provider: 'google' | 'ocrspace';
  texto: string;
  confidence: number;
  raw?: any;
};

async function googleVision(base64: string, apiKey: string): Promise<OcrResult> {
  const res = await fetch(
    `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requests: [
          {
            image: { content: base64 },
            features: [{ type: 'DOCUMENT_TEXT_DETECTION' }],
            imageContext: { languageHints: ['es'] },
          },
        ],
      }),
    },
  );
  if (!res.ok) throw new Error(`Google Vision ${res.status}`);
  const json: any = await res.json();
  const annotation = json.responses?.[0]?.fullTextAnnotation;
  const texto: string = annotation?.text ?? '';
  const confidence: number = annotation?.pages?.[0]?.confidence ?? 0.9;
  return { provider: 'google', texto, confidence, raw: json };
}

async function ocrSpace(base64: string, apiKey: string): Promise<OcrResult> {
  const formData = new FormData();
  formData.append('file', {
    uri: `data:image/jpeg;base64,${base64}`,
    name: 'ticket.jpg',
    type: 'image/jpeg',
  } as any);
  formData.append('language', 'spa');
  formData.append('OCREngine', '2');
  formData.append('scale', 'true');
  formData.append('isTable', 'true');
  formData.append('detectOrientation', 'true');

  const res = await fetch('https://api.ocr.space/parse/image', {
    method: 'POST',
    headers: { apikey: apiKey },
    body: formData,
  });
  if (!res.ok) throw new Error(`OCR.space ${res.status}`);

  const json: any = await res.json();
  if (json.IsErroredOnProcessing) {
    throw new Error(
      Array.isArray(json.ErrorMessage)
        ? json.ErrorMessage.join(' ')
        : 'OCR.space error',
    );
  }

  const pr = json.ParsedResults?.[0];
  const texto: string = pr?.ParsedText ?? '';
  const confidence: number =
    typeof pr?.MeanConfidence === 'number' ? pr.MeanConfidence / 100 : 0.75;

  return { provider: 'ocrspace', texto, confidence, raw: json };
}

export async function ocrConFallback(uri: string): Promise<OcrResult> {
  const pre = await preprocesarImagen(uri);

  const googleKey = process.env.EXPO_PUBLIC_GOOGLE_VISION_KEY;
  const ocrSpaceKey = process.env.EXPO_PUBLIC_OCR_SPACE_KEY;

  const providers: Array<() => Promise<OcrResult>> = [];
  if (googleKey) providers.push(() => googleVision(pre.base64, googleKey));
  if (ocrSpaceKey) providers.push(() => ocrSpace(pre.base64, ocrSpaceKey));

  if (providers.length === 0) {
    throw new Error(
      'Configura EXPO_PUBLIC_OCR_SPACE_KEY o EXPO_PUBLIC_GOOGLE_VISION_KEY en .env',
    );
  }

  let ultimoError: any = null;
  let mejor: OcrResult | null = null;

  for (const fn of providers) {
    try {
      const r = await fn();
      if (!mejor || r.confidence > mejor.confidence) mejor = r;
      if (mejor.confidence >= 0.85) break;
    } catch (e) {
      ultimoError = e;
    }
  }

  if (!mejor || !mejor.texto.trim()) {
    throw ultimoError ?? new Error('Ningún OCR pudo leer el ticket');
  }
  return mejor;
}