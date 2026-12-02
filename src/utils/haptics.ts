import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Light tap feedback — use for button presses */
export async function tapLight() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch (_) {}
}

/** Medium tap feedback — use for moves/actions */
export async function tapMedium() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch (_) {}
}

/** Heavy impact — use for collisions/drops */
export async function tapHeavy() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch (_) {}
}

/** Success notification — use for scoring/winning */
export async function notifySuccess() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch (_) {}
}

/** Warning notification — use for near-loss states */
export async function notifyWarning() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch (_) {}
}

/** Error/Game Over notification */
export async function notifyError() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch (_) {}
}

/** Selection tick — use for menu items */
export async function selectionTick() {
  if (Platform.OS === 'web') return;
  try {
    await Haptics.selectionAsync();
  } catch (_) {}
}
