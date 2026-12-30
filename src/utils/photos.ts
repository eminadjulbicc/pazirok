import { Platform } from 'react-native';
import { File, Paths } from 'expo-file-system';

export async function savePhoto(uri: string): Promise<string> {
  if (Platform.OS === 'web') {
    return uri;
  }

  if (uri.startsWith(Paths.document.uri)) {
    return uri;
  }

  const cleanUri = uri.split('?')[0];
  const rawExt = cleanUri.split('.').pop()?.toLowerCase();
  const ext = rawExt && /^[a-z0-9]{2,5}$/.test(rawExt) ? rawExt : 'jpg';

  const source = new File(uri);
  const destination = new File(
    Paths.document,
    `pantry-${Date.now()}.${ext}`
  );
  await source.copy(destination);
  return destination.uri;
}