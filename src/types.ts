/**
 * Easing function, e.g. one of `Easing.*` from `react-native-reanimated`.
 * Declared structurally so it is compatible with both Reanimated 3 and 4
 * (Reanimated 4 no longer exposes `Animated.EasingFunction`).
 */
export type CollapsibleEasing = (value: number) => number;

export type CollapsibleConfig = {
  heightOffset?: number;
  duration?: number;
  easing?: CollapsibleEasing;
  isVisible: boolean;
};
