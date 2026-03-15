import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Question, MultipleChoiceQuestion, TrueFalseQuestion, ShortAnswerQuestion } from '../data/questions';
import { BlockMath, InlineMath } from 'react-katex';

interface QuizProps {
  key?: React.Key;
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  onAnswer: (answer: any) => void;
}

export function Quiz({ question, questionIndex, totalQuestions, onAnswer }: QuizProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [tfAnswers, setTfAnswers] = useState<(boolean | null)[]>([null, null, null, null]);
  const [shortAnswer, setShortAnswer] = useState('');

  const renderMath = (text: string) => {
    const parts = text.split(/(\$.*?\$)/g);
    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$')) {
        return <InlineMath key={index} math={part.slice(1, -1)} />;
      }
      return <span key={index}>{part}</span>;
    });
  };

  const handleSubmit = () => {
    if (question.type === 'multiple_choice') {
      if (selectedOption !== null) {
        onAnswer(selectedOption);
        setSelectedOption(null);
      }
    } else if (question.type === 'true_false') {
      if (tfAnswers.every((a) => a !== null)) {
        onAnswer(tfAnswers);
        setTfAnswers([null, null, null, null]);
      }
    } else if (question.type === 'short_answer') {
      if (shortAnswer.trim() !== '') {
        onAnswer(shortAnswer.trim());
        setShortAnswer('');
      }
    }
  };

  const isSubmitDisabled = () => {
    if (question.type === 'multiple_choice') return selectedOption === null;
    if (question.type === 'true_false') return tfAnswers.some((a) => a === null);
    if (question.type === 'short_answer') return shortAnswer.trim() === '';
    return true;
  };

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="bg-white rounded-2xl shadow-xl p-6 md:p-10 w-full max-w-3xl mx-auto"
    >
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-semibold text-indigo-500 uppercase tracking-wider">
          Câu hỏi {questionIndex + 1} / {totalQuestions}
        </span>
        <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {question.topic}
        </span>
      </div>

      <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-6 leading-relaxed">
        {renderMath(question.content)}
      </h2>

      {question.svg && (
        <div className="mb-8 flex justify-center text-indigo-600" dangerouslySetInnerHTML={{ __html: question.svg }} />
      )}

      <div className="mb-8">
        {question.type === 'multiple_choice' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(question as MultipleChoiceQuestion).options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  selectedOption === idx
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <span className="font-bold mr-3">{String.fromCharCode(65 + idx)}.</span>
                {renderMath(option)}
              </button>
            ))}
          </div>
        )}

        {question.type === 'true_false' && (
          <div className="space-y-4">
            {(question as TrueFalseQuestion).statements.map((stmt, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border-2 border-gray-200 bg-gray-50 gap-4">
                <div className="flex-1 text-gray-700">{renderMath(stmt.text)}</div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => {
                      const newAnswers = [...tfAnswers];
                      newAnswers[idx] = true;
                      setTfAnswers(newAnswers);
                    }}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                      tfAnswers[idx] === true
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    Đúng
                  </button>
                  <button
                    onClick={() => {
                      const newAnswers = [...tfAnswers];
                      newAnswers[idx] = false;
                      setTfAnswers(newAnswers);
                    }}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                      tfAnswers[idx] === false
                        ? 'bg-rose-500 text-white'
                        : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    Sai
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {question.type === 'short_answer' && (
          <div>
            <input
              type="text"
              value={shortAnswer}
              onChange={(e) => setShortAnswer(e.target.value)}
              placeholder="Nhập câu trả lời của bạn..."
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg text-gray-800"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isSubmitDisabled()) {
                  handleSubmit();
                }
              }}
            />
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={isSubmitDisabled()}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-xl transition-colors shadow-sm"
        >
          Tiếp tục
        </button>
      </div>
    </motion.div>
  );
}
