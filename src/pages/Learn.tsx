import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { BookOpen, Headphones, Mic, Book, ChevronRight, ChevronLeft, Play, Volume2, CheckCircle } from 'lucide-react';

const Learn = () => {
  const { module } = useParams<{ module: string }>();
  const [currentModule, setCurrentModule] = useState(module || 'vocabulary');
  const [currentLesson, setCurrentLesson] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const modules = [
    { id: 'vocabulary', name: 'Vocabulary', icon: BookOpen },
    { id: 'grammar', name: 'Grammar', icon: Book },
    { id: 'speaking', name: 'Speaking', icon: Mic },
    { id: 'listening', name: 'Listening', icon: Headphones },
  ];

  const vocabularyLessons = [
    {
      id: 1,
      title: 'Basic Greetings',
      words: [
        { word: 'Hello', translation: '你好', example: 'Hello, how are you?' },
        { word: 'Goodbye', translation: '再见', example: 'Goodbye, see you later!' },
        { word: 'Thank you', translation: '谢谢', example: 'Thank you for your help.' },
        { word: 'Please', translation: '请', example: 'Please pass the salt.' },
        { word: 'Sorry', translation: '对不起', example: 'Sorry for being late.' },
      ],
    },
  ];

  const grammarLessons = [
    {
      id: 1,
      title: 'Present Tense',
      exercises: [
        { question: 'I ___ (be) a student.', options: ['am', 'is', 'are'], correct: 'am' },
        { question: 'You ___ (have) a cat.', options: ['has', 'have', 'is'], correct: 'have' },
        { question: 'He ___ (like) pizza.', options: ['like', 'likes', 'liking'], correct: 'likes' },
        { question: 'We ___ (go) to school.', options: ['goes', 'go', 'going'], correct: 'go' },
        { question: 'They ___ (play) football.', options: ['plays', 'play', 'playing'], correct: 'play' },
      ],
    },
  ];

  const speakingLessons = [
    {
      id: 1,
      title: 'Introductions',
      dialogs: [
        { prompt: 'Hello, my name is John.', audio: 'hello_my_name_is_john.mp3' },
        { prompt: 'Nice to meet you.', audio: 'nice_to_meet_you.mp3' },
        { prompt: 'Where are you from?', audio: 'where_are_you_from.mp3' },
        { prompt: 'I am from China.', audio: 'i_am_from_china.mp3' },
        { prompt: 'What do you do?', audio: 'what_do_you_do.mp3' },
      ],
    },
  ];

  const listeningLessons = [
    {
      id: 1,
      title: 'Daily Conversations',
      audio: 'daily_conversation.mp3',
      questions: [
        { question: 'What is the weather like today?', options: ['Sunny', 'Rainy', 'Cloudy'], correct: 'Sunny' },
        { question: 'What time is the meeting?', options: ['10:00 AM', '2:00 PM', '5:00 PM'], correct: '2:00 PM' },
        { question: 'Where is the nearest coffee shop?', options: ['Next to the bank', 'Opposite the park', 'Near the station'], correct: 'Next to the bank' },
      ],
    },
  ];

  const currentLessonData = {
    vocabulary: vocabularyLessons[currentLesson],
    grammar: grammarLessons[currentLesson],
    speaking: speakingLessons[currentLesson],
    listening: listeningLessons[currentLesson],
  }[currentModule as keyof typeof currentLessonData];

  const handleAnswerChange = (question: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [question]: answer }));
  };

  const handleSubmit = () => {
    setShowResult(true);
  };

  const handleNextLesson = () => {
    setCurrentLesson(prev => (prev + 1) % (currentModule === 'vocabulary' ? vocabularyLessons.length : currentModule === 'grammar' ? grammarLessons.length : currentModule === 'speaking' ? speakingLessons.length : listeningLessons.length));
    setAnswers({});
    setShowResult(false);
  };

  const handlePrevLesson = () => {
    setCurrentLesson(prev => (prev - 1 + (currentModule === 'vocabulary' ? vocabularyLessons.length : currentModule === 'grammar' ? grammarLessons.length : currentModule === 'speaking' ? speakingLessons.length : listeningLessons.length)) % (currentModule === 'vocabulary' ? vocabularyLessons.length : currentModule === 'grammar' ? grammarLessons.length : currentModule === 'speaking' ? speakingLessons.length : listeningLessons.length));
    setAnswers({});
    setShowResult(false);
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Interactive Learning</h1>

        {/* Module Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {modules.map((moduleItem) => {
            const Icon = moduleItem.icon;
            return (
              <button
                key={moduleItem.id}
                onClick={() => {
                  setCurrentModule(moduleItem.id);
                  setCurrentLesson(0);
                  setAnswers({});
                  setShowResult(false);
                }}
                className={`flex flex-col items-center space-y-2 px-6 py-4 rounded-xl transition-all ${currentModule === moduleItem.id ? 'bg-blue-600 text-white' : 'bg-white shadow-sm hover:shadow-md'}`}
              >
                <Icon className="h-8 w-8" />
                <span className="font-medium">{moduleItem.name}</span>
              </button>
            );
          })}
        </div>

        {/* Lesson Content */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">{currentLessonData?.title}</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevLesson}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNextLesson}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Vocabulary Module */}
          {currentModule === 'vocabulary' && currentLessonData && (
            <div className="space-y-6">
              {currentLessonData.words.map((word, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-semibold">{word.word}</h3>
                    <span className="text-gray-600">{word.translation}</span>
                  </div>
                  <p className="text-gray-600 italic">{word.example}</p>
                </div>
              ))}
            </div>
          )}

          {/* Grammar Module */}
          {currentModule === 'grammar' && currentLessonData && (
            <div className="space-y-6">
              {currentLessonData.exercises.map((exercise, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <p className="mb-4">{exercise.question}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {exercise.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleAnswerChange(exercise.question, option)}
                        className={`py-2 px-4 rounded-md border transition-colors ${answers[exercise.question] === option ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {showResult && (
                    <div className="mt-4 p-2 rounded-md bg-green-50 text-green-700 flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Correct answer: {exercise.correct}</span>
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-8">
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                  Check Answers
                </button>
              </div>
            </div>
          )}

          {/* Speaking Module */}
          {currentModule === 'speaking' && currentLessonData && (
            <div className="space-y-6">
              {currentLessonData.dialogs.map((dialog, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <p className="mb-4">{dialog.prompt}</p>
                  <div className="flex items-center space-x-3">
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors">
                      <Play className="h-5 w-5" />
                    </button>
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors">
                      <Mic className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Listening Module */}
          {currentModule === 'listening' && currentLessonData && (
            <div className="space-y-6">
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="mb-4">Listen to the audio and answer the questions</p>
                <div className="flex items-center space-x-3 mb-6">
                  <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                    <Play className="h-6 w-6" />
                  </button>
                  <span className="font-medium">Play Audio</span>
                </div>
                {currentLessonData.questions.map((question, index) => (
                  <div key={index} className="mb-4">
                    <p className="mb-2">{question.question}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {question.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleAnswerChange(question.question, option)}
                          className={`py-2 px-4 rounded-md border transition-colors ${answers[question.question] === option ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {showResult && (
                      <div className="mt-2 p-2 rounded-md bg-green-50 text-green-700 flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4" />
                        <span>Correct answer: {question.correct}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                  Check Answers
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Learn;