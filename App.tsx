import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from './audio/audioEngine';
import { DialoguePanel } from './components/DialoguePanel';
import { EndingScreen } from './components/EndingScreen';
import { EscapeBar } from './components/EscapeBar';
import { ExplorationHUD } from './components/ExplorationHUD';
import { GuestbookModal } from './components/GuestbookModal';
import { InventoryModal } from './components/InventoryModal';
import { JournalModal } from './components/JournalModal';
import { MapModal } from './components/MapModal';
import { MissionTrackerBar } from './components/MissionTrackerBar';
import { MobileControls } from './components/MobileControls';
import { OpeningScreen } from './components/OpeningScreen';
import { PauseModal } from './components/PauseModal';
import { DEFAULT_SAVE_STATE, MISSIONS } from './data/gameData';
import { resolveObjectInteraction } from './game/interactionLogic';
import { renderGameWorld } from './game/pixelRenderer';
import {
  AREAS,
  VIEWPORT_HEIGHT,
  VIEWPORT_WIDTH,
  checkPlayerCollision,
  findNearestInteractable,
} from './game/worldMaps';
import { AddressDecoderPuzzle } from './puzzles/AddressDecoderPuzzle';
import { MelodyPuzzle } from './puzzles/MelodyPuzzle';
import { MisfiledLettersPuzzle } from './puzzles/MisfiledLettersPuzzle';
import { Mission2FrequencyTunerPuzzle } from './puzzles/Mission2FrequencyTunerPuzzle';
import { Mission4InstrumentPuzzle } from './puzzles/Mission4InstrumentPuzzle';
import { Mission5FinalDeliveryPuzzle } from './puzzles/Mission5FinalDeliveryPuzzle';
import { ParcelRoutingPuzzle } from './puzzles/ParcelRoutingPuzzle';
import { SecretMailboxPuzzle } from './puzzles/SecretMailboxPuzzle';
import type {
  AreaId,
  AudioSettings,
  DialogueMessage,
  Direction,
  GameSaveState,
  ItemId,
  JournalEntry,
  MissionId,
  ScreenMode,
  WorldObject,
} from './types/game';

const STORAGE_KEY = 'the_last_post_save_v2';

function loadSavedState(): GameSaveState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameSaveState;
    if (!parsed || !parsed.area || !parsed.flags) return null;
    return {
      ...DEFAULT_SAVE_STATE,
      ...parsed,
      flags: { ...DEFAULT_SAVE_STATE.flags, ...parsed.flags },
      journalEntries: parsed.journalEntries || DEFAULT_SAVE_STATE.journalEntries,
    };
  } catch {
    return null;
  }
}

