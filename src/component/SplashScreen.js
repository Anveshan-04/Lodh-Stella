import React from 'react';
import { StyleSheet, View } from 'react-native';
import Video from 'react-native-video';

const SplashScreen = ({ onVideoEnd }) => {
  return (
    <View style={styles.container}>
      <Video
        source={require('../assets/Load.mp4')} // Your video file
        style={styles.backgroundVideo}
        onEnd={onVideoEnd} // Function to call when the video finishes
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundVideo: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default SplashScreen;