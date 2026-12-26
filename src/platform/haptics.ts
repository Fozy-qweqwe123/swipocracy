// Единый адаптер тактильного отклика: готов к Capacitor Haptics -> navigator.vibrate -> noop
export const haptics = {
  light() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(8);
    }
  },
  medium() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(15);
    }
  },
  warning() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([20, 35, 20]);
    }
  },
  error() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([60, 45, 110]);
    }
  }
};
