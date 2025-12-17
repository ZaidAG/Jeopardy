import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const JeopardyGame = () => {
  const categories = {
    "Red Flags": [
      { q: "This behavior involves controlling who your partner talks to or where they go", a: "What is isolation/controlling behavior?", points: 100 },
      { q: "When your partner refuses to take responsibility and always blames you", a: "What is deflection/gaslighting?", points: 200 },
      { q: "A pattern where your partner is extremely loving, then hurtful, then apologetic", a: "What is the cycle of abuse?", points: 300 },
      { q: "When someone uses threats or intimidation to get their way", a: "What is coercion/manipulation?", points: 400 },
      { q: "Withholding affection, silent treatment, or stonewalling as punishment", a: "What is emotional withdrawal/abuse?", points: 500 }
    ],
    "Healthy Habits": [
      { q: "Partners do this by clearly expressing their needs and feelings without blame", a: "What is healthy communication?", points: 100 },
      { q: "Each person maintains their own friendships, hobbies, and identity", a: "What is independence/autonomy?", points: 200 },
      { q: "Both partners feel safe expressing disagreement without fear", a: "What is psychological safety?", points: 300 },
      { q: "Making decisions together and valuing each other's input equally", a: "What is mutual respect/partnership?", points: 400 },
      { q: "Acknowledging mistakes, apologizing sincerely, and making changes", a: "What is accountability?", points: 500 }
    ],
    "Communication": [
      { q: "Using 'I feel' statements instead of 'You always' accusations", a: "What are I-statements?", points: 100 },
      { q: "Truly hearing your partner without planning your response", a: "What is active listening?", points: 200 },
      { q: "Setting clear expectations about needs, limits, and deal-breakers", a: "What are boundaries?", points: 300 },
      { q: "Taking time to calm down before discussing heated topics", a: "What is a cooling-off period/time-out?", points: 400 },
      { q: "Checking in regularly about the relationship's health and satisfaction", a: "What are relationship check-ins?", points: 500 }
    ],
    "Building Trust": [
      { q: "Being honest even when it's uncomfortable or difficult", a: "What is transparency/integrity?", points: 100 },
      { q: "Following through on promises and commitments consistently", a: "What is reliability/dependability?", points: 200 },
      { q: "Admitting when you don't know something or made a mistake", a: "What is vulnerability/honesty?", points: 300 },
      { q: "Respecting your partner's privacy while maintaining openness", a: "What is balanced trust?", points: 400 },
      { q: "Demonstrating care through actions, not just words", a: "What is showing up/consistency?", points: 500 }
    ],
    "Conflict Resolution": [
      { q: "Focusing on solving the problem rather than winning the argument", a: "What is collaborative problem-solving?", points: 100 },
      { q: "Avoiding bringing up past grievances during current disagreements", a: "What is staying present/focused?", points: 200 },
      { q: "Finding solutions where both partners' needs are considered", a: "What is compromise/win-win solutions?", points: 300 },
      { q: "Agreeing to disagree on some matters without resentment", a: "What is accepting differences?", points: 400 },
      { q: "Seeking professional help when unable to resolve issues alone", a: "What is couples therapy/counseling?", points: 500 }
    ]
  };

  const [gameStarted, setGameStarted] = useState(false);
  const [numTeams, setNumTeams] = useState(9);
  const [selectedCell, setSelectedCell] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answeredCells, setAnsweredCells] = useState(new Set());
  const [scores, setScores] = useState({});
  const [currentTeam, setCurrentTeam] = useState(1);

  const addTeam = () => {
    if (numTeams < 20) {
      setNumTeams(numTeams + 1);
    }
  };

  const removeTeam = () => {
    if (numTeams > 1) {
      setNumTeams(numTeams - 1);
    }
  };

  const startGame = () => {
    const newScores = {};
    for (let i = 1; i <= numTeams; i++) {
      newScores[`team${i}`] = 0;
    }
    setScores(newScores);
    setGameStarted(true);
    setCurrentTeam(1);
  };

  const handleCellClick = (category, index) => {
    const cellId = `${category}-${index}`;
    if (!answeredCells.has(cellId)) {
      setSelectedCell({ category, index });
      setShowAnswer(false);
    }
  };

  const handleRevealAnswer = () => {
    setShowAnswer(true);
  };

  const handleAnswer = (correct) => {
    if (!selectedCell) return;
    
    const cellId = `${selectedCell.category}-${selectedCell.index}`;
    const points = categories[selectedCell.category][selectedCell.index].points;
    
    if (correct) {
      setScores(prev => ({
        ...prev,
        [`team${currentTeam}`]: prev[`team${currentTeam}`] + points
      }));
    }
    
    setAnsweredCells(prev => new Set([...prev, cellId]));
    setSelectedCell(null);
    setShowAnswer(false);
    setCurrentTeam(currentTeam === numTeams ? 1 : currentTeam + 1);
  };

  const resetGame = () => {
    setSelectedCell(null);
    setShowAnswer(false);
    setAnsweredCells(new Set());
    setGameStarted(false);
    setNumTeams(9);
    setScores({});
    setCurrentTeam(1);
  };

  // Setup Screen
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center p-8">
        <div className="bg-blue-800 rounded-2xl p-12 max-w-2xl w-full shadow-2xl border-4 border-yellow-400">
          <h1 className="text-6xl font-bold text-center text-yellow-400 mb-8 font-serif">
            MARRIAGE JEOPARDY
          </h1>
          
          <div className="bg-blue-900 rounded-lg p-8 mb-8">
            <h2 className="text-2xl text-yellow-400 font-bold mb-6 text-center">
              How many teams are playing?
            </h2>
            
            <div className="flex items-center justify-center gap-6 mb-6">
              <button
                onClick={removeTeam}
                disabled={numTeams <= 1}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-4 rounded-lg transition"
              >
                <Minus size={32} />
              </button>
              
              <div className="bg-blue-800 rounded-lg px-12 py-6 border-4 border-yellow-400">
                <div className="text-6xl font-bold text-yellow-400 text-center">
                  {numTeams}
                </div>
                <div className="text-xl text-white text-center mt-2">
                  {numTeams === 1 ? 'Team' : 'Teams'}
                </div>
              </div>
              
              <button
                onClick={addTeam}
                disabled={numTeams >= 20}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-4 rounded-lg transition"
              >
                <Plus size={32} />
              </button>
            </div>
          </div>
          
          <button
            onClick={startGame}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold text-3xl py-6 rounded-lg transition shadow-lg"
          >
            START GAME
          </button>
        </div>
      </div>
    );
  }

  // Game Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 p-4 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
        <h1 className="text-6xl font-bold text-center text-yellow-400 mb-6 font-serif">
          MARRIAGE JEOPARDY
        </h1>
        
        {/* Game Board */}
        <div className="flex-1 mb-4">
          <div className="grid grid-cols-5 gap-3 h-full">
            {Object.keys(categories).map(category => (
              <div key={category} className="bg-blue-700 text-yellow-400 font-bold text-center p-6 rounded-lg text-lg border-4 border-blue-600 flex items-center justify-center">
                {category}
              </div>
            ))}
            
            {[0, 1, 2, 3, 4].map(index => (
              Object.keys(categories).map(category => {
                const cellId = `${category}-${index}`;
                const isAnswered = answeredCells.has(cellId);
                
                return (
                  <button
                    key={cellId}
                    onClick={() => handleCellClick(category, index)}
                    disabled={isAnswered}
                    className={`rounded-lg font-bold text-4xl transition-all border-4 ${
                      isAnswered 
                        ? 'bg-blue-900/50 text-blue-900 cursor-not-allowed border-blue-900/50' 
                        : 'bg-blue-600 hover:bg-blue-500 text-yellow-400 cursor-pointer border-blue-500 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isAnswered ? '' : `$${categories[category][index].points}`}
                  </button>
                );
              })
            ))}
          </div>
        </div>

        {/* Scoreboard at bottom */}
        <div className="bg-white/10 rounded-lg p-4 border-4 border-yellow-400/50">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-yellow-400 text-lg font-bold">SCOREBOARD</h2>
            <button 
              onClick={resetGame}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded transition"
            >
              End Game
            </button>
          </div>
          
          <div className={`grid gap-2 ${
            numTeams <= 5 ? 'grid-cols-5' :
            numTeams <= 10 ? 'grid-cols-10' :
            'grid-cols-10'
          }`}>
            {Array.from({ length: numTeams }, (_, i) => i + 1).map(teamNum => (
              <div 
                key={teamNum}
                className={`p-2 rounded text-center transition ${
                  currentTeam === teamNum 
                    ? 'bg-yellow-400 text-blue-900 font-bold border-2 border-yellow-300' 
                    : 'bg-white/10 text-white'
                }`}
              >
                <div className="text-xs">T{teamNum}</div>
                <div className="text-lg font-bold">${scores[`team${teamNum}`] || 0}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedCell && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-8 z-50">
          <div className="bg-blue-800 rounded-2xl p-10 max-w-4xl w-full border-4 border-yellow-400">
            <div className="text-yellow-400 text-2xl mb-6 font-bold text-center">
              {selectedCell.category} - ${categories[selectedCell.category][selectedCell.index].points}
            </div>
            <div className="bg-blue-900 p-10 rounded-lg mb-6 text-white text-3xl text-center min-h-40 flex items-center justify-center border-4 border-blue-700">
              {categories[selectedCell.category][selectedCell.index].q}
            </div>
            
            {showAnswer && (
              <div className="bg-blue-700 p-8 rounded-lg mb-6 text-yellow-300 text-2xl text-center border-4 border-blue-600">
                <strong>Answer:</strong> {categories[selectedCell.category][selectedCell.index].a}
              </div>
            )}
            
            <div className="text-center text-white text-2xl mb-6 font-bold">
              Team {currentTeam}'s turn
            </div>
            
            {!showAnswer ? (
              <div className="flex justify-center">
                <button
                  onClick={handleRevealAnswer}
                  className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-12 py-4 rounded-lg text-2xl transition shadow-lg"
                >
                  Reveal Answer
                </button>
              </div>
            ) : (
              <div className="flex gap-6 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-12 py-4 rounded-lg text-2xl transition shadow-lg"
                >
                  Correct
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-12 py-4 rounded-lg text-2xl transition shadow-lg"
                >
                  Incorrect
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JeopardyGame;