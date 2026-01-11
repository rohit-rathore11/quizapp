import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { questions } from '../data/questions';

export default function QuizScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[currentIndex];

  const selectOption = (index) => {
    setAnswers({ ...answers, [currentIndex]: index });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>
        Question {currentIndex + 1}/{questions.length}
      </Text>

      <Text style={styles.question}>
        {currentQuestion.question}
      </Text>

      {currentQuestion.options.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.option,
            answers[currentIndex] === index && styles.selected
          ]}
          onPress={() => selectOption(index)}
        >
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.nav}>
        {currentIndex > 0 && (
          <TouchableOpacity
            onPress={() => setCurrentIndex(currentIndex - 1)}
          >
            <Text style={styles.navText}>Back</Text>
          </TouchableOpacity>
        )}

        {currentIndex < questions.length - 1 ? (
          <TouchableOpacity
            disabled={answers[currentIndex] === undefined}
            onPress={() => setCurrentIndex(currentIndex + 1)}
          >
            <Text style={styles.navText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Result", { answers })
            }
          >
            <Text style={styles.navText}>Submit</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,marginTop:50 },
  progress: { textAlign: 'right', marginBottom: 10 },
  question: { fontSize: 18, marginBottom: 20 },
  option: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10
  },
  selected: { backgroundColor: '#D1E7DD' },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  navText: { fontSize: 16, color: '#007BFF' }
});
