import * as ImageManipulator from 'expo-image-manipulator';

export type PreprocessedImage = {
  uri: string;
  base64: string;
  width: number;
  height: number;
};

export async function preprocesarImagen(uri: string): Promise<PreprocessedImage> {
  const manip = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 1600 } }],
    {
      compress: 0.75,
      format: ImageManipulator.SaveFormat.JPEG,
      base64: true,
    },
  );

  if (!manip.base64) throw new Error('No se pudo procesar la imagen');

  return {
    uri: manip.uri,
    base64: manip.base64,
    width: manip.width,
    height: manip.height,
  };
}