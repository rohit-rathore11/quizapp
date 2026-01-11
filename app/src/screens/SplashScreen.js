import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}> Quiz App</Text>
      <Text style={styles.desc}>
        Test your knowledge let's play
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Quiz")}
      >
        <Text style={styles.btnText}>Start Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { fontSize: 32, fontWeight: 'bold' },
  desc: { marginVertical: 20, fontSize: 16, textAlign: 'center' },
  button: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8 },
  btnText: { color: '#fff', fontSize: 16 }
});
