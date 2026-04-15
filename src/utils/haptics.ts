export const triggerHapticHover = () => {
  if (typeof window !== 'undefined' && navigator.vibrate) {
    // Very light, subtle vibration for hover states
    navigator.vibrate(10);
  }
};

export const triggerHapticClick = () => {
  if (typeof window !== 'undefined' && navigator.vibrate) {
    // Solid, distinct vibration for clicks
    navigator.vibrate(30);
  }
};
