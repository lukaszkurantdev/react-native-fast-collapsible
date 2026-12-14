import type { ReactNode } from 'react';
import { useCollapsible } from '../useCollapsible';
import Animated from 'react-native-reanimated';

import { collapsibleStyles } from './Collapsible.styles';
import type { CollapsibleConfig } from '../types';

export type CollapsibleProps = CollapsibleConfig & {
  children?: ReactNode;
};

export function Collapsible(props: CollapsibleProps) {
  const { children, isVisible, heightOffset = 0 } = props;

  const { animatedStyles, onLayout } = useCollapsible(props);

  // When collapsed with a heightOffset, part of the content stays visible and
  // must remain interactive. The hidden part is clipped by `overflow: hidden`,
  // so it doesn't receive touches anyway.
  const isInteractive = isVisible || heightOffset > 0;

  return (
    <Animated.View
      style={[animatedStyles, collapsibleStyles.overflowHidden]}
      pointerEvents={isInteractive ? 'auto' : 'none'}
    >
      <Animated.View onLayout={onLayout} style={collapsibleStyles.container}>
        {children}
      </Animated.View>
    </Animated.View>
  );
}
