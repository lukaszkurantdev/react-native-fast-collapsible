import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { Collapsible } from '../Collapsible/Collapsible';

const CONTENT_HEIGHT = 120;
const DURATION = 300;

type HostElement = ReturnType<typeof screen.getByText>;

// Host tree: container (animated height) > content (measured) > Text
const getContent = () => screen.getByText('Content').parent!;
const getContainer = () => getContent().parent!;

// Current height of the container, including the value set by Reanimated
const getHeight = (element: HostElement) => {
  const animatedStyle = (
    element.props.jestAnimatedStyle as { value?: ViewStyle } | undefined
  )?.value;

  return { ...StyleSheet.flatten(element.props.style), ...animatedStyle }
    .height;
};

async function renderCollapsible(props: {
  isVisible: boolean;
  heightOffset?: number;
}) {
  const result = await render(
    <Collapsible duration={DURATION} {...props}>
      <Text>Content</Text>
    </Collapsible>
  );

  await act(async () => {
    fireEvent(getContent(), 'layout', {
      nativeEvent: {
        layout: { x: 0, y: 0, width: 300, height: CONTENT_HEIGHT },
      },
    });
  });

  return result;
}

async function advanceTime(ms: number) {
  await act(async () => {
    jest.advanceTimersByTime(ms);
  });
}

describe('Collapsible', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders children', async () => {
    await renderCollapsible({ isVisible: true });

    expect(screen.getByText('Content')).toBeTruthy();
  });

  it('is collapsed and not touchable when not visible', async () => {
    await renderCollapsible({ isVisible: false });
    await advanceTime(DURATION * 2);

    expect(getHeight(getContainer())).toBe(0);
    expect(getContainer().props.pointerEvents).toBe('none');
  });

  it('expands to the measured content height when visible', async () => {
    await renderCollapsible({ isVisible: true });
    await advanceTime(DURATION * 2);

    expect(getHeight(getContainer())).toBe(CONTENT_HEIGHT);
    expect(getContainer().props.pointerEvents).toBe('auto');
  });

  it('animates the height when visibility changes', async () => {
    const { rerender } = await renderCollapsible({ isVisible: false });
    await advanceTime(DURATION * 2);

    await rerender(
      <Collapsible duration={DURATION} isVisible>
        <Text>Content</Text>
      </Collapsible>
    );
    await advanceTime(DURATION / 2);

    const midHeight = getHeight(getContainer());
    expect(midHeight).toBeGreaterThan(0);
    expect(midHeight).toBeLessThan(CONTENT_HEIGHT);

    await advanceTime(DURATION * 2);
    expect(getHeight(getContainer())).toBe(CONTENT_HEIGHT);
  });

  it('keeps the visible part touchable when collapsed with heightOffset', async () => {
    await renderCollapsible({ isVisible: false, heightOffset: 20 });
    await advanceTime(DURATION * 2);

    expect(getContainer().props.pointerEvents).toBe('auto');
  });

  it.each([
    { heightOffset: 0, pressed: false },
    { heightOffset: 20, pressed: true },
  ])(
    'handles presses when collapsed with heightOffset $heightOffset',
    async ({ heightOffset, pressed }) => {
      const onPress = jest.fn();

      await render(
        <Collapsible isVisible={false} heightOffset={heightOffset}>
          <Pressable onPress={onPress}>
            <Text>Option</Text>
          </Pressable>
        </Collapsible>
      );

      await act(async () => {
        fireEvent.press(screen.getByText('Option'));
      });

      expect(onPress).toHaveBeenCalledTimes(pressed ? 1 : 0);
    }
  );

  it('keeps heightOffset visible when collapsed', async () => {
    await renderCollapsible({ isVisible: false, heightOffset: 20 });
    await advanceTime(DURATION * 2);

    expect(getHeight(getContainer())).toBe(20);
  });
});
