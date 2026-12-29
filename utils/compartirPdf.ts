// utils/compartirPdf.ts
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = globalThis.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function generarYCompartirPdf(params: {
  html: string;
  nombreArchivo?: string;
  dialogTitle?: string;
}): Promise<{ ok: boolean; uri: string; compartido: boolean }> {
  const {
    html,
    nombreArchivo = `chef-luna-${Date.now()}.pdf`,
    dialogTitle = 'Compartir PDF',
  } = params;

  const fs: any = FileSystem;
  let uriFinal: string;

  // Caso A: API clásica (SDK <= 53 o main clásico)
  if (typeof fs.copyAsync === 'function' && fs.cacheDirectory) {
    const { uri: uriTemporal } = await Print.printToFileAsync({ html });
    const dir = String(fs.cacheDirectory).endsWith('/')
      ? String(fs.cacheDirectory)
      : `${String(fs.cacheDirectory)}/`;
    uriFinal = `${dir}${nombreArchivo}`;

    await fs.copyAsync({
      from: uriTemporal,
      to: uriFinal,
    });
  } else {
    // Caso B: API nueva (SDK 54+ con File y Paths)
    const { base64 } = await Print.printToFileAsync({ html, base64: true });
    if (!base64) {
      throw new Error('No se pudo generar el PDF en base64');
    }

    const bytes = base64ToUint8Array(base64);
    const FileClass = fs.File;
    const PathsObj = fs.Paths;

    if (!FileClass || !PathsObj?.cache) {
      throw new Error('API de expo-file-system no reconocida');
    }

    const archivo = new FileClass(PathsObj.cache, nombreArchivo);
    archivo.create({ overwrite: true });
    archivo.write(bytes);
    uriFinal = archivo.uri;
  }

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uriFinal, {
      mimeType: 'application/pdf',
      dialogTitle,
      UTI: 'com.adobe.pdf',
    });
    return { ok: true, uri: uriFinal, compartido: true };
  }

  return { ok: true, uri: uriFinal, compartido: false };
}