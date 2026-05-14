import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { StyleSheet, Text } from 'react-native';

export function TabNavigator() {
  return (
    <Tabs>
      <TabSlot />
      <TabList style={styles.tabList}>
        <TabTrigger name="index" href="/" style={styles.tab}>
          <MaterialIcons name="home" style={styles.icon} size={24} />
          <Text style={styles.label}>Home</Text>
        </TabTrigger>
        <TabTrigger name="favorites" href="/favorites" style={styles.tab}>
          <MaterialIcons name="star" style={styles.icon} size={32} />
          <Text style={styles.label}>Favorites</Text>
        </TabTrigger>
        <TabTrigger name="settings" href="/settings" style={styles.tab}>
          <MaterialIcons name="settings" style={styles.icon} size={32} />
          <Text style={styles.label}>Settings</Text>
        </TabTrigger>
        <TabTrigger name="search" href="/search" style={styles.tab}>
          <MaterialIcons name="search" style={styles.icon} size={32} />
          <Text style={styles.label}>Search</Text>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    padding: 8,
    position: 'fixed',
    bottom: 20,
    left: '50%',
    backgroundColor: 'rgba(64, 64, 64, 0.4)',
    backdropFilter: 'blur(4px)',
    borderColor: 'rgba(128, 128, 128, 0.2)',
    borderWidth: 2,
    borderRadius: 100,
    transform: 'translate(-50%, 0)',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 2,
    height: 60,
    borderRadius: 100,
    padding: 16,
    backgroundColor: 'rgba(64, 64, 64, 0.4)',
    borderColor: 'rgba(128, 128, 128, 0.2)',
    borderWidth: 1,
    backdropFilter: 'blur(2px)',
  },
  icon: {
    color: '#fff',
  },
  label: {
    fontSize: 10,
    color: '#fff',
  },
});
