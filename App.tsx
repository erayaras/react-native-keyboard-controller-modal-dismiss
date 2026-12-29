import { useEffect, useState } from 'react';
import { Button, Keyboard, Modal, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardProvider, KeyboardStickyView, useReanimatedKeyboardAnimation } from 'react-native-keyboard-controller';
import { runOnJS, useAnimatedReaction } from 'react-native-reanimated';

// How long the Modal is asked to stand over the open keyboard.
const TIMES_MS = [0, 16, 30, 60, 300];

const Screen = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isKeyboardUp, setIsKeyboardUp] = useState(false);
  const [told, setTold] = useState('height 0, progress 0');
  const { height, progress } = useReanimatedKeyboardAnimation();

  useAnimatedReaction(
    () => `height ${Math.round(height.value)}, progress ${progress.value.toFixed(2)}`,
    (now) => runOnJS(setTold)(now),
  );
  useEffect(() => {
    const shown = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardUp(true));
    const hidden = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardUp(false));
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);

  const flashModal = (ms: number) => {
    setIsModalOpen(true);
    setTimeout(() => setIsModalOpen(false), ms);
  };

  return (
    <View style={styles.page}>
      <Text style={styles.line}>react-native: keyboard {isKeyboardUp ? 'UP' : 'down'}</Text>
      <Text style={styles.line}>keyboard-controller: {told}</Text>
      <Text style={styles.line}>1. Focus the field. 2. Open a Modal for</Text>
      <View style={styles.row}>
        {TIMES_MS.map((ms) => (
          <Button key={ms} onPress={() => flashModal(ms)} title={`${ms} ms`} />
        ))}
      </View>
      <View style={styles.space} />
      <KeyboardStickyView>
        <TextInput placeholder="This field should stand above the keyboard" style={styles.field} />
      </KeyboardStickyView>
      <Modal animationType="none" onRequestClose={() => setIsModalOpen(false)} visible={isModalOpen}>
        <View />
      </Modal>
    </View>
  );
};

export default function App() {
  return (
    <KeyboardProvider>
      <Screen />
    </KeyboardProvider>
  );
}

const styles = StyleSheet.create({
  field: { backgroundColor: '#ffe9a8', borderWidth: 1, height: 56, paddingHorizontal: 16 },
  line: { color: 'black', fontSize: 18, fontWeight: '600' },
  page: { backgroundColor: 'white', flex: 1, gap: 12, paddingBottom: 56, paddingHorizontal: 12, paddingTop: 64 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  space: { flex: 1 },
});
