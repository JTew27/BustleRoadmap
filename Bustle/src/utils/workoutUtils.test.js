import { describe, test, expect } from 'vitest'
import { workouts, sets } from '../data/sampleData'
import { getPreviousSets, getLastCompleteDate, getRoutineForDay, getLastSets} from './workoutUtils'


describe('getPreviousSets', () => {
  test('returns [] when the workout does not exist', () => {
    const result = getPreviousSets(workouts, 5, sets, 999)
    expect(result).toEqual([])
  })

  test('returns sets from the only earlier workout with that exercise', () => {
    const result = getPreviousSets(workouts, 5, sets, 103)
    expect(result).toEqual([
    { workoutId: 101, exerciseId: 5, setNumber: 1, weight: 10, reps: 8 },
    { workoutId: 101, exerciseId: 5, setNumber: 2, weight: 10, reps: 8 },
    { workoutId: 101, exerciseId: 5, setNumber: 3, weight: 10, reps: 7 },
])
  })

test('skips earlier workouts that did not include the exercise', () => {
    const result = getPreviousSets(workouts, 4, sets, 103)
    expect(result).toEqual([ { workoutId: 102, exerciseId: 4, setNumber: 1, weight: 25, reps: 10 },
])   
})

test('returns [] the first time an exercise is ever done', () => {
  const result = getPreviousSets(workouts, 5, sets, 101)
  expect(result).toEqual([])
})

test('does not count the current workout as previous', () => {
  const result = getPreviousSets(workouts, 4, sets, 102)
  expect(result).toEqual([])   // 102 is the only workout with exercise 4
})

test('returns [] for an exercise that has never been done', () => {
  const result = getPreviousSets(workouts, 99, sets, 103)
  expect(result).toEqual([])
})
})


describe('getLastCompleteDate', () => {

    test('returns the most recent date when a day was trained more thna once', () => {
        expect(getLastCompleteDate(workouts, 1)).toBe('2026-10-18')
    })

    test('returns the date for a day was trained once', () => {
        expect(getLastCompleteDate(workouts, 2)).toBe('2026-10-14')
    })

    test('returns null for a day that has never been trained', () => {
        expect(getLastCompleteDate(workouts, 4)).toBe(null)
    })
})

describe('getRoutineForDay', () => {

  test('returns the routine for a given day with exercise details', () => {
    const routine = [
     
      { dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 2, isWarmup: false },
       { dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 1, isWarmup: true },
      { dayId: 2, exerciseId: 1, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 1, isWarmup: false },
    ];

    const exercises = [
      { id: 1, name: "Bench Press", type: "smith", increment: 2.5, muscleGroup: "Chest" },
      { id: 5, name: "Weighted Pull-ups", type: "bodyweight", increment: 2.5, muscleGroup: "Back" },
    ];
    expect(getRoutineForDay(1, routine, exercises)).toEqual([
      { dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 1, isWarmup: true, exercise: { id: 5, name: "Weighted Pull-ups", type: "bodyweight", increment: 2.5, muscleGroup: "Back" } },
      { dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 2, isWarmup: false, exercise: { id: 5, name: "Weighted Pull-ups", type: "bodyweight", increment: 2.5, muscleGroup: "Back" } },
    ]);
  });
} )

describe('getLastSets', () => {
  test('returns the sets from the most recent workout that included the exercise', () => {
    expect(getLastSets(workouts, sets, 5)).toEqual([
      { workoutId: 105, exerciseId: 5, setNumber: 1, weight: 15, reps: 8 }  
    ])
  })

  test('returns [] for an exercise never done', () => {
    expect(getLastSets(workouts, sets, 99)).toEqual([])
  })
}
)
