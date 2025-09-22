import { WebView } from 'react-native-webview';
import { StyleSheet, View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <StatusBar style="auto" />
        <iframe
          src="http://192.168.1.158:8080"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          title="React App"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <WebView
        source={{ uri: 'http://192.168.1.158:8080' }} // Vite'ın çalıştığı port
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
