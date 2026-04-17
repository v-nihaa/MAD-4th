import React, { useEffect, useState } from 'react';
import { launchCamera } from 'react-native-image-picker';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  StatusBar,
  TouchableOpacity,
  PermissionsAndroid,
  Alert
} from 'react-native';

export default function HomeScreen() {

  const [posts, setPosts] = useState([]);

  // 📡 FETCH DATA
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=5')
      .then((res) => res.json())
      .then((data) => {

        const names = [
          "Aarav Mehta",
          "Zara Khan",
          "Rohan Desai",
          "Ananya Iyer",
          "Kabir Sharma"
        ];

        const captions = [
          "Sunsets and peaceful vibes 🌅",
          "Happiness looks good on me 😊",
          "Just living my best life ✨",
          "Weekend mood: relaxed and happy 🌸",
          "Chasing dreams every single day 🚀"
        ];

        const formattedData = data.map((item, index) => ({
          id: item.id.toString(),
          user: names[index],
          caption: captions[index],
          profile: `https://randomuser.me/api/portraits/men/${index + 10}.jpg`,
          postImage: `https://picsum.photos/400/300?random=${index + 20}`
        }));

        setPosts(formattedData);
      });
  }, []);

  // 📸 CAMERA FUNCTION
  const openCamera = async () => {

    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA
    );

    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      Alert.alert("Permission Denied");
      return;
    }

    launchCamera({ mediaType: 'photo' }, (response) => {

      if (response.didCancel || response.errorCode) return;

      const imageUri = response.assets[0].uri;

      const newPost = {
        id: Date.now().toString(),
        user: "You",
        caption: "Captured a new moment 📸",
        profile: 'https://randomuser.me/api/portraits/women/44.jpg',
        postImage: imageUri
      };

      setPosts((prev) => [newPost, ...prev]);
    });
  };

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>InstaLite</Text>
      </View>

      {/* POSTS */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.postCard}>

            {/* USER */}
            <View style={styles.postHeader}>
              <Image source={{ uri: item.profile }} style={styles.profileImage} />
              <Text style={styles.username}>{item.user}</Text>
            </View>

            {/* IMAGE */}
            <Image
              source={{ uri: item.postImage }}
              style={styles.postImage}
              resizeMode="cover"
            />

            {/* ACTIONS */}
            <View style={styles.actions}>
              <Text style={styles.actionText}>Like</Text>
              <Text style={styles.actionText}>Comment</Text>
              <Text style={styles.actionText}>Share</Text>
            </View>

            {/* CAPTION */}
            <Text style={styles.caption}>
              <Text style={{ fontWeight: 'bold' }}>{item.user} </Text>
              {item.caption}
            </Text>

          </View>
        )}
      />

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <Text style={styles.navIcon}>🏠</Text>
        <Text style={styles.navIcon}>🔍</Text>

        <TouchableOpacity onPress={openCamera}>
          <Text style={styles.navIcon}>➕</Text>
        </TouchableOpacity>

        <Text style={styles.navIcon}>🎬</Text>
        <Text style={styles.navIcon}>👤</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FAFAFA'
  },

  header: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: '#ddd'
  },

  logo: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  postCard: {
    backgroundColor: '#FFFFFF',
    margin: 10,
    borderRadius: 10,
    padding: 10,
    borderWidth: 0.5,
    borderColor: '#ddd'
  },

  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },

  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10
  },

  username: {
    fontWeight: 'bold',
    color: 'black'
  },

  postImage: {
    width: '100%',
    height: 300,
    borderRadius: 10
  },

  actions: {
    flexDirection: 'row',
    marginTop: 10
  },

  actionText: {
    marginRight: 15,
    fontSize: 16
  },

  caption: {
    marginTop: 5,
    color: 'black'
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.5,
    borderColor: '#ddd'
  },

  navIcon: {
    fontSize: 24
  }

});