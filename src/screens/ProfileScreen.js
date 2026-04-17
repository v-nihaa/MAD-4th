import React, {useEffect, useMemo, useState} from 'react';
import {FlatList, Image, StyleSheet, Text, View} from 'react-native';

type Props = {
  route?: {params?: {user?: string}};
};

export default function ProfileScreen({route}: Props) {
  const user = route?.params?.user ?? 'john_doe';
  const [battery, setBattery] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const DeviceInfo = require('react-native-device-info').default;
        const level = await DeviceInfo.getBatteryLevel();
        if (mounted) {
          setBattery(level * 100);
        }
      } catch {
        if (mounted) {
          setBattery(null);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const posts = useMemo(
    () =>
      Array.from({length: 9}).map((_, i) => ({
        id: String(i + 1),
        uri: `https://picsum.photos/seed/instalite-grid-${i + 1}/600/600`,
      })),
    [],
  );

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <Image
          source={{uri: 'https://i.pravatar.cc/200?img=12'}}
          style={styles.profileImage}
        />

        <Text style={styles.username}>{user}</Text>

        <Text style={styles.battery}>
          Battery Level:{' '}
          {battery === null ? '—' : `${battery.toFixed(0)}%`}
        </Text>
      </View>

      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <Image source={{uri: item.uri}} style={styles.gridImage} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileHeader: {
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  battery: {
    marginTop: 5,
    fontSize: 16,
    color: 'green',
  },
  gridImage: {
    width: '33.33%',
    aspectRatio: 1,
  },
});