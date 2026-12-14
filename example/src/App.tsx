import { ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import SimpleCollapsible from './SimpleCollapsible/SimpleCollapsible';
import HeadlessCollapsible from './HeadlessCollapsible/HeadlessCollapsible';
import OffsetCollapsible from './OffsetCollapsible/OffsetCollapsible';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <SimpleCollapsible />
          <HeadlessCollapsible />
          <OffsetCollapsible />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    padding: 20,
    rowGap: 50,
  },
});
