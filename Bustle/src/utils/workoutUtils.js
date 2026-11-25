


export function getPreviousSets(workouts, exerciseId, sets, currentWorkoutId){// return the set for exerciseId from the most recent workout before currentWorkoutId
   //find the current workout date
    const currentWorkout = workouts.find( w=> w.id === currentWorkoutId)

    if (!currentWorkout) return []

    //earlier workouts that included this specifc exercise
    const earlierWorkouts = workouts.filter(w =>
        w.date < currentWorkout.date && 
        sets.some(s=> s.workoutId === w.id && s.exerciseId === exerciseId )
    
    )

    if (earlierWorkouts.length === 0) return []

    //take the most recent
    const newestFirst = earlierWorkouts.toSorted((a,b) => b.date.localeCompare(a.date))
    const previousWorkout = newestFirst[0]

    // get the workouts set for this exercise
    return getSetsForExercise(previousWorkout.id, exerciseId, sets)
}

export function getSetsForExercise(workoutId, exerciseId, sets) {

    const exerciseSets = sets.filter(
        set=> set.workoutId === workoutId && set.exerciseId === exerciseId
    )

    return exerciseSets


}

export function getLastCompleteDate(workouts, dayId){
    const dayWorkouts = workouts.filter(w =>w.dayId === dayId)
    //from workouts keep each w ehere ws dayId equals the dayId given
    if (dayWorkouts.length === 0) return null
    const newestFirst = dayWorkouts.toSorted((a,b) => b.date.localeCompare(a.date))
    

    return newestFirst[0].date
}

export function formatDate(dateString){
    if (dateString === null)return null

    const date = new Date(dateString)

    
    return date.toLocaleDateString("en-GB", { weekday: "short" ,day: "numeric", month: "long"})
}

export function getRoutineForDay(dayId, routine, exercises){
    return routine.filter(item => item.dayId === dayId).sort((a, b) => a.positionOrder - b.positionOrder).map(item => {
        const exercise = exercises.find(ex => ex.id === item.exerciseId)
        return { ...item, exercise }// copy every field of item and add the exercise object to it
    })
}

export function getLastSets(workouts, sets, exerciseId){
     // FILTER + SOME: keep only workouts that have at least one set for this exercise.
    //   .filter → keeps the workouts where the test returns true
    //   .some   → true if ANY set matches both this workout and this exercise
    const workoutsWithExercise = workouts.filter(w =>
        sets.some(s => s.workoutId === w.id && s.exerciseId === exerciseId)
    )

    
    if (workoutsWithExercise.length === 0) return []
    // TOSORTED + LOCALECOMPARE: sort a copy by date, newest first.
    //   b.date.localeCompare(a.date) → b before a = descending order
    const newestFirst = workoutsWithExercise.toSorted((a, b) => b.date.localeCompare(a.date))
    return getSetsForExercise(newestFirst[0].id, exerciseId, sets)
}

export function getTodayDate(){
   
    return new Date().toISOString().split('T')[0] // "YYYY-MM-DD"
}

export function getCompletedWorkouts(workouts, sets){
    return workouts.filter(w => sets.some(s => s.workoutId === w.id && s.reps !== null))
}

export function getLastSessionSets(workouts, sets, {exerciseId, isWarmup, excludeWorkoutId}){


    //keep a set only if all four rules are true
    const matching = sets.filter(s => s.exerciseId === exerciseId &&
        s.isWarmup === isWarmup && s.reps !== null &&
        s.workoutId !== excludeWorkoutId
    )

    if (matching.length === 0) return []

    const workoutWithSets = workouts.filter(w => matching.some(s => s.workoutId === w.id))

    if (workoutWithSets.length === 0)return[]

    //TOSORTED = locale compare a sorted COPY, newset data first (b before a)
    
    const newest = workoutWithSets.toSorted((a,b) => b.date.localeCompare(a.date))[0]
    //[0] newest item is now first in the array

    return matching.filter(s => s.workoutId === newest.id)
    .toSorted((a,b) => a.setNumber - b.setNumber)

}

//When I add an exercise, getNextPosition gives it the next free slot (highest + 1), so its card goes at the bottom and its sets never overwrite another exercise
export function getNextPosition(entries){

    const positions = entries.map(e => e.positionOrder)

    return Math.max(0, ...positions) + 1
}

export function getPreviousWorkout(workouts, dayId){
    
    const dayWorkouts = workouts.filter( w => w.dayId === dayId && w.finishedAt)

    if (dayWorkouts.length === 0){
        return null
    }

    const newestFirst =  dayWorkouts.toSorted((a,b) => b.finishedAt.localeCompare(a.finishedAt))

    return newestFirst[0] // the whole workout object, so the caller gets its id as well as its date
}

export function buildEntries(sourceEntries, workoutId){

    return sourceEntries.map(({exerciseId, positionOrder, isWarmup, targetSets}) =>
    ({
    workoutId,
    exerciseId,
    positionOrder,
    isWarmup,
    targetSets,
    })
    )
}

export function attachExercises(entries, exercises){

 return entries.map(item => {
    //find exercise row whose id matches this entry
        const exercise = exercises.find(ex => ex.id === item.exerciseId)
        return {...item, exercise }// copy every field of item and add the exercise object to it
    })
}

export function groupByExercise(cards){

    const groups = [ ]

    //searches for groups made so far 
    //use of let as could be reassigned on the next line
    for (const card of cards){
        let group = groups.find(g => g.exerciseId === card.exerciseId)
         //if no group create one
         if(!group){
            group = {exerciseId: card.exerciseId, exercise:card.exercise}
            groups.push(group)}
        
        if (card.isWarmup) group.warmup = card
        
        else group.working = card
    }
    return groups
    
}

export function getMovementNames(exercises, muscleGroup){
    const inGroup = exercises.filter(ex => ex.muscleGroup === muscleGroup)

    const names = inGroup.map( ex => ex.name)

    const unique = [...new Set(names)]

    return unique.toSorted((a,b) => a.localeCompare(b))
}