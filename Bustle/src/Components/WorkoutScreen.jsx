import {  attachExercises, groupByExercise, getNextPosition} from "../utils/workoutUtils" 
import {ExerciseCard} from "./ExerciseCard"
import {db} from '../db'
import { useEffect, useState } from "react"
import { ExercisePicker} from "./ExercisePicker"

export function WorkoutScreen({ dayId, workoutId, onFinish, day}) {
    async function finishWorkout(){
        await db.workouts.update(workoutId, {finishedAt: new Date().toISOString() })

        onFinish()
    }
    const [cards, setCards] = useState([])

    const [reloadKey, setReloadKey] = useState(0)
    const reload = () => setReloadKey(k => k + 1)
    const [pickerOpen, setPickerOpen] = useState(false)

     useEffect(() => {
        async function loadWorkoutExercises(){
            const entries= await db.workoutExercises.where({ workoutId}).toArray()
            const allExercises = await db.exercises.toArray()
            const withExercises = attachExercises(entries, allExercises)
            const sorted = withExercises.toSorted((a,b) => a.positionOrder - b.positionOrder)    
            setCards(sorted)
            }
            loadWorkoutExercises()
     }, [workoutId, reloadKey])
     
    
     const groups = groupByExercise(cards)
     const nextPosition = getNextPosition(cards)
     const usedExerciseIds = cards.filter(c => !c.isWarmup).map(c=> c.exerciseId)

    return(
        <div className="Workout-card" 
        >
            <h1>{day.name}</h1>  
           
            {groups.map(group => (
                <ExerciseCard key = {group.exerciseId} group = {group} workoutId = {workoutId} onChanged = {reload} nextPosition = {nextPosition}/>
            ))}

            <button onClick={() => setPickerOpen(!pickerOpen)}>
                {pickerOpen ? "Cancel" : "+ Exercise"}
            </button>
        {pickerOpen && (
            <ExercisePicker
                dayId={dayId}
                workoutId= {workoutId}
                nextPosition={nextPosition}
                usedExerciseIds={usedExerciseIds}
                onAdded={() => {reload(); setPickerOpen(false)}}
                />
                )}
              
              <button className="finish-button" onClick={() => finishWorkout()}> Finish </button>
        </div>
    )
}

