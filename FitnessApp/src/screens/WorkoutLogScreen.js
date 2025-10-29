import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const WorkoutLogScreen = () => {
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');

  const handleSaveWorkout = () => {
    if (!exercise || !sets || !reps || !weight) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    const workout = { exercise, sets, reps, weight };
    console.log('Workout saved:', workout);
    Alert.alert('Success', 'Workout saved successfully!');
    // Clear the fields after saving
    setExercise('');
    setSets('');
    setReps('');
    setWeight('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Log</Text>
      <TextInput
        style={styles.input}
        placeholder="Exercise Name"
        value={exercise}
        onChangeText={setExercise}
      />
      <TextInput
        style={styles.input}
        placeholder="Sets"
        keyboardType="numeric"
        value={sets}
        onChangeText={setSets}
      />
      <TextInput
        style={styles.input}
        placeholder="Reps"
        keyboardType="numeric"
        value={reps}
        onChangeText={setReps}
      />
      <TextInput
        style={styles.input}
        placeholder="Weight (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />
      <Button
        title="Save Workout"
        onPress={handleSaveWorkout}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
});

export default WorkoutLogScreen;
