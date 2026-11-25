import { describe, test, expect } from 'vitest'
import { workouts, sets } from '../data/sampleData'
import { getPreviousSets, getLastCompleteDate, getRoutineForDay, getLastSets, getCompletedWorkouts, getLastSessionSets, getNextPosition, getPreviousWorkout, buildEntries, attachExercises, groupByExercise, getMovementNames} from './workoutUtils'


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

describe('getCompletedWorkouts', () => {
  test('returns the workouts that have at least one set', () => {
   

    const workouts = [{ id: 101,  date: "2026-10-18" , dayId: 1}]
    const sets =[ { workoutId: 101, exerciseId: 5, setNumber: 3, weight: 10, reps: 7 }]

    const completedWorkouts = getCompletedWorkouts(workouts, sets)

    expect(completedWorkouts).toEqual([{ id:101, date: "2026-10-18", dayId: 1}])
  }
    
  )

  test('returns [] when no workouts have sets', () => {
    const emptySets = []
    const completedWorkouts = getCompletedWorkouts(workouts, emptySets)
    expect(completedWorkouts).toEqual([])
  }
)
test('drops workout when there are no reps in the set', () => {
    const emptyWorkouts = [{id:100, date:'2026-10-16', dayId:1}]
    const sets = [{workoutId: 100, exerciseId:5, setNumber: 1, weight: 15, reps: null}]
    const completedWorkouts = getCompletedWorkouts(emptyWorkouts, sets)
    expect(completedWorkouts).toEqual([])
  } 
)
})

describe('getLastSessionSets', ()=> {

  test('return the sets from the newest previous session', () => {

    const workouts = [
      { id: 1, date: "2026-11-01", dayId: 1 },
      { id: 2, date: "2026-11-05", dayId: 1 },
    ]

    const sets = [
      { workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15,   reps: 8 },
      { workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 17.5, reps: 7 },
    ]

    const result = getLastSessionSets(workouts, sets, {exerciseId: 5, isWarmup:false, excludeWorkoutId:99 })

    expect(result).toEqual([
      {workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 17.5, reps: 7},
    ])

  })

   test('ignores the current workout', () => {

    const workouts = [
      { id: 1, date: "2026-11-01", dayId: 1 },
      { id: 2, date: "2026-11-05", dayId: 1 },
    ]

    const sets = [
      { workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15,   reps: 8 },
      { workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 17.5, reps: 7 },
    ]

    const result = getLastSessionSets(workouts, sets, {exerciseId: 5, isWarmup:false, excludeWorkoutId: 2 })

    expect(result).toEqual([
      {workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15, reps: 8},
    ])

  })

  test('checks warmup', () => {

    const workouts = [
      { id: 1, date: "2026-11-01", dayId: 1 },
      { id: 2, date: "2026-11-05", dayId: 1 },
    ]

    const sets = [
      { workoutId: 1, exerciseId: 5, isWarmup: true, setNumber: 1, weight: 15,   reps: 8 },
      { workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 17.5, reps: 7 },
    ]

    const result = getLastSessionSets(workouts, sets, {exerciseId: 5, isWarmup:true, excludeWorkoutId: 2 })

    expect(result).toEqual([
      {workoutId: 1, exerciseId: 5, isWarmup: true, setNumber: 1, weight: 15, reps: 8},
    ])

  })

  test('ignores sets with no reps', () => {

    const workouts = [
      { id: 1, date: "2026-11-01", dayId: 1 },
      { id: 2, date: "2026-11-05", dayId: 1 },
    ]

    const sets = [
      { workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15,   reps: 8 },
      { workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: null, reps: null },
    ]

    const result = getLastSessionSets(workouts, sets, {exerciseId: 5, isWarmup:false, excludeWorkoutId: 99
     })

    expect(result).toEqual([
      {workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15,   reps: 8 },
    ])

  })

  test('returns [] for an exercise never done before', () => {

    const workouts = [
      { id: 1, date: "2026-11-01", dayId: 1 },
      { id: 2, date: "2026-11-05", dayId: 1 },
    ]

    const sets = [
      { workoutId: 1, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 15,   reps: 8 },
      { workoutId: 2, exerciseId: 5, isWarmup: false, setNumber: 1, weight: 17.5, reps: 7 },
    ]

    const result = getLastSessionSets(workouts, sets, {exerciseId: 1, isWarmup:false, excludeWorkoutId: 99 })

    expect(result).toEqual(
      [],
    )

  })

})

describe ('getNextPosition',()=> {

  test('returns 1 for an empty workout', () => {

    const workouts = []

    const result = getNextPosition(workouts)

    expect(result).toBe(1)
     

  })

  test('returns one more than the highest position', () => {
    
    const workouts = [{ positionOrder: 1}, {positionOrder: 2}]
    const result = getNextPosition(workouts)

    expect(result).toBe(3)
    
  })

  test('uses the highest position, not the count, when there are gaps', () => {

     const workouts = [{ positionOrder: 1}, {positionOrder: 4}]
    const result = getNextPosition(workouts)

    expect(result).toBe(5)
  })


}
)

