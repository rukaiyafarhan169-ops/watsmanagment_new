// components/useColorScheme.ts
import { useColorScheme as _useColorScheme } from 'react-native';

/** 
 * Returns 'light' or 'dark' based on the OS setting,
 * defaults to 'light' if the OS hook returns null.
 */
export function useColorScheme() {
  return _useColorScheme() ?? 'light';
}
