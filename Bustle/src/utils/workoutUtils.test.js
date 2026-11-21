import { describe, test, expect } from 'vitest'
import { workouts, sets } from '../data/sampleData'
import { getPreviousSets, getLastCompleteDate, getRoutineForDay, getLastSets, getCompletedWorkouts, getLastSessionSets, getNextPosition, getPreviousWorkout} from './workoutUtils'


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
