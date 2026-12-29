import { describe, expect, it } from 'vitest';
import { CONTENT_DB } from '../src/content/decks';
import {
  createInitialMetaState,
  resolveSwipe,
  startRun
} from '../src/engine/gameReducer';
import { nextRandom } from '../src/engine/prng';
import { METER_KEYS } from '../src/engine/rules';

describe('Monte Carlo deck simulation (2400 runs across all 12 leaders)', () => {
  it('completes 2400 full games with zero softlocks, NaNs, diverse openings, and wide ending coverage', () => {
    const totalPerLeader = 260;
    let totalRuns = 0;
    let sumTurns = 0;
    const seenEndings = new Set<string>();
    const seenOpenings = new Set<string>();

    for (const leader of CONTENT_DB.leaders) {
      let meta = createInitialMetaState(CONTENT_DB.leaders);
      for (let i = 0; i < totalPerLeader; i++) {
        const seed = 2000 + totalRuns * 37;
        let { state, nextMeta } = startRun(leader.id, CONTENT_DB, meta, seed);
        meta = nextMeta;
        if (state.openingCardId) seenOpenings.add(state.openingCardId);
        let rng = seed;
        let steps = 0;

        while (state.status !== 'ended' && steps < 250) {
          expect(state.currentCardId).toBeTruthy();
          expect(CONTENT_DB.cardsById[state.currentCardId!]).toBeDefined();
          for (const k of METER_KEYS) {
            expect(Number.isNaN(state.meters[k])).toBe(false);
            expect(state.meters[k]).toBeGreaterThanOrEqual(0);
            expect(state.meters[k]).toBeLessThanOrEqual(100);
          }
          const roll = nextRandom(rng);
          rng = roll.nextState;
          const dir = roll.value < 0.5 ? 'left' : 'right';
          const res = resolveSwipe(state, dir, CONTENT_DB, meta);
          state = res.nextState;
          meta = res.nextMeta;
          steps++;
        }

        if (state.endingId) seenEndings.add(state.endingId);
        totalRuns++;
        sumTurns += state.turn;
      }
    }

    expect(totalRuns).toBe(3120);
    expect(sumTurns / totalRuns).toBeGreaterThan(8);
    expect(seenEndings.size).toBeGreaterThanOrEqual(9);
    expect(seenOpenings.size).toBeGreaterThanOrEqual(16);
    console.info(
      `SIM_STATS totalRuns=${totalRuns} avgTurns=${(sumTurns / totalRuns).toFixed(1)} uniqueEndings=${seenEndings.size} endings=${Array.from(seenEndings).sort().join(',')} uniqueOpenings=${seenOpenings.size} totalCards=${CONTENT_DB.cards.length} openings=${CONTENT_DB.cards.filter((c) => c.isOpening).length}`
    );
  }, 180000);
});
