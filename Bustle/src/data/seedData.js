// SEED DATA: the starter rows copied into the database ONCE, on first launch.
// After that the app reads days and exercises from IndexedDB only, never from this file.
// IDs must stay stable: saved workouts point at days by dayId, and saved sets point at exercises by exerciseId.

// EXPORT + ARRAY of OBJECTS: each { } is one row in the `days` table
// ids 1–4 match sampleData.js, because saved workouts already point at them
export const days = [
    { id: 1, name: "Back & Biceps",    muscleGroups: ["Back", "Biceps"] },
    { id: 2, name: "Chest & Tris",     muscleGroups: ["Chest", "Triceps"] },
    { id: 3, name: "Legs & Shoulders", muscleGroups: ["Legs", "Shoulders"] },
    { id: 4, name: "Shoulders & Arms", muscleGroups: ["Shoulders", "Biceps", "Triceps"] },
]

// Each { } is one row in the `exercises` table.
// NAMING RULE: name = the movement (e.g. "Bench Press", "Incline Bench Press", "Cable Pushdown")
//   A different movement (flat vs incline, normal vs reverse curl) = a different NAME.
// type = whatever tells apart rows that share a name. Pick ONE of these rules per movement:
//   1. only the equipment changes → type = equipment
//        Bench Press: "barbell" / "dumbbell" / "smith machine"
//   2. equipment never changes → put it in the NAME, type = attachment
//        Cable Pushdown: "straight bar" / "V-bar" / "rope"
//   3. both change → combine them: "equipment · attachment"
//        Overhead Tricep Extension: "barbell" / "cable · straight bar" / "cable · rope"
// Each name + type pair is its OWN exercise with its OWN id, so history never mixes
//   (e.g. Lateral Raise · dumbbell and Lateral Raise · cable are tracked separately).
// NEVER change an id: saved sets point at exercises by id. Renaming name/type is safe.
// muscleGroup: exactly ONE of "Back", "Biceps", "Chest", "Triceps", "Legs", "Shoulders"
// increment: kg to add when the recommendation says "go up"
// repMin / repMax: default rep range used the first time the exercise is added to a workout
// WEIGHT is not stored here: it's logged on each set. Dumbbells = weight per dumbbell;
//   bodyweight moves = ADDED weight (0 = bodyweight only).
export const exercises = [
    // ids 1–5: SAME exercises as sampleData.js, because saved sets may already point at them
    { id: 1,  name: "Bench Press",               muscleGroup: "Chest",     type: "barbell", increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 2,  name: "Incline Bench Press",       muscleGroup: "Chest",     type: "barbell", increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 3,  name: "Decline Bench Press",       muscleGroup: "Chest",     type: "smith machine", increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 4,  name: "Bench Press",               muscleGroup: "Chest",     type: "dumbbell",      increment: 2,   repMin: 6,  repMax: 8 },
    { id: 5,  name: "Pull-up",                   muscleGroup: "Back",      type: "bodyweight",    increment: 2.5, repMin: 6,  repMax: 12 },
  
    // CHEST
    { id: 6,  name: "Bench Press",               muscleGroup: "Chest",     type: "smith machine",      increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 7,  name: "Incline Bench Press",       muscleGroup: "Chest",     type: "dumbbell",      increment: 2,   repMin: 6,  repMax: 8 },
    { id: 8,  name: "Incline Bench Press",       muscleGroup: "Chest",     type: "smith machine", increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 9,  name: "Decline Bench Press",       muscleGroup: "Chest",     type: "barbell",       increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 10, name: "Pec Deck",                  muscleGroup: "Chest",     type: "machine",       increment: 4,   repMin: 6,  repMax: 10 },
    { id: 11, name: "Incline Chest Press",       muscleGroup: "Chest",     type: "plate loaded",  increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 12, name: "Decline Chest Press",       muscleGroup: "Chest",     type: "plate loaded",  increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 13, name: "Incline Chest Press",       muscleGroup: "Chest",     type: "iso-lateral",   increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 14, name: "Chest Press",               muscleGroup: "Chest",     type: "iso-lateral",   increment: 2.5, repMin: 6,  repMax: 8 },

    // BACK
    { id: 15, name: "Lat Pulldown",              muscleGroup: "Back",      type: "machine",       increment: 4,   repMin: 6,  repMax: 10 },
    { id: 16, name: "Seated Row",                muscleGroup: "Back",      type: "cable · V-bar", increment: 2.5, repMin: 6,  repMax: 10 },
    { id: 17, name: "Lat Pulldown",              muscleGroup: "Back",      type: "wide bar",      increment: 4,   repMin: 6,  repMax: 10 },
    { id: 18, name: "Lat Pulldown",              muscleGroup: "Back",      type: "V-bar",         increment: 4,   repMin: 6,  repMax: 10 },
    { id: 19, name: "Bent Machine Row",          muscleGroup: "Back",      type: "plate loaded",  increment: 4,   repMin: 6,  repMax: 10 },
    { id: 20, name: "Iso Lateral Row",           muscleGroup: "Back",      type: "plate loaded",  increment: 4,   repMin: 6,  repMax: 10 },
    { id: 21, name: "Seated Machine Row",        muscleGroup: "Back",      type: "machine",       increment: 4,   repMin: 6,  repMax: 10 },

    // BICEPS
    { id: 22, name: "Seated Bicep Curl",         muscleGroup: "Biceps",    type: "dumbbell",      increment: 2,   repMin: 6,  repMax: 10 },
    { id: 23, name: "Preacher Curl",             muscleGroup: "Biceps",    type: "machine",       increment: 2.5, repMin: 6,  repMax: 10 },
    { id: 24, name: "Preacher Curl",             muscleGroup: "Biceps",    type: "barbell",       increment: 2.5, repMin: 6,  repMax: 10 },
    { id: 25, name: "Reverse Curl",              muscleGroup: "Biceps",    type: "barbell",       increment: 5,   repMin: 6,  repMax: 10 },
    { id: 26, name: "Bicep Curl",                muscleGroup: "Biceps",    type: "dumbbell",      increment: 2,   repMin: 6,  repMax: 10 },
    { id: 27, name: "Reverse Curl",              muscleGroup: "Biceps",    type: "weight plate",  increment: 2.5, repMin: 6,  repMax: 10 },
    { id: 28, name: "Bicep Curl",                muscleGroup: "Biceps",    type: "cable",         increment: 4,   repMin: 4,  repMax: 10 },
    { id: 29, name: "Reverse Curl",              muscleGroup: "Biceps",    type: "cable · V-bar", increment: 2.5, repMin: 6,  repMax: 10 },

    // TRICEPS
    { id: 30, name: "Cable Pushdown",            muscleGroup: "Triceps",   type: "straight bar",  increment: 2.5, repMin: 10, repMax: 12 },
    { id: 31, name: "Cable Pushdown",            muscleGroup: "Triceps",   type: "V-bar",         increment: 2.5, repMin: 10, repMax: 12 },
    { id: 32, name: "Overhead Tricep Extension", muscleGroup: "Triceps",   type: "cable · straight bar", increment: 2.5, repMin: 10, repMax: 12 },
    { id: 33, name: "Dips",                      muscleGroup: "Triceps",   type: "bodyweight",    increment: 4,   repMin: 6,  repMax: 10 },
    { id: 34, name: "Dip Machine",               muscleGroup: "Triceps",   type: "machine",       increment: 4,   repMin: 6,  repMax: 10 },
    { id: 35, name: "Single Arm Pushdown",       muscleGroup: "Triceps",   type: "cable",         increment: 4,   repMin: 6,  repMax: 10 },
    { id: 36, name: "Overhead Tricep Extension", muscleGroup: "Triceps",   type: "barbell",       increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 52, name: "Cable Pushdown",            muscleGroup: "Triceps",   type: "rope",          increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 53, name: "Overhead Tricep Extension", muscleGroup: "Triceps",   type: "cable · rope",  increment: 2.5, repMin: 6,  repMax: 8 },
    
    // LEGS
    { id: 37, name: "Squat",                     muscleGroup: "Legs",      type: "barbell",       increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 38, name: "Leg Press",                 muscleGroup: "Legs",      type: "machine",       increment: 5,   repMin: 8,  repMax: 10 },
    { id: 39, name: "Deadlift",                  muscleGroup: "Legs",      type: "barbell",       increment: 2.5, repMin: 8,  repMax: 10 },
    { id: 40, name: "Leg Curl",                  muscleGroup: "Legs",      type: "machine",       increment: 2.5, repMin: 10, repMax: 12 },
    { id: 41, name: "hamstring curl",            muscleGroup: "Legs",      type: "machine",       increment: 4,   repMin: 10, repMax: 12 },
    { id: 42, name: "Calf raises",               muscleGroup: "Legs",      type: "machine",       increment: 4,   repMin: 6,  repMax: 12 },
    { id: 43, name: "Hip abductors",             muscleGroup: "Legs",      type: "machine",       increment: 4,   repMin: 6,  repMax: 12 },
    { id: 54, name: "Hip Thrusts",             muscleGroup: "Legs",      type: "machine",       increment: 4,   repMin: 6,  repMax: 12 },
    { id: 55, name: "RDL",                      muscleGroup: "Legs", type: "barbell", increment: 2.5, repMin: 8, repMax: 12 },

    // SHOULDERS
    { id: 44, name: "Shoulder Press",            muscleGroup: "Shoulders", type: "smith machine", increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 45, name: "Lateral Raise",             muscleGroup: "Shoulders", type: "dumbbell",      increment: 1,   repMin: 12, repMax: 15 },
    { id: 46, name: "Lateral Raise",             muscleGroup: "Shoulders", type: "cable",         increment: 1,   repMin: 12, repMax: 15 },
    { id: 47, name: "Rear Delt Fly",             muscleGroup: "Shoulders", type: "cable",         increment: 2,   repMin: 12, repMax: 15 },
    { id: 48, name: "Shoulder Press",            muscleGroup: "Shoulders", type: "plate loaded",  increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 49, name: "Shoulder Press",            muscleGroup: "Shoulders", type: "dumbbell",      increment: 2,   repMin: 6,  repMax: 8 },
    { id: 50, name: "Shoulder Press",            muscleGroup: "Shoulders", type: "barbell",       increment: 2.5, repMin: 6,  repMax: 8 },
    { id: 51, name: "Shoulder Shrugs",           muscleGroup: "Shoulders", type: "machine",       increment: 2,   repMin: 6,  repMax: 8 },
]