describe ('getPreviousWorkout', ()=> {

test('returns null when the day has never been finished before',() => {

   const workouts = [
        { id: 1, dayId: 2, date: "2026-11-10", finishedAt: "" },  // A: older, day 2
       
        { id: 3, dayId: 1, date: "2026-11-13", finishedAt: "2026-11-13T10:00:00Z" },  // C: newest overall, but day 1
    ]
   const act = getPreviousWorkout(workouts, 2)

  expect(act).toBe(null)
})

test('returns the most recent finshed workout',() => {

  //three workouts to test
  const workouts = [
        { id: 1, dayId: 2, date: "2026-11-10", finishedAt: "2026-11-10T09:00:00Z" },  // A: older, day 2
        { id: 2, dayId: 2, date: "2026-11-12", finishedAt: "2026-11-12T18:00:00Z" },  // B: newest day 2 ← answer
        { id: 3, dayId: 1, date: "2026-11-13", finishedAt: "2026-11-13T10:00:00Z" },  // C: newest overall, but day 1
    ]

    //Act ask for day 2s 
    const result = getPreviousWorkout(workouts, 2)

    expect(result).toEqual(
      { id: 2, dayId: 2, date: "2026-11-12", finishedAt: "2026-11-12T18:00:00Z"}
    )
})



test('ignores an unfinished workout even if its newer',() => {

const workouts = [
      { id: 1, dayId: 2, date: "2026-11-10", finishedAt: "2026-11-10T09:00:00Z" },  // A: older, day 2
      { id: 2, dayId: 2, date: "", finishedAt: "" },  // B: newest day 2 ← answer
      { id: 3, dayId: 1, date: "2026-11-13", finishedAt: "2026-11-13T10:00:00Z" },  // C: newest overall, but day 1
    ]

const act = getPreviousWorkout(workouts, 2)

expect(act).toEqual({id: 1, dayId: 2, date: "2026-11-10", finishedAt: "2026-11-10T09:00:00Z"})
})

})

describe('buildEntries', () => {

  test('returns [] when there is nothing to copy', () => {
    // ARRANGE: first time doing this day, so there is no previous exercise list
    const sourceEntries = []

    // ACT: copy "nothing" into new workout 9
    const result = buildEntries(sourceEntries, 9)

    // ASSERT: nothing in, nothing out (the new workout starts empty)
    expect(result).toEqual([])
  })

  test('copies each entry into the new workout without its old id', () => {
    // ARRANGE: last time's exercise list (workout 8), exactly as it would come out of the database
    const sourceEntries = [
      // a warm-up card: 1 set
      { id: 21, workoutId: 8, exerciseId: 1,  positionOrder: 1, isWarmup: true,  targetSets: 1, repMin: 6,  repMax: 8 },
      // a working card: 3 sets, different exercise and rep range
      { id: 22, workoutId: 8, exerciseId: 31, positionOrder: 2, isWarmup: false, targetSets: 3, repMin: 10, repMax: 12 },
    ]

    // ACT: copy it into new workout 9
    const result = buildEntries(sourceEntries, 9)

    // ASSERT: worked out by hand. Same two rows, same order, but:
    //   - workoutId is now 9 (the copies belong to the NEW workout)
    //   - NO id (the database will give each copy a fresh one)
    //   - NO repMin / repMax (the rep range is read from the exercise, not stored per card)
    //   - exerciseId, positionOrder, isWarmup and targetSets kept exactly
    expect(result).toEqual([
      { workoutId: 9, exerciseId: 1,  positionOrder: 1, isWarmup: true,  targetSets: 1 },
      { workoutId: 9, exerciseId: 31, positionOrder: 2, isWarmup: false, targetSets: 3 },
    ])
  })

})


