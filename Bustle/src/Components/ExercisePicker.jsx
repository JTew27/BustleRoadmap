import { useEffect, useState } from "react"
import { db } from '../db'

export function ExercisePicker({ dayId, workoutId, nextPosition, onAdded}){

    const [muscleGroups, setMuscleGroups] = useState([])
    const [dayExercises, setDayExercises] = useState([])

    const [selectedGroup, setSelectedGroup] = useState("")

    useEffect(()=> {
        async function loadDay(){
            const day = await db.days.get(dayId)
            const entries = await db.exercises.where ('muscleGroup').anyOf(day.muscleGroups).toArray()


            setMuscleGroups(day.muscleGroups)
            setDayExercises(entries)
            setSelectedGroup(day.muscleGroups[0])
        }
        loadDay()
    }, [dayId]
    )


    return(
        <div className="exercise-picker">
            <select value = {selectedGroup} onChange={(e) => setSelectedGroup(e.target.value)}>
                {muscleGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                ))}
            </select>
            <p>{dayExercises.filter(ex => ex.muscleGroup === selectedGroup).length} exercises</p>
        </div>
    )
}