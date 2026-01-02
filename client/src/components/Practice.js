import React, { useState, useEffect } from 'react';

function Practice() {
  const [currentExercise, setCurrentExercise] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [exerciseType, setExerciseType] = useState('vocabulary');
  const [difficulty, setDifficulty] = useState('easy');

  const exerciseTypes = [
    { id: 'vocabulary', name: 'Vocabulary' },
    { id: 'grammar', name: 'Grammar' },
    { id: 'listening', name: 'Listening' },
    { id: 'reading', name: 'Reading' }
  ];

  const difficulties = [
    { id: 'easy', name: 'Easy' },
    { id: 'medium', name: 'Medium' },
    { id: 'hard', name: 'Hard' }
  ];

  const generateExercise = () => {
    // This would be replaced with actual API calls to get exercises
    const exercises = {
      vocabulary: {
        question: "What is the meaning of 'perseverance'?",
        options: ['Giving up easily', 'Continuing despite difficulties', 'Being lazy', 'Making mistakes'],
        correct: 1
      },
      grammar: {
        question: "Choose the correct sentence:",
        options: [
          "She don't like apples",
          "She doesn't likes apples",
          "She doesn't like apples",
          "She don't likes apples"
        ],
        correct: 2
      },
      listening: {
        question: "Listen to the audio and choose the correct word:",
        audio: "example.mp3",
        options: ['Cat', 'Hat', 'Bat', 'Mat'],
        correct: 0
      },
      reading: {
        question: "Read the text and answer: What is the main idea?",
        text: "The quick brown fox jumps over the lazy dog. The dog didn't even notice.",
        options: ['The fox is quick', 'The dog is lazy', 'The fox jumped over the dog', 'The dog is brown'],
        correct: 2
      }
    };

    setCurrentExercise(exercises[exerciseType]);
  };

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === currentExercise.correct) {
      setScore(score + 10);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
    generateExercise();
  };

  useEffect(() => {
    generateExercise();
  }, [exerciseType, difficulty]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Practice Mode</h1>
        <p className="text-xl text-gray-300">Improve your English skills</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Exercise Settings */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Exercise Type</label>
              <select
                className="w-full bg-gray-700 rounded p-2"
                value={exerciseType}
                onChange={(e) => setExerciseType(e.target.value)}
              >
                {exerciseTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Difficulty</label>
              <select
                className="w-full bg-gray-700 rounded p-2"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                {difficulties.map((diff) => (
                  <option key={diff.id} value={diff.id}>
                    {diff.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Exercise Area */}
        <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xl">Score: {score}</div>
            <div className="text-xl">Streak: {streak}</div>
          </div>

          {currentExercise && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold">{currentExercise.question}</h3>
              {currentExercise.text && (
                <div className="bg-gray-700 p-4 rounded">
                  <p>{currentExercise.text}</p>
                </div>
              )}
              {currentExercise.audio && (
                <audio controls className="w-full">
                  <source src={currentExercise.audio} type="audio/mpeg" />
                </audio>
              )}
              <div className="grid grid-cols-2 gap-4">
                {currentExercise.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Practice; 