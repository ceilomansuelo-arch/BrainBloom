import React, { useState } from 'react';
import { BottomTabBar, type TabId } from './components/BottomTabBar';
import { OfflineIndicator } from './components/PWAStatus';
import { GAMES_REGISTRY, type GameEntry, type VideoItem } from './data/content';
import { calculateStars } from './data/quizGenerators';
import { useAppState } from './hooks/useAppState';
import { GamesScreen } from './screens/GamesScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LearnLettersScreen } from './screens/LearnLettersScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { QuizScreen } from './screens/QuizScreen';
import { RewardScreen } from './screens/RewardScreen';
import { TracingScreen } from './screens/TracingScreen';
import { VideoPlayerScreen } from './screens/VideoPlayerScreen';
import { VideosScreen } from './screens/VideosScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { WordCombosScreen } from './screens/WordCombosScreen';
import type { CategoryId } from './tokens';

type ActiveRoute =
  | { type: 'tab'; tab: TabId }
  | { type: 'learn-letters' }
  | { type: 'word-combos' }
  | { type: 'tracing'; game: GameEntry; runKey: number }
  | { type: 'quiz'; game: GameEntry; runKey: number }
  | { type: 'reward'; game: GameEntry; starsEarned: 1 | 2 | 3 }
  | { type: 'video-player'; video: VideoItem; returnTab: TabId };

