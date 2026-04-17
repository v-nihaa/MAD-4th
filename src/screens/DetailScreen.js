import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function DetailScreen({ route }) {

  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>

      {/* USER */}
      <View style={styles.header}>
        <Image source={{ uri: post.profile }} style={styles.profileImage} />
        <Text style={styles.username}>{post.user}</Text>
      </View>

      {/* IMAGE */}
      <Image source={{ uri: post.postImage }} style={styles.postImage} />

      {/* ACTIONS */}
      <View style={styles.actions}>
        <Text style={styles.icon}>♥</Text>
        <Text style={styles.icon}>💬</Text>
        <Text style={styles.icon}>↗</Text>
      </View>

      {/* DETAILS */}
      <Text style={styles.likes}>❤️ 120 Likes</Text>

      <Text style={styles.caption}>
        <Text style={{ fontWeight: 'bold' }}>{post.user} </Text>
        {post.caption}
      </Text>

      <Text style={styles.comments}>💬 View all comments</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff'
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10
  },

  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10
  },

  username: {
    fontWeight: 'bold',
    fontSize: 16
  },

  postImage: {
    width: '100%',
    height: 350
  },

  actions: {
    flexDirection: 'row',
    padding: 10
  },

  icon: {
    fontSize: 22,
    marginRight: 15
  },

  likes: {
    fontWeight: 'bold',
    paddingHorizontal: 10
  },

  caption: {
    paddingHorizontal: 10,
    marginTop: 5
  },

  comments: {
    paddingHorizontal: 10,
    color: 'gray',
    marginTop: 5
  }

});