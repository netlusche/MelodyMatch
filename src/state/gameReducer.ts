import { GameState, Language, Theme, Player, Song, QuestionStep, GamePhase, Difficulty } from '../types';

export type GameAction =
  | { type: 'CONTINUE_TO_GENRES'; payload: { players: Player[]; totalRounds: number; lang: Language; } }
  | { type: 'START_GAME'; payload: { genres: string[]; difficulty: Difficulty } }
  | { type: 'SET_SONG_POOL'; payload: { songs: Song[] } }
  | { type: 'BEGIN_TURN'; payload: { song: Song } }
  | { type: 'ANSWER_STEP'; payload: { correct: boolean; points: number } }
  | { type: 'NEXT_STEP'; payload: { step: QuestionStep } }
  | { type: 'END_TURN'; payload: { isCorrect: boolean; points: number } }
  | { type: 'NEXT_TURN' }
  | { type: 'GO_TO_SETUP' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'PLAY_AGAIN_SAME'; payload: { pool: Song[] } }
  | { type: 'RESET_GAME' }
  | { type: 'SET_THEME'; payload: { theme: Theme } }
  | { type: 'UPDATE_SONG_YEAR'; payload: { songId: number; year: string } };

export const initialState: GameState = {
  lang: 'en',
  theme: 'default',
  players: [],
  currentPlayerIndex: 0,
  currentRound: 1,
  totalRounds: 10,
  phase: 'LANDING',
  songPool: [],
  currentSong: null,
  currentStep: 'TITLE',
  turnPoints: 0,
  turnResults: { title: 0, artist: 0, year: 0 },
  history: [],
  genres: ['all'],
  difficulty: 'medium',
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'CONTINUE_TO_GENRES':
      return {
        ...state,
        players: action.payload.players,
        totalRounds: action.payload.totalRounds,
        lang: action.payload.lang,
        phase: 'GENRE_SELECTION',
      };
    case 'START_GAME':
      return {
        ...state,
        genres: action.payload.genres,
        difficulty: action.payload.difficulty,
        currentPlayerIndex: 0,
        currentRound: 1,
        phase: 'PASS_DEVICE',
        history: [],
      };
    case 'SET_SONG_POOL':
      return {
        ...state,
        songPool: action.payload.songs,
      };
    case 'BEGIN_TURN':
      return {
        ...state,
        phase: 'QUIZ',
        currentSong: action.payload.song,
        currentStep: 'TITLE',
        turnPoints: 0,
        turnResults: { title: 0, artist: 0, year: 0 },
      };
    case 'ANSWER_STEP': {
      const field = state.currentStep.toLowerCase() as 'title' | 'artist' | 'year';
      return {
        ...state,
        turnPoints: state.turnPoints + action.payload.points,
        turnResults: {
          ...state.turnResults,
          [field]: action.payload.points,
        }
      };
    }
    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: action.payload.step,
      };
    case 'END_TURN': {
      const field = state.currentStep.toLowerCase() as 'title' | 'artist' | 'year';
      const finalTurnPoints = state.turnPoints + action.payload.points;
      const updatedPlayers = state.players.map((p, i) => {
        if (i === state.currentPlayerIndex) {
          return { ...p, score: p.score + finalTurnPoints };
        }
        return p;
      });
      return {
        ...state,
        phase: 'TURN_RESULT',
        players: updatedPlayers,
        turnPoints: finalTurnPoints,
        turnResults: {
          ...state.turnResults,
          [field]: action.payload.points,
        },
        history: state.currentSong
          ? [
              ...state.history,
              {
                song: state.currentSong,
                player: state.players[state.currentPlayerIndex]?.name || `Player ${state.currentPlayerIndex + 1}`,
                points: finalTurnPoints,
                results: {
                  ...state.turnResults,
                  [field]: action.payload.points,
                },
              },
            ]
          : state.history,
      };
    }
    case 'NEXT_TURN': {
      let nextPlayerIndex = state.currentPlayerIndex + 1;
      let nextRound = state.currentRound;
      let nextPhase: GamePhase = 'PASS_DEVICE';

      if (nextPlayerIndex >= state.players.length) {
        nextPlayerIndex = 0;
        nextRound++;
      }

      if (nextRound > state.totalRounds) {
        nextPhase = 'FINAL_RESULTS';
      }

      return {
        ...state,
        currentPlayerIndex: nextPlayerIndex,
        currentRound: nextRound,
        phase: nextPhase,
        currentSong: null,
        turnPoints: 0,
      };
    }
    case 'GO_TO_SETUP':
      return { ...state, phase: 'SETUP' };
    case 'PLAY_AGAIN':
      return {
        ...state,
        currentPlayerIndex: 0,
        currentRound: 1,
        phase: 'SETUP',
        players: state.players.map((p) => ({ ...p, score: 0 })),
        history: [],
      };
    case 'PLAY_AGAIN_SAME':
      return {
        ...state,
        currentPlayerIndex: 0,
        currentRound: 1,
        phase: 'PASS_DEVICE',
        players: state.players.map((p) => ({ ...p, score: 0 })),
        history: [],
        songPool: action.payload.pool,
      };
    case 'RESET_GAME':
      return {
        ...initialState,
        theme: state.theme,
        // Keep the last chosen difficulty for the next game
        difficulty: state.difficulty ?? 'medium',
      };
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload.theme,
      };
    case 'UPDATE_SONG_YEAR': {
      const updatedSongPool = state.songPool.map(s => 
        s.id === action.payload.songId ? { ...s, year: action.payload.year } : s
      );
      const updatedCurrentSong = state.currentSong && state.currentSong.id === action.payload.songId
        ? { ...state.currentSong, year: action.payload.year }
        : state.currentSong;
      return {
        ...state,
        songPool: updatedSongPool,
        currentSong: updatedCurrentSong
      };
    }
    default:
      return state;
  }
};