export default function App() {
  const { progress, setName, recordGameComplete, resetProgress } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('abc');
  const [completedByCategory, setCompletedByCategory] = useState<Record<CategoryId, string[]>>({
    abc: [],
    numbers: [],
    animals: [],
    shapes: [],
  });
  const [route, setRoute] = useState<ActiveRoute>({ type: 'tab', tab: 'home' });

  const handleSelectTab = (tab: TabId) => {
    setRoute({ type: 'tab', tab });
  };

  const handleSelectCategoryFromHome = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setRoute({ type: 'tab', tab: 'games' });
  };

  const handlePlayGame = (game: GameEntry) => {
    if (game.mode === 'learn-letters') {
      setRoute({ type: 'learn-letters' });
    } else if (game.mode === 'word-combos') {
      setRoute({ type: 'word-combos' });
    } else if (game.mode === 'tracing') {
      setRoute({ type: 'tracing', game, runKey: Date.now() });
    } else {
      setRoute({ type: 'quiz', game, runKey: Date.now() });
    }
  };

  const markCategoryGameDone = (game: GameEntry) => {
    setCompletedByCategory((prev) => {
      const existing = prev[game.category] ?? [];
      if (existing.includes(game.id)) return prev;
      return {
        ...prev,
        [game.category]: [...existing, game.id],
      };
    });
  };

  const handleQuizComplete = (game: GameEntry, misses: number, roundsPlayed: number) => {
    const starsEarned = calculateStars(misses);
    recordGameComplete(game.id, starsEarned, roundsPlayed, misses);
    markCategoryGameDone(game);
    setRoute({ type: 'reward', game, starsEarned });
  };

  const handleTracingComplete = (game: GameEntry, roundsPlayed: number) => {
    recordGameComplete(game.id, 3, roundsPlayed, 0);
    markCategoryGameDone(game);
    setRoute({ type: 'reward', game, starsEarned: 3 });
  };

  const handleReset = () => {
    resetProgress();
    setSelectedCategory('abc');
    setCompletedByCategory({ abc: [], numbers: [], animals: [], shapes: [] });
    setRoute({ type: 'tab', tab: 'home' });
  };

  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-gradient-to-br from-[#D8F1FF] via-[#EAF5FF] to-[#DFFAE9]">
      <div className="relative flex h-[100dvh] w-full max-w-[420px] flex-col overflow-hidden bg-gradient-to-b from-[#EAF6FF] via-[#F7FAFF] to-[#FFF9F1] sm:my-4 sm:h-[calc(100dvh-2rem)] sm:max-h-[860px] sm:rounded-[36px] sm:border-[6px] sm:border-white sm:shadow-2xl">
        <OfflineIndicator />

        {!progress.name ? (
          <WelcomeScreen
            onStart={() => {
              setName('Little Learner');
              setRoute({ type: 'tab', tab: 'home' });
            }}
          />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto pt-[env(safe-area-inset-top)]">
              {route.type === 'tab' && route.tab === 'home' && (
                <HomeScreen
                  name={progress.name}
                  onSelectCategory={handleSelectCategoryFromHome}
                  onSelectVideo={(video) =>
                    setRoute({ type: 'video-player', video, returnTab: 'home' })
                  }
                  onSeeAllVideos={() => handleSelectTab('videos')}
                />
              )}

              {route.type === 'tab' && route.tab === 'games' && (
                <GamesScreen
                  selectedCategory={selectedCategory}
                  completedGameIds={completedByCategory[selectedCategory] ?? []}
                  onSelectCategory={setSelectedCategory}
                  onPlayGame={handlePlayGame}
                  onBack={() => handleSelectTab('home')}
                />
              )}

              {route.type === 'tab' && route.tab === 'videos' && (
                <VideosScreen
                  onSelectVideo={(video) =>
                    setRoute({ type: 'video-player', video, returnTab: 'videos' })
                  }
                />
              )}

              {route.type === 'tab' && route.tab === 'progress' && (
                <ProgressScreen
                  progress={progress}
                  onResetProgress={handleReset}
                />
              )}

              {route.type === 'learn-letters' && (
                <LearnLettersScreen
                  onBack={() => setRoute({ type: 'tab', tab: 'games' })}
                />
              )}

              {route.type === 'word-combos' && (
                <WordCombosScreen
                  onBack={() => setRoute({ type: 'tab', tab: 'games' })}
                />
              )}

              {route.type === 'tracing' && (
                <TracingScreen
                  key={`${route.game.id}-${route.runKey}`}
                  game={route.game}
                  onBack={() => setRoute({ type: 'tab', tab: 'games' })}
                  onComplete={(roundsPlayed) =>
                    handleTracingComplete(route.game, roundsPlayed)
                  }
                />
              )}

              {route.type === 'quiz' && (
                <QuizScreen
                  key={`${route.game.id}-${route.runKey}`}
                  game={route.game}
                  onBack={() => setRoute({ type: 'tab', tab: 'games' })}
                  onComplete={(misses, roundsPlayed) =>
                    handleQuizComplete(route.game, misses, roundsPlayed)
                  }
                />
              )}

              {route.type === 'reward' && (() => {
                const catPlayable = GAMES_REGISTRY.filter(
                  (g) => g.category === route.game.category && (g.mode === 'quiz' || g.mode === 'tracing')
                );
                const doneIds = completedByCategory[route.game.category] ?? [];
                const finishedCount = catPlayable.filter((g) => doneIds.includes(g.id)).length;
                const nextGame = catPlayable.find((g) => !doneIds.includes(g.id));

                return (
                  <RewardScreen
                    name={progress.name}
                    game={route.game}
                    starsEarned={route.starsEarned}
                    finishedCount={finishedCount}
                    totalCount={catPlayable.length}
                    nextGame={nextGame}
                    onNextGame={(g) => handlePlayGame(g)}
                    onContinue={() => {
                      if (!nextGame) {
                        setCompletedByCategory((prev) => ({
                          ...prev,
                          [route.game.category]: [],
                        }));
                      }
                      setRoute({ type: 'tab', tab: 'games' });
                    }}
                    onPlayAgain={() => {
                      if (!nextGame) {
                        setCompletedByCategory((prev) => ({
                          ...prev,
                          [route.game.category]: [],
                        }));
                      }
                      setRoute({
                        type: route.game.mode === 'tracing' ? 'tracing' : 'quiz',
                        game: route.game,
                        runKey: Date.now(),
                      });
                    }}
                  />
                );
              })()}

              {route.type === 'video-player' && (
                <VideoPlayerScreen
                  video={route.video}
                  onBack={() => setRoute({ type: 'tab', tab: route.returnTab })}
                  onSelectVideo={(nextVideo) =>
                    setRoute({
                      type: 'video-player',
                      video: nextVideo,
                      returnTab: route.returnTab,
                    })
                  }
                />
              )}
            </div>

            {route.type === 'tab' && (
              <BottomTabBar activeTab={route.tab} onSelectTab={handleSelectTab} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