export default function App() {
  const requestedPath =
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/';

  const [savedOnBoot] = useState<GameSaveState | null>(() =>
    typeof window !== 'undefined' ? loadSavedState() : null
  );

  const [screen, setScreen] = useState<ScreenMode>('TITLE');
  const [gameState, setGameState] = useState<GameSaveState>(
    () => savedOnBoot || DEFAULT_SAVE_STATE
  );

  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() =>
    audioEngine.getSettings()
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [activeOverlay, setActiveOverlay] = useState<
    | null
    | 'INVENTORY'
    | 'JOURNAL'
    | 'MAP'
    | 'PAUSE'
    | 'GUESTBOOK'
    | 'PUZZLE_MUSICBOX'
    | 'PUZZLE_FREQUENCY'
    | 'PUZZLE_CONVEYOR'
    | 'PUZZLE_MELODY'
    | 'PUZZLE_INSTRUMENT'
    | 'PUZZLE_FINAL'
    | 'PUZZLE_ADDRESS'
    | 'PUZZLE_SECRET_MAILBOX'
  >(null);
  const [activeDialogue, setActiveDialogue] = useState<DialogueMessage | null>(null);
  const [nearestObj, setNearestObj] = useState<WorldObject | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sceneFade, setSceneFade] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<GameSaveState>(gameState);
  const keysRef = useRef<Set<string>>(new Set());
  const touchDirsRef = useRef<Set<Direction>>(new Set());
  const playerDirRef = useRef<Direction>('down');
  const walkFrameRef = useRef<number>(0);
  const walkAccumRef = useRef<number>(0);
  const stepSoundAccumRef = useRef<number>(0);
  const celebrateTimerRef = useRef<number>(0);
  const nearestObjRef = useRef<WorldObject | null>(null);
  const modalPausedRef = useRef<boolean>(false);

  useEffect(() => {
    stateRef.current = gameState;
    try {
      if (gameState.hasStarted) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
      }
    } catch {
      // Ignore storage errors
    }
  }, [gameState]);

  useEffect(() => {
    modalPausedRef.current = Boolean(activeOverlay || activeDialogue || screen !== 'PLAYING');
    const duckAudio =
      activeOverlay === 'PUZZLE_MUSICBOX' ||
      activeOverlay === 'PUZZLE_FREQUENCY' ||
      activeOverlay === 'PUZZLE_CONVEYOR' ||
      activeOverlay === 'PUZZLE_MELODY' ||
      activeOverlay === 'PUZZLE_INSTRUMENT' ||
      activeOverlay === 'PUZZLE_FINAL';
    audioEngine.setMusicDucked(duckAudio);
  }, [activeOverlay, activeDialogue, screen]);

  const fragmentsCount = useMemo(() => {
    let count = 0;
    if (gameState.inventory.includes('fragment_1')) count++;
    if (gameState.inventory.includes('fragment_2')) count++;
    if (gameState.inventory.includes('fragment_3')) count++;
    if (gameState.inventory.includes('fragment_4')) count++;
    return count;
  }, [gameState.inventory]);

  useEffect(() => {
    audioEngine.setArea(gameState.area);
    audioEngine.setFragmentsCount(fragmentsCount);
  }, [gameState.area, fragmentsCount]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3400);
  }, []);

  const syncAudioSettings = () => {
    setAudioSettings({ ...audioEngine.getSettings() });
  };

  const handleToggleMute = useCallback(() => {
    if (!audioEngine.isUnlocked()) {
      audioEngine.unlock();
    }
    audioEngine.setMuted(!audioEngine.getSettings().muted);
    syncAudioSettings();
  }, []);

  const handleChangeVolume = useCallback((vol: number) => {
    if (!audioEngine.isUnlocked()) {
      audioEngine.unlock();
    }
    audioEngine.setVolume(vol);
    if (vol > 0 && audioEngine.getSettings().muted) {
      audioEngine.setMuted(false);
    }
    syncAudioSettings();
  }, []);

  const triggerAreaTransition = useCallback(
    (targetArea: AreaId, spawnKind: 'default' | 'fromLeft' | 'fromRight' = 'default') => {
      const areaDef = AREAS[targetArea];
      const spawn = areaDef.spawns[spawnKind] || areaDef.spawns.default;
      setSceneFade(true);
      window.setTimeout(() => {
        setGameState((prev) => ({
          ...prev,
          area: targetArea,
          playerX: spawn.x,
          playerY: spawn.y,
        }));
        setSceneFade(false);
      }, 150);
    },
    []
  );

  const grantProgress = useCallback(
    (
      newItems: ItemId[] = [],
      flagUpdates: Partial<GameSaveState['flags']> = {},
      clue?: string,
      journalEntry?: JournalEntry
    ) => {
      setGameState((prev) => {
        const mergedInv = [...prev.inventory];
        for (const id of newItems) {
          if (!mergedInv.includes(id)) mergedInv.push(id);
        }
        const mergedClues = [...prev.discoveredClues];
        if (clue && !mergedClues.includes(clue)) {
          mergedClues.push(clue);
        }
        const mergedJournal = [...prev.journalEntries];
        if (journalEntry && !mergedJournal.some((j) => j.id === journalEntry.id)) {
          mergedJournal.unshift(journalEntry);
        }
        return {
          ...prev,
          inventory: mergedInv,
          flags: { ...prev.flags, ...flagUpdates },
          discoveredClues: mergedClues,
          journalEntries: mergedJournal,
        };
      });
    },
    []
  );

  const markMissionInProgress = useCallback((missionId: MissionId) => {
    setGameState((prev) => {
      const existing = prev.flags.inProgressMissions || [];
      if (existing.includes(missionId)) return prev;
      return {
        ...prev,
        flags: {
          ...prev.flags,
          inProgressMissions: [...existing, missionId],
        },
      };
    });
  }, []);

  const handleInteract = useCallback(() => {
    if (screen !== 'PLAYING') return;

    if (activeDialogue) {
      setActiveDialogue(null);
      return;
    }
    if (activeOverlay) return;

    const target = nearestObjRef.current;
    if (!target) return;

    audioEngine.unlock();
    syncAudioSettings();

    const result = resolveObjectInteraction(target.id, stateRef.current);

    if (result.sfx) {
      audioEngine.playSfx(result.sfx);
    }

    if (result.grantItems || result.flagUpdates || result.clue || result.journalEntry) {
      grantProgress(
        result.grantItems,
        result.flagUpdates,
        result.clue,
        result.journalEntry
      );
      if (result.grantItems && result.grantItems.length > 0) {
        celebrateTimerRef.current = 1100;
      }
    }

    if (result.teleportTo) {
      triggerAreaTransition(result.teleportTo.area, result.teleportTo.spawn);
      return;
    }

    if (result.openMap) {
      setActiveOverlay('MAP');
      return;
    }
    if (result.openGuestbook) {
      setActiveOverlay('GUESTBOOK');
      return;
    }
    if (result.openPuzzle === 'musicbox') {
      markMissionInProgress(1);
      setActiveOverlay('PUZZLE_MUSICBOX');
      return;
    }
    if (result.openPuzzle === 'frequency') {
      markMissionInProgress(2);
      setActiveOverlay('PUZZLE_FREQUENCY');
      return;
    }
    if (result.openPuzzle === 'conveyor') {
      markMissionInProgress(3);
      setActiveOverlay('PUZZLE_CONVEYOR');
      return;
    }
    if (result.openPuzzle === 'melody') {
      markMissionInProgress(4);
      setActiveOverlay('PUZZLE_MELODY');
      return;
    }
    if (result.openPuzzle === 'instrument') {
      setActiveOverlay('PUZZLE_INSTRUMENT');
      return;
    }
    if (result.openPuzzle === 'final') {
      markMissionInProgress(5);
      setActiveOverlay('PUZZLE_FINAL');
      return;
    }
    if (result.openPuzzle === 'address') {
      setActiveOverlay('PUZZLE_ADDRESS');
      return;
    }
    if (result.openPuzzle === 'secret_mailbox') {
      setActiveOverlay('PUZZLE_SECRET_MAILBOX');
      return;
    }
    if (result.dialogue) {
      setActiveDialogue(result.dialogue);
    }
  }, [activeDialogue, activeOverlay, grantProgress, markMissionInProgress, screen, triggerAreaTransition]);

  const handleStartGame = (resumeSaved: boolean) => {
    audioEngine.unlock();
    syncAudioSettings();
    audioEngine.playSfx('bell');

    if (resumeSaved && savedOnBoot) {
      setGameState({ ...savedOnBoot, hasStarted: true });
    } else {
      const fresh: GameSaveState = {
        ...DEFAULT_SAVE_STATE,
        guestbook: gameState.guestbook,
        hasStarted: true,
      };
      setGameState(fresh);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    }
    setActiveOverlay(null);
    setActiveDialogue(null);
    setScreen('PLAYING');
  };

  const handleRestartConfirm = () => {
    const fresh: GameSaveState = {
      ...DEFAULT_SAVE_STATE,
      guestbook: gameState.guestbook,
      hasStarted: true,
    };
    setGameState(fresh);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    setActiveOverlay(null);
    setActiveDialogue(null);
    setScreen('PLAYING');
    showToast('Started a fresh postal shift.');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'PLAYING') return;
      const key = e.key.toLowerCase();

      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (e.key === 'Escape') {
          setActiveOverlay(null);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (activeDialogue) {
          setActiveDialogue(null);
        } else if (activeOverlay) {
          setActiveOverlay(null);
        } else {
          setActiveOverlay('PAUSE');
        }
        return;
      }

      if (key === 'i' && !activeDialogue && (!activeOverlay || activeOverlay === 'INVENTORY')) {
        e.preventDefault();
        audioEngine.playSfx('paper');
        setActiveOverlay((curr) => (curr === 'INVENTORY' ? null : 'INVENTORY'));
        return;
      }

      if (key === 'j' && !activeDialogue && (!activeOverlay || activeOverlay === 'JOURNAL')) {
        e.preventDefault();
        audioEngine.playSfx('paper');
        setActiveOverlay((curr) => (curr === 'JOURNAL' ? null : 'JOURNAL'));
        return;
      }

      if (key === 'm' && !activeDialogue && (!activeOverlay || activeOverlay === 'MAP')) {
        e.preventDefault();
        audioEngine.playSfx('paper');
        setActiveOverlay((curr) => (curr === 'MAP' ? null : 'MAP'));
        return;
      }

      if (
        (key === 'e' || key === ' ' || key === 'enter') &&
        (!activeOverlay || activeDialogue)
      ) {
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        handleInteract();
        return;
      }

      keysRef.current.add(key);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      keysRef.current.clear();
      touchDirsRef.current.clear();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [activeDialogue, activeOverlay, handleInteract, screen]);

  // Canvas 60fps Game Loop
  useEffect(() => {
    if (screen !== 'PLAYING') return;

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      const areaDef = AREAS[s.area];
      let moving = false;

      if (!modalPausedRef.current) {
        const keys = keysRef.current;
        const touch = touchDirsRef.current;

        let dx = 0;
        let dy = 0;
        if (keys.has('w') || keys.has('arrowup') || touch.has('up')) dy -= 1;
        if (keys.has('s') || keys.has('arrowdown') || touch.has('down')) dy += 1;
        if (keys.has('a') || keys.has('arrowleft') || touch.has('left')) dx -= 1;
        if (keys.has('d') || keys.has('arrowright') || touch.has('right')) dx += 1;

        if (dx !== 0 || dy !== 0) {
          moving = true;
          const len = Math.hypot(dx, dy);
          dx /= len;
          dy /= len;

          if (Math.abs(dx) > Math.abs(dy)) {
            playerDirRef.current = dx < 0 ? 'left' : 'right';
          } else {
            playerDirRef.current = dy < 0 ? 'up' : 'down';
          }

          const sprinting = keys.has('shift');
          const speed = sprinting ? 175 : 122;
          const stepX = dx * speed * dt;
          const stepY = dy * speed * dt;

          let nextX = s.playerX;
          let nextY = s.playerY;

          if (!checkPlayerCollision(areaDef, nextX + stepX, nextY)) {
            nextX += stepX;
          }
          if (!checkPlayerCollision(areaDef, nextX, nextY + stepY)) {
            nextY += stepY;
          }

          if (nextX !== s.playerX || nextY !== s.playerY) {
            stateRef.current = { ...s, playerX: nextX, playerY: nextY };
            setGameState((prev) => ({ ...prev, playerX: nextX, playerY: nextY }));
          }

          walkAccumRef.current += dt * (sprinting ? 10 : 7);
          walkFrameRef.current = Math.floor(walkAccumRef.current) % 4;

          stepSoundAccumRef.current += dt;
          if (stepSoundAccumRef.current >= (sprinting ? 0.22 : 0.32)) {
            stepSoundAccumRef.current = 0;
            audioEngine.playSfx('step');
          }
        } else {
          walkFrameRef.current = 0;
        }
      }

      if (celebrateTimerRef.current > 0) {
        celebrateTimerRef.current = Math.max(0, celebrateTimerRef.current - dt * 1000);
      }

      const found = findNearestInteractable(
        areaDef,
        stateRef.current.playerX,
        stateRef.current.playerY
      );
      if (found?.id !== nearestObjRef.current?.id) {
        nearestObjRef.current = found;
        setNearestObj(found);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = false;
          renderGameWorld({
            ctx,
            state: stateRef.current,
            playerDir: playerDirRef.current,
            walkFrame: walkFrameRef.current,
            isMoving: moving,
            celebrateTimer: celebrateTimerRef.current,
            nearestObj: found,
            timeMs: now,
            reducedMotion,
          });
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, screen]);

  const handleTouchDirection = (dir: Direction, pressed: boolean) => {
    if (pressed) {
      touchDirsRef.current.add(dir);
    } else {
      touchDirsRef.current.delete(dir);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FFF1D6] text-[#472B30] ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      <EscapeBar compact={screen === 'PLAYING'} />

      {screen === 'TITLE' && (
        <OpeningScreen
          hasSavedProgress={Boolean(savedOnBoot?.hasStarted)}
          audioSettings={audioSettings}
          reducedMotion={reducedMotion}
          onStartGame={handleStartGame}
          onToggleMute={handleToggleMute}
          onChangeVolume={handleChangeVolume}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
        />
      )}

      {screen === 'PLAYING' && (
        <main className="flex-1 flex flex-col items-center justify-center px-2 py-2.5 sm:px-4 sm:py-3 gap-2">
          <MissionTrackerBar
            flags={gameState.flags}
            fragmentsCount={fragmentsCount}
            onOpenJournal={() => {
              audioEngine.playSfx('paper');
              setActiveOverlay('JOURNAL');
            }}
          />

          <ExplorationHUD
            area={gameState.area}
            inventoryCount={gameState.inventory.length}
            journalCount={gameState.journalEntries.length}
            nearestObj={nearestObj}
            audioSettings={audioSettings}
            onOpenInventory={() => {
              audioEngine.playSfx('paper');
              setActiveOverlay('INVENTORY');
            }}
            onOpenJournal={() => {
              audioEngine.playSfx('paper');
              setActiveOverlay('JOURNAL');
            }}
            onOpenMap={() => {
              audioEngine.playSfx('paper');
              setActiveOverlay('MAP');
            }}
            onOpenPause={() => setActiveOverlay('PAUSE')}
            onToggleMute={handleToggleMute}
            onInteract={handleInteract}
          />

          <div className="relative w-full max-w-[820px] rounded-2xl border-3 border-[#68434A] bg-[#472B30] shadow-xl overflow-hidden">
            <canvas
              ref={canvasRef}
              width={VIEWPORT_WIDTH}
              height={VIEWPORT_HEIGHT}
              className="pixel-canvas block w-full h-auto aspect-[640/416]"
              aria-label="The Last Post exploration world"
            />
            {sceneFade && (
              <div className="absolute inset-0 bg-[#472B30]/75 pointer-events-none transition-opacity duration-150" />
            )}
            {toastMessage && (
              <div
                role="status"
                className="absolute top-3 left-1/2 -translate-x-1/2 max-w-[92%] rounded-xl border-2 border-[#472B30] bg-[#FFF9EB] px-4 py-2 text-xs font-bold text-[#472B30] shadow-lg text-center"
              >
                {toastMessage}
              </div>
            )}
          </div>

          <MobileControls
            onDirectionChange={handleTouchDirection}
            onInteract={handleInteract}
            interactLabel={nearestObj ? nearestObj.promptVerb : null}
          />
        </main>
      )}

      {screen === 'ENDING' && (
        <EndingScreen
          gameState={gameState}
          fragmentsCount={fragmentsCount}
          reducedMotion={reducedMotion}
          onPlayAgain={handleRestartConfirm}
          onExploreAgain={() => {
            setScreen('PLAYING');
            setActiveOverlay(null);
            setActiveDialogue(null);
          }}
        />
      )}

      {/* Dialogue & Overlays */}
      {activeDialogue && (
        <DialoguePanel
          dialogue={activeDialogue}
          onClose={() => setActiveDialogue(null)}
        />
      )}

      {activeOverlay === 'INVENTORY' && (
        <InventoryModal
          inventory={gameState.inventory}
          clues={gameState.discoveredClues}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'JOURNAL' && (
        <JournalModal
          entries={gameState.journalEntries}
          clues={gameState.discoveredClues}
          flags={gameState.flags}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'MAP' && (
        <MapModal
          currentArea={gameState.area}
          flags={gameState.flags}
          onTravel={(area) => {
            audioEngine.playSfx('door');
            triggerAreaTransition(area, 'default');
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'GUESTBOOK' && (
        <GuestbookModal
          notes={gameState.guestbook}
          requestedPath={requestedPath}
          onAddNote={(author, message) => {
            setGameState((prev) => ({
              ...prev,
              guestbook: [
                {
                  id: `gb-${Date.now()}`,
                  author,
                  lostPath: requestedPath,
                  message,
                  dateLabel: 'Just now',
                },
                ...prev.guestbook,
              ],
            }));
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PAUSE' && (
        <PauseModal
          audioSettings={audioSettings}
          reducedMotion={reducedMotion}
          onResume={() => setActiveOverlay(null)}
          onToggleMute={handleToggleMute}
          onChangeVolume={handleChangeVolume}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
          onRestartConfirm={handleRestartConfirm}
        />
      )}

      {/* Five Connected Mission Puzzles + Secret Mailbox & Address Clue Desk */}
      {activeOverlay === 'PUZZLE_MUSICBOX' && (
        <MisfiledLettersPuzzle
          alreadySolved={gameState.flags.mission1MusicBox}
          hasRegisterClue={gameState.flags.inspectedRegister}
          hasShelfClue={
            gameState.flags.shelfClueFound || gameState.inventory.includes('starlight_stamp')
          }
          hasBellClue={gameState.flags.bellRungCount >= 2}
          onSolve={() => {
            celebrateTimerRef.current = 1400;
            grantProgress(
              ['fragment_1', 'workshop_key'],
              { mission1MusicBox: true, musicBoxRestored: true, workshopUnlocked: true },
              'Mission 1 Complete (Sorting Desk): Hidden compartment revealed Brass Workshop Key & Melody Fragment I, plus initials "C.F."',
              {
                id: 'j-m1',
                title: 'Mission 1 Complete · Postal Record Restored',
                source: 'Misfiled Letters Sorting Desk',
                text: 'Sorted all 4 misfiled envelopes and unlocked the hidden brass drawer: Brass Workshop Key & Melody Fragment I recovered! Next: Enter the Delivery Workshop.',
              }
            );
            showToast(`Mission 1 Complete! Next: ${MISSIONS[0].nextObjectiveHint}`);
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_FREQUENCY' && (
        <Mission2FrequencyTunerPuzzle
          alreadySolved={gameState.flags.mission2Frequency}
          hasClue={
            gameState.inventory.includes('operators_note') ||
            gameState.discoveredClues.some((c) => c.includes('Vocal Mid'))
          }
          onSolve={() => {
            celebrateTimerRef.current = 1400;
            grantProgress(
              ['fragment_2'],
              { mission2Frequency: true },
              'Recovered Radio Transmission (440 Hz): "...parcel four-zero-four... Clara F— at house number 404 along Starlight Lane..."',
              {
                id: 'j-m2',
                title: 'Mission 2 Complete · Transmission Recovered',
                source: 'The Broken Signal Receiver',
                text: 'Aligned Vocal Mid + Narrow Lock + 440 Hz. Voice transmission revealed: "...deliver to Clara F— at house number 404 along Starlight Lane..." Next: Route all 3 parcels on the Conveyor.',
              }
            );
            showToast(`Mission 2 Complete! Next: ${MISSIONS[1].nextObjectiveHint}`);
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_CONVEYOR' && (
        <ParcelRoutingPuzzle
          alreadySolved={gameState.flags.mission3RhythmParcel}
          onSolve={() => {
            celebrateTimerRef.current = 1400;
            grantProgress(
              ['fragment_3', 'small_brass_key', 'music_box_key'],
              { mission3RhythmParcel: true, parcelMachineRepaired: true, gardenUnlocked: true },
              'Mission 3 Complete: Routed all 3 parcels on the Impossible Parcel Conveyor! Garden Archway is now open.',
              {
                id: 'j-m3',
                title: 'Mission 3 Complete · Sorting Vault Motif',
                source: 'Impossible Parcel Conveyor',
                text: 'Routed Sage Herb Crate, Brass Register Tin, and Parcel #404 cleanly. Recovered Drawer Pin Key and opened the Music Garden.',
              }
            );
            showToast(`Mission 3 Complete! Next: ${MISSIONS[2].nextObjectiveHint}`);
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_MELODY' && (
        <MelodyPuzzle
          alreadySolved={gameState.flags.mission4Instrument}
          onSolve={() => {
            celebrateTimerRef.current = 1400;
            grantProgress(
              ['fragment_4', 'final_seal'],
              { mission4Instrument: true, melodyCompleted: true },
              'Mission 4 Complete: Restored The Missing Melody (Levels 1–3) at the Garden Chime Altar. Find the Secret Mailbox next!',
              {
                id: 'j-m4',
                title: 'Mission 4 Complete · The Missing Melody Restored',
                source: 'Garden Chime Altar',
                text: 'All 4 melody fragments recovered! Next: Locate the overgrown Secret Mailbox behind the northeast garden hedges to solve the Address Mystery and unlock Mission 5.',
              }
            );
            showToast(`Mission 4 Complete! Next: ${MISSIONS[3].nextObjectiveHint}`);
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_SECRET_MAILBOX' && (
        <SecretMailboxPuzzle
          missions1to4Done={
            gameState.flags.mission1MusicBox &&
            gameState.flags.mission2Frequency &&
            gameState.flags.mission3RhythmParcel &&
            gameState.flags.mission4Instrument
          }
          alreadySolved={gameState.flags.secretMailboxOpened}
          hasStarlightStamp={gameState.inventory.includes('starlight_stamp')}
          clues={gameState.discoveredClues}
          savedAddress={gameState.solvedAddress}
          onSolve={(address) => {
            celebrateTimerRef.current = 1400;
            const bonusItems: ItemId[] = gameState.inventory.includes('starlight_stamp')
              ? ['address_fragment', 'secret_letter']
              : ['address_fragment'];
            setGameState((prev) => ({
              ...prev,
              solvedAddress: address,
            }));
            grantProgress(
              bonusItems,
              { secretMailboxOpened: true, addressRecovered: true },
              `Destination Identified (Secret Mailbox): ${address.recipient} · ${address.houseNumber} ${address.street}.`,
              {
                id: 'j-secret-mystery',
                title: 'Destination Identified · Secret Mailbox Solved',
                source: 'Overgrown Secret Mailbox',
                text: `Connected all clues to decode ${address.recipient} · ${address.houseNumber} ${address.street}. Mission 5 (Starlight Final Mailbox) is now UNLOCKED!`,
              }
            );
            showToast('DESTINATION IDENTIFIED! Mission 5 is now unlocked at the Starlight Final Mailbox!');
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_INSTRUMENT' && (
        <Mission4InstrumentPuzzle
          alreadySolved={gameState.flags.optionalInstrumentPlayed}
          hasOperatorNote={gameState.inventory.includes('operators_note')}
          onSolve={() => {
            celebrateTimerRef.current = 1100;
            grantProgress(
              [],
              { optionalInstrumentPlayed: true },
              'Optional Discovery: Harmonized the Garden Pipe Organ (C4 · E4 · G4).',
              {
                id: 'j-opt-organ',
                title: 'Optional Discovery · Garden Pipe Organ',
                source: 'North Garden Pipe Organ',
                text: 'Tuned all three brass garden pipes to C4 · E4 · G4, filling the hedges with a warm C-major echo.',
              }
            );
            showToast('Optional Discovery: Garden Pipe Organ harmonized!');
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_FINAL' && (
        <Mission5FinalDeliveryPuzzle
          alreadySolved={gameState.flags.mission5FinalDelivery}
          solvedAddress={gameState.solvedAddress}
          onCompleteDelivery={() => {
            const addr = gameState.solvedAddress || {
              recipient: 'Clara Finch',
              houseNumber: '404',
              street: 'Starlight Lane',
            };
            celebrateTimerRef.current = 1600;
            grantProgress(
              [],
              {
                mission5FinalDelivery: true,
                addressRecovered: true,
                finalDeliveryCompleted: true,
              },
              `Mission 5 Complete: Delivered Parcel #404 to ${addr.recipient} at ${addr.houseNumber} ${addr.street}!`,
              {
                id: 'j-m5',
                title: 'Mission 5 Complete · Parcel #404 Delivered',
                source: 'Starlight Final Mailbox',
                text: `Attached the solved label and performed all 4 melody fragments together to deliver Parcel #404 to ${addr.recipient}, ${addr.houseNumber} ${addr.street}.`,
              }
            );
            setGameState((prev) => ({
              ...prev,
              parcelsDeliveredCount: Math.max(1, prev.parcelsDeliveredCount + 1),
            }));
            setActiveOverlay(null);
            setScreen('ENDING');
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'PUZZLE_ADDRESS' && (
        <AddressDecoderPuzzle
          alreadySolved={gameState.flags.addressRecovered}
          clues={gameState.discoveredClues}
          onSolve={() => {
            celebrateTimerRef.current = 1100;
            grantProgress(
              [],
              { addressRecovered: true },
              'Address Desk Note: Clara Finch · 404 Starlight Lane · House of Unfinished Songs.'
            );
            showToast('Address clues organized! Visit the Secret Mailbox behind the northeast hedges.');
          }}
          onClose={() => setActiveOverlay(null)}
        />
      )}
    </div>
  );
}
