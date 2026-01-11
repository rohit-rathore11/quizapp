import { StyleSheet, Text, View } from 'react-native';
import { questions } from '../data/questions';

export default function ResultScreen({ route }) {
  const { answers } = route.params;

  let correctCount = 0;
  let wrongCount = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) {
      correctCount++;
    } else {
      wrongCount++;
    }
  });

  const resultMessage =
    correctCount > 3 ? "You perfom well" : " You need to learn more";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Result Summary</Text>

      <Text style={styles.score}> Correct: {correctCount}</Text>
      <Text style={styles.score}> Wrong: {wrongCount}</Text>

      <Text style={styles.message}>{resultMessage}</Text>

      <View style={styles.divider} />

      {questions.map((q, index) => (
        <View key={q.id} style={styles.answerBox}>
          <Text style={styles.question}>{q.question}</Text>
          <Text>
            Your Answer:{" "}
            {q.options[answers[index]] || "Not Answered"}
          </Text>
          <Text>
            Correct Answer: {q.options[q.correctAnswer]}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,marginTop:50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  score: { fontSize: 18, marginVertical: 5 },
  message: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#2E7D32'
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 15
  },
  answerBox: {
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8
  },
  question: { fontWeight: 'bold' }
});
