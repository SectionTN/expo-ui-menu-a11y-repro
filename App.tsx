import { MenuView } from '@expo/ui/community/menu';
import { Button, Host, Menu, RNHostView } from '@expo/ui/swift-ui';
import { accessibilityLabel } from '@expo/ui/swift-ui/modifiers';
import { StyleSheet, Text, View } from 'react-native';

const actions = [
  { id: 'rename', title: 'Rename' },
  { id: 'delete', title: 'Delete', attributes: { destructive: true } },
];

function Trigger({ label }: { label: string }) {
  return (
    <View accessible accessibilityRole="button" accessibilityLabel={label} style={styles.trigger}>
      <Text style={styles.dots}>...</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.caption}>1. MenuView from @expo/ui/community/menu</Text>
      <MenuView actions={actions} onPressAction={({ nativeEvent }) => console.log(nativeEvent.event)}>
        <Trigger label="Options A" />
      </MenuView>

      <Text style={styles.caption}>2. SwiftUI Menu with the accessibilityLabel modifier</Text>
      <Host matchContents>
        <Menu
          label={
            <RNHostView matchContents>
              <Trigger label="Options B" />
            </RNHostView>
          }
          modifiers={[accessibilityLabel('Options B')]}
        >
          <Button label="Rename" onPress={() => console.log('rename')} />
        </Menu>
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: '#fff' },
  caption: { fontSize: 14, color: '#333' },
  trigger: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#eee' },
  dots: { fontSize: 18, color: '#333' },
});