describe('attachExercises',() => {

    test('returns [] when the workout has no exercises', () => {
      const entries = []

       const exercises = [
      { id: 1, name: "Bench Press", type: "smith", increment: 2.5, muscleGroup: "Chest" },
      { id: 5, name: "Weighted Pull-ups", type: "bodyweight", increment: 2.5, muscleGroup: "Back" },
    ];

    const result = attachExercises(entries, exercises)

    expect(result).toEqual([])
    })

    test('attaches the matching exercise to each entry', () => {

      const exercises = [
      { id: 1,  name: "Bench Press",    type: "barbell", muscleGroup: "Chest" },
      { id: 31, name: "Cable Pushdown", type: "V-bar",   muscleGroup: "Triceps" },
      { id: 40, name: "Pec Deck",       type: "machine", muscleGroup: "Chest" },   // not used: proves only matches are attached
      ]

    const entries = [
      { id: 23, workoutId: 9, exerciseId: 31, positionOrder: 1 },   // pushdown FIRST: proves it matches by id, not by list order
      { id: 24, workoutId: 9, exerciseId: 1,  positionOrder: 2 },
    ]

    const result = attachExercises(entries,exercises)

    expect(result).toEqual([
       { id: 23, workoutId: 9, exerciseId: 31, positionOrder: 1, exercise: { id:31, name: "Cable Pushdown", type: "V-bar", muscleGroup: "Triceps"}},
      {id: 24, workoutId: 9, exerciseId: 1,  positionOrder: 2, exercise:{ id:1, name:'Bench Press', type: "barbell", muscleGroup: "Chest"} },
    ])
    })
  }
)


describe('groupByExercise', () => {

  // SHARED TEST DATA: two exercise rows, reused by the tests below (the function only reads them)
  const bench    = { id: 1,  name: "Bench Press" }
  const pushdown = { id: 31, name: "Cable Pushdown" }

  // three cards, already sorted by positionOrder, exactly as WorkoutScreen would have them
  const pushdownWorking = { id: 5, exerciseId: 31, positionOrder: 1, isWarmup: false, exercise: pushdown }  // pushdown FIRST
  const benchWarmup     = { id: 6, exerciseId: 1,  positionOrder: 2, isWarmup: true,  exercise: bench }
  const benchWorking    = { id: 7, exerciseId: 1,  positionOrder: 3, isWarmup: false, exercise: bench }

  test('returns [] when there are no cards', () => {
    // ARRANGE: an empty workout
    const cards = []

    // ACT
    const result = groupByExercise(cards)

    // ASSERT: nothing in, nothing out
    expect(result).toEqual([])
  })

  test('puts the warm-up and working entry of one exercise in the same group', () => {
    // ARRANGE: only the two Bench cards
    const cards = [benchWarmup, benchWorking]

    // ACT
    const result = groupByExercise(cards)

    // ASSERT: ONE group (not two), warm-up card in the warmup slot, working card in the working slot
    expect(result).toEqual([
      { exerciseId: 1, exercise: bench, warmup: benchWarmup, working: benchWorking },
    ])
  })

  test('keeps exercises separate, in card order, with no warmup field when there is none', () => {
    // ARRANGE: all three cards; Pushdown is position 1 even though its exerciseId (31) is bigger
    const cards = [pushdownWorking, benchWarmup, benchWorking]

    // ACT
    const result = groupByExercise(cards)

    // ASSERT: TWO groups, Pushdown first (its card came first), and Pushdown has NO warmup field
    expect(result).toEqual([
      { exerciseId: 31, exercise: pushdown, working: pushdownWorking },
      { exerciseId: 1,  exercise: bench,    warmup: benchWarmup, working: benchWorking },
    ])
  })

})


describe('getMovementNames', () => {

  // SHARED TEST DATA: built so bugs show —
  //   Bench Press appears TWICE (barbell + dumbbell), names are NOT in A–Z order,
  //   and a Triceps exercise is mixed in that must never appear under Chest
  const exercises = [
    { id: 1,  name: "Bench Press",         type: "barbell",       muscleGroup: "Chest" },
    { id: 6,  name: "Pec Deck",            type: "machine",       muscleGroup: "Chest" },
    { id: 4,  name: "Bench Press",         type: "dumbbell",      muscleGroup: "Chest" },
    { id: 2,  name: "Incline Bench Press", type: "smith machine", muscleGroup: "Chest" },
    { id: 31, name: "Cable Pushdown",      type: "V-bar",         muscleGroup: "Triceps" },
  ]

  test('returns [] when no exercises are in that group', () => {
    // ACT: no exercise in the list is "Legs"
    const result = getMovementNames(exercises, "Legs")

    // ASSERT: nothing matches, so nothing comes back
    expect(result).toEqual([])
  })

  test('lists each movement once, in A–Z order', () => {
    // ACT: the four Chest exercises (two of them are Bench Press)
    const result = getMovementNames(exercises, "Chest")

    // ASSERT: worked out by hand —
    //   Chest names:          Bench Press, Pec Deck, Bench Press, Incline Bench Press
    //   duplicates removed:   Bench Press, Pec Deck, Incline Bench Press
    //   sorted A–Z:           Bench Press, Incline Bench Press, Pec Deck
    expect(result).toEqual(["Bench Press", "Incline Bench Press", "Pec Deck"])
  })

  test('only includes the chosen muscle group', () => {
    // ACT: ask for Triceps
    const result = getMovementNames(exercises, "Triceps")

    // ASSERT: only the one Triceps movement, none of the Chest names
    expect(result).toEqual(["Cable Pushdown"])
  })

})
