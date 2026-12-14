import { useState } from 'react';

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Collapsible } from 'react-native-fast-collapsible';

const OPTIONS = ['Red', 'Green', 'Blue', 'Yellow', 'Purple', 'Orange'];
const OPTION_HEIGHT = 44;
const VISIBLE_OPTIONS = 2;

export default function OffsetCollapsible() {
  const [isVisible, setVisibility] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const toggleVisibility = () => {
    setVisibility((previous) => !previous);
  };

  return (
    <View style={styles.container}>
      <Text>Selected: {selected ?? 'none'}</Text>

      {/* The first options stay visible (and pressable) when collapsed */}
      <Collapsible
        isVisible={isVisible}
        heightOffset={OPTION_HEIGHT * VISIBLE_OPTIONS}
      >
        {OPTIONS.map((option) => (
          <Pressable
            key={option}
            onPress={() => setSelected(option)}
            style={[styles.option, selected === option && styles.selected]}
          >
            <Text>{option}</Text>
          </Pressable>
        ))}
      </Collapsible>

      <Pressable onPress={toggleVisibility}>
        <Text>{isVisible ? 'Show less' : 'Show more'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    rowGap: 10,
  },
  option: {
    height: OPTION_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#cccccc',
  },
  selected: {
    backgroundColor: '#e6f0ff',
  },
});
