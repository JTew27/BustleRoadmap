export const workouts = [
    { id: 101,  date: "2026-10-12", dayId: 1 },
    {id: 102, date: "2026-10-14", dayId: 2},
    { id: 103,  date: "2026-10-15" , dayId: 3},
    { id: 105,  date: "2026-10-18" , dayId: 1}
]

export const sets = [
    // Workout 101: three sets of exercise 5 at 10 kg
    { workoutId: 101, exerciseId: 5, setNumber: 1, weight: 10, reps: 8 },
    { workoutId: 101, exerciseId: 5, setNumber: 2, weight: 10, reps: 8 },
    { workoutId: 101, exerciseId: 5, setNumber: 3, weight: 10, reps: 7 },

     // Workout 102: one set of exercise 8
    { workoutId: 102, exerciseId: 4, setNumber: 1, weight: 25, reps: 10 },

     // Workout 103: three sets of exercise 5 at 15 kg
    { workoutId: 103, exerciseId: 5, setNumber: 1, weight: 15, reps: 6 },
    { workoutId: 103, exerciseId: 5, setNumber: 2, weight: 15, reps: 6 },
    { workoutId: 103, exerciseId: 5, setNumber: 3, weight: 15, reps: 5 },

    // Workout 105: today, one set done so far
    { workoutId: 105, exerciseId: 5, setNumber: 1, weight: 15, reps: 8 },
]

export const days = [
    {id: 1, name: "Back & Biceps" },
    {id: 2, name: "Chest & Tris"},
    {id: 3, name: "Legs & Shoulders"},
    {id: 4, name: "Shoulders & Arms" }
]

export const exercises = [
    {id: 1, name: "Bench Press", type: "smith", increment: 2.5, muscleGroup: "Chest"},
    {id: 2, name: "Incline Bench Press", type: "smith", increment: 2.5, muscleGroup: "Chest"},
    {id: 3, name: "Decline Bench Press", type: "smith", increment: 2.5, muscleGroup: "Chest"},
    {id: 4, name: "Dumbbell Bench Press", type: "dumbbell", increment: 2.5, muscleGroup: "Chest"},
    {id: 5, name: "weighted Pull-ups", type: "bodyweight", increment: 2.5, muscleGroup: "Back"}
]

export const routine = [
    {dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 1, isWarmup: true},
    {dayId: 1, exerciseId: 5, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 2, isWarmup: false},
    {dayId: 2, exerciseId: 1, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 1, isWarmup: false},
    {dayId: 2, exerciseId: 2, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 2, isWarmup: false},
    {dayId: 2, exerciseId: 3, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 3, isWarmup: false},
    {dayId: 2, exerciseId: 4, targetSets: 3, repMin: 6, repMax: 8, positionOrder: 4, isWarmup: false}
]
