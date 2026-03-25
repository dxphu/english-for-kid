import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Zap, Volume2, Star, ArrowRight, Trophy } from 'lucide-react';

const EnglishPathBuilder = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameState, setGameState] = useState('level-select'); // 'level-select', 'playing', 'listening', 'completed'
  const [hints, setHints] = useState(3);
  const [undos, setUndos] = useState(2);
  const [grid, setGrid] = useState([]);
  const [placedPieces, setPlacedPieces] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [stars, setStars] = useState(0);
  const [levelHistory, setLevelHistory] = useState({});
  const audioRef = useRef(null);

  // Level Data
  const levels = {
    1: {
      title: '🚜 Welcome to the Farm',
      theme: 'Animals',
      vocab: ['Dog', 'Cat', 'Chicken', 'Pig', 'Cow', 'Horse', 'Sheep'],
      gridSize: 4,
      pieces: [
        { id: 'p1', type: 'straight-h', emoji: '═' },
        { id: 'p2', type: 'straight-h', emoji: '═' },
        { id: 'p3', type: 'corner-br', emoji: '╔' },
        { id: 'p4', type: 'corner-tr', emoji: '╗' },
        { id: 'p5', type: 't-down', emoji: '╦' }
      ],
      obstacles: [],
      emptyPlots: [{ x: 1, y: 1 }],
      start: { x: 0, y: 0 },
      goal: { x: 3, y: 3 },
      listenWord: 'Dog',
      listenPhrase: 'A dog barks',
      options: [
        { text: '🐕 Dog', correct: true },
        { text: '🐈 Cat', correct: false },
        { text: '🐔 Chicken', correct: false }
      ]
    },
    2: {
      title: '🌸 Garden Paradise',
      theme: 'Flowers & Plants',
      vocab: ['Rose', 'Tulip', 'Sunflower', 'Daisy', 'Grass', 'Tree'],
      gridSize: 5,
      pieces: [
        { id: 'p1', type: 'straight-h', emoji: '═' },
        { id: 'p2', type: 'straight-h', emoji: '═' },
        { id: 'p3', type: 'straight-v', emoji: '║' },
        { id: 'p4', type: 'corner-br', emoji: '╔' },
        { id: 'p5', type: 'corner-tr', emoji: '╗' },
        { id: 'p6', type: 'corner-bl', emoji: '╚' },
        { id: 'p7', type: 't-right', emoji: '╠' }
      ],
      obstacles: [{ x: 2, y: 1 }, { x: 3, y: 2 }],
      emptyPlots: [{ x: 1, y: 2 }],
      start: { x: 0, y: 2 },
      goal: { x: 4, y: 4 },
      listenWord: 'Rose',
      listenPhrase: 'A beautiful rose flower',
      options: [
        { text: '🌹 Rose', correct: true },
        { text: '🌻 Sunflower', correct: false },
        { text: '🌷 Tulip', correct: false }
      ]
    },
    3: {
      title: '👨‍🍳 Chef\'s Kitchen',
      theme: 'Kitchen Items & Food',
      vocab: ['Apple', 'Bread', 'Carrot', 'Cheese', 'Cup', 'Fork', 'Knife', 'Plate', 'Spoon'],
      gridSize: 6,
      pieces: [
        { id: 'p1', type: 'straight-h', emoji: '═' },
        { id: 'p2', type: 'straight-h', emoji: '═' },
        { id: 'p3', type: 'straight-h', emoji: '═' },
        { id: 'p4', type: 'straight-v', emoji: '║' },
        { id: 'p5', type: 'corner-br', emoji: '╔' },
        { id: 'p6', type: 'corner-tr', emoji: '╗' },
        { id: 'p7', type: 'corner-bl', emoji: '╚' },
        { id: 'p8', type: 't-down', emoji: '╦' },
        { id: 'p9', type: 't-right', emoji: '╠' }
      ],
      obstacles: [{ x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 1 }],
      emptyPlots: [{ x: 1, y: 3 }, { x: 2, y: 4 }],
      start: { x: 0, y: 0 },
      goal: { x: 5, y: 5 },
      listenWord: 'Apple',
      listenPhrase: 'I eat a red apple',
      options: [
        { text: '🍎 Apple', correct: true },
        { text: '🍊 Orange', correct: false },
        { text: '🍌 Banana', correct: false },
        { text: '🍇 Grapes', correct: false }
      ]
    },
    4: {
      title: '📚 School Adventures',
      theme: 'School Items & Activities',
      vocab: ['Book', 'Pencil', 'Desk', 'Chair', 'Teacher', 'Student', 'Paint', 'Draw', 'Read', 'Write'],
      gridSize: 7,
      pieces: Array.from({ length: 12 }, (_, i) => ({
        id: `p${i + 1}`,
        type: ['straight-h', 'straight-v', 'corner-br', 'corner-tr', 'corner-bl', 'corner-tl', 't-down', 't-right', 't-left', 't-up'][i % 10],
        emoji: ['═', '║', '╔', '╗', '╚', '╝', '╦', '╠', '╣', '╩'][i % 10]
      })),
      obstacles: [{ x: 2, y: 2 }, { x: 4, y: 3 }, { x: 3, y: 5 }, { x: 5, y: 2 }],
      emptyPlots: [{ x: 1, y: 3 }, { x: 3, y: 4 }, { x: 5, y: 5 }],
      start: { x: 0, y: 3 },
      goal: { x: 6, y: 0 },
      listenWord: 'Book',
      listenPhrase: 'I read a book',
      options: [
        { text: '📖 Book', correct: true },
        { text: '✏️ Pencil', correct: false },
        { text: '📝 Paper', correct: false }
      ]
    },
    5: {
      title: '🏙️ City Exploration',
      theme: 'City & Places',
      vocab: ['Hospital', 'Library', 'Park', 'Market', 'Restaurant', 'Bank', 'Bus Station'],
      gridSize: 8,
      pieces: Array.from({ length: 15 }, (_, i) => ({
        id: `p${i + 1}`,
        type: ['straight-h', 'straight-v', 'corner-br', 'corner-tr', 'corner-bl', 'corner-tl', 't-down', 't-right', 't-left', 't-up'][i % 10],
        emoji: ['═', '║', '╔', '╗', '╚', '╝', '╦', '╠', '╣', '╩'][i % 10]
      })),
      obstacles: [{ x: 2, y: 2 }, { x: 4, y: 3 }, { x: 5, y: 1 }, { x: 3, y: 5 }, { x: 6, y: 4 }, { x: 2, y: 6 }],
      emptyPlots: [{ x: 1, y: 3 }, { x: 3, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 2 }],
      start: { x: 0, y: 0 },
      goal: { x: 7, y: 7 },
      listenWord: 'Hospital',
      listenPhrase: 'The hospital is a big building',
      options: [
        { text: '🏥 Hospital', correct: true },
        { text: '🏦 Bank', correct: false },
        { text: '📚 Library', correct: false },
        { text: '🏪 Market', correct: false }
      ]
    }
  };

  const levelData = levels[currentLevel];

  // Initialize game
  useEffect(() => {
    if (gameState === 'playing') {
      initializeGrid();
      setHints(3);
      setUndos(2);
      setPlacedPieces({});
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  }, [gameState, currentLevel]);

  const initializeGrid = () => {
    const newGrid = Array(levelData.gridSize)
      .fill(null)
      .map(() => Array(levelData.gridSize).fill(null));
    setGrid(newGrid);
  };

  const handleCellClick = (x, y, pieceId) => {
    if (!pieceId) return;

    // Check if cell is valid (not obstacle, not empty plot)
    const isObstacle = levelData.obstacles.some(o => o.x === x && o.y === y);
    const isEmptyPlot = levelData.emptyPlots.some(p => p.x === x && p.y === y);

    if (isObstacle || isEmptyPlot || placedPieces[pieceId]) return;

    const newPlaced = { ...placedPieces, [pieceId]: { x, y } };
    setPlacedPieces(newPlaced);

    // Check if path is complete
    checkPathCompletion(newPlaced);
  };

  const checkPathCompletion = (placed) => {
    // Simplified check - in production would validate actual connectivity
    const totalPieces = levelData.pieces.length;
    const placedCount = Object.keys(placed).length;

    if (placedCount === totalPieces) {
      setTimeout(() => {
        setGameState('listening');
        playSound();
      }, 800);
    }
  };

  const playSound = () => {
    const utterance = new SpeechSynthesisUtterance(levelData.listenWord);
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  };

  const handleAnswer = (isCorrect) => {
    setIsCorrect(isCorrect);
    if (isCorrect) {
      const newStars = Math.min(3, Math.floor(3 - Object.keys(placedPieces).length / 4));
      setStars(newStars);
      setTimeout(() => {
        setLevelHistory({ ...levelHistory, [currentLevel]: newStars });
        setGameState('completed');
      }, 1500);
    }
  };

  // Render level selection
  if (gameState === 'level-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8 overflow-hidden">
        {/* Animated background */}
        <div className="fixed inset-0 -z-10 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              🚀 English Path Builder
            </h1>
            <p className="text-xl text-gray-600">Build paths, learn English, have fun! 🌟</p>
          </div>

          {/* Level Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {Object.entries(levels).map(([levelId, level]) => (
              <div
                key={levelId}
                onClick={() => {
                  setCurrentLevel(parseInt(levelId));
                  setGameState('playing');
                }}
                className="group cursor-pointer relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 duration-300">
                  <div className="text-5xl mb-4">{level.title.split(' ')[0]}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{level.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">Level {levelId}</p>
                  
                  {levelHistory[levelId] && (
                    <div className="flex gap-1 mb-4">
                      {Array(3).fill(0).map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={i < levelHistory[levelId] ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  )}
                  
                  <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-600 transition flex items-center justify-center gap-2">
                    <Play size={18} /> Play
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render gameplay
  if (gameState === 'playing') {
    const unplacedPieces = levelData.pieces.filter(p => !placedPieces[p.id]);
    const progress = Math.floor((Object.keys(placedPieces).length / levelData.pieces.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-6">
          <div className="flex justify-between items-center bg-white rounded-xl p-4 shadow-md">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{levelData.title}</h2>
              <p className="text-gray-600">Level {currentLevel}</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <Zap size={24} className="text-yellow-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{hints} Hints</p>
              </div>
              <div className="text-center">
                <RotateCcw size={24} className="text-blue-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{undos} Undos</p>
              </div>
              <div className="text-center">
                <button
                  onClick={() => {
                    setGameState('level-select');
                    setPlacedPieces({});
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-lg transition"
                >
                  Menu
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6">
          {/* Grid */}
          <div className="col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Progress</span>
                  <span className="text-sm font-semibold text-blue-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Grid Display */}
              <div className="inline-block p-4 bg-blue-50 rounded-lg border-4 border-blue-200">
                {grid.map((row, y) => (
                  <div key={y} className="flex gap-1 mb-1">
                    {row.map((cell, x) => {
                      const isStart = levelData.start.x === x && levelData.start.y === y;
                      const isGoal = levelData.goal.x === x && levelData.goal.y === y;
                      const isObstacle = levelData.obstacles.some(o => o.x === x && o.y === y);
                      const isEmptyPlot = levelData.emptyPlots.some(p => p.x === x && p.y === y);

                      let bgColor = 'bg-white';
                      let content = '';

                      if (isStart) {
                        bgColor = 'bg-green-400';
                        content = '🚀';
                      } else if (isGoal) {
                        bgColor = 'bg-red-400';
                        content = '🎯';
                      } else if (isObstacle) {
                        bgColor = 'bg-gray-400';
                        content = '🌳';
                      } else if (isEmptyPlot) {
                        bgColor = 'bg-gray-200';
                        content = '';
                      }

                      // Find placed piece
                      const placedPieceId = Object.entries(placedPieces).find(
                        ([_, pos]) => pos.x === x && pos.y === y
                      )?.[0];
                      if (placedPieceId) {
                        const piece = levelData.pieces.find(p => p.id === placedPieceId);
                        content = piece.emoji;
                      }

                      return (
                        <div
                          key={`${x}-${y}`}
                          onClick={() => {
                            // Allow clicking to place pieces
                            const selectedPiece = unplacedPieces[0];
                            if (selectedPiece && !isObstacle && !isEmptyPlot) {
                              handleCellClick(x, y, selectedPiece.id);
                            }
                          }}
                          className={`w-12 h-12 flex items-center justify-center text-2xl font-bold rounded-lg cursor-pointer transition border-2 ${bgColor} border-gray-300 hover:border-blue-500`}
                        >
                          {content}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pieces Panel */}
          <div className="bg-white rounded-2xl p-6 shadow-lg h-fit">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Available Pieces</h3>
            <div className="space-y-3">
              {unplacedPieces.map((piece) => (
                <div
                  key={piece.id}
                  className="p-4 bg-blue-100 rounded-lg border-2 border-blue-300 cursor-grab active:cursor-grabbing hover:bg-blue-200 transition"
                >
                  <div className="text-4xl mb-2">{piece.emoji}</div>
                  <p className="text-sm text-gray-700 font-semibold">{piece.type}</p>
                </div>
              ))}
            </div>
            
            {unplacedPieces.length === 0 && (
              <div className="p-4 bg-green-100 rounded-lg border-2 border-green-400 text-center">
                <p className="text-green-800 font-bold">✓ All pieces placed!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render listening game
  if (gameState === 'listening') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-6 animate-bounce">🎧</div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Listen & Guess!</h2>
            <p className="text-xl text-gray-600 mb-8">What word did you hear?</p>

            {/* Play Sound Button */}
            <button
              onClick={playSound}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-xl mb-12 flex items-center gap-3 mx-auto transition transform hover:scale-105"
            >
              <Volume2 size={28} /> Play Sound
            </button>

            {/* Answer Options */}
            <div className="space-y-4 mb-8">
              {levelData.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option.correct)}
                  disabled={isCorrect !== null}
                  className={`w-full p-6 rounded-xl font-bold text-lg transition transform hover:scale-105 ${
                    isCorrect === null
                      ? 'bg-gradient-to-r from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200 text-gray-800 cursor-pointer'
                      : selectedAnswer === option.text
                      ? option.correct
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'
                      : option.correct && isCorrect === false
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {option.text}
                </button>
              ))}
            </div>

            {isCorrect === true && (
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <p className="text-2xl font-bold text-green-600">Correct! Amazing!</p>
              </div>
            )}

            {isCorrect === false && (
              <div className="text-center">
                <p className="text-xl text-red-600 mb-4">Try again!</p>
                <button
                  onClick={() => setIsCorrect(null)}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Render level completed
  if (gameState === 'completed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
            <Trophy size={80} className="text-yellow-500 mx-auto mb-6 animate-bounce" />
            <h2 className="text-5xl font-bold text-gray-800 mb-4">Level Complete!</h2>

            {/* Stars */}
            <div className="flex justify-center gap-4 mb-8">
              {Array(3).fill(0).map((_, i) => (
                <Star
                  key={i}
                  size={48}
                  className={`${
                    i < stars
                      ? 'fill-yellow-400 text-yellow-400 animate-bounce'
                      : 'text-gray-300'
                  }`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>

            <p className="text-2xl font-bold text-gray-800 mb-8">You earned {stars} star{stars !== 1 ? 's' : ''}!</p>

            {/* Buttons */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  if (currentLevel < 5) {
                    setCurrentLevel(currentLevel + 1);
                    setGameState('playing');
                  } else {
                    setGameState('level-select');
                  }
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-8 rounded-xl transition transform hover:scale-105 flex items-center gap-2"
              >
                {currentLevel < 5 ? (
                  <>
                    Next Level <ArrowRight size={20} />
                  </>
                ) : (
                  'Back to Menu'
                )}
              </button>
              <button
                onClick={() => {
                  setGameState('playing');
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-8 rounded-xl transition transform hover:scale-105"
              >
                Retry Level
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default EnglishPathBuilder;
