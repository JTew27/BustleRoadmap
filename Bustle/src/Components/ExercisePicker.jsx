import { useEffect, useState } from "react"
import { db } from '../db'
import { getMovementNames } from "../utils/workoutUtils"

export function ExercisePicker({ dayId, workoutId, nextPosition, usedExerciseIds, onAdded}){

    const [muscleGroups, setMuscleGroups] = useState([])
    const [dayExercises, setDayExercises] = useState([])
    const [selectedGroup, setSelectedGroup] = useState("")

    const [selectedMovement, setSelectedMovement] = useState("")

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

    const movementNames = getMovementNames(dayExercises, selectedGroup)
    const typeOptions = dayExercises.filter(ex => ex.muscleGroup ===selectedGroup && ex.name === selectedMovement)

    async function addExercise(exercise) {
        await db.workoutExercises.add({
            workoutId,
            exerciseId: exercise.id,
            positionOrder: nextPosition,
            isWarmup: false,
            targetSets: 3,
        })
        onAdded()
    }
    return(
        <div className="exercise-picker">
            <select value={selectedGroup} onChange={(e) => { setSelectedGroup(e.target.value); setSelectedMovement("") }}>
                {muscleGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                ))}
            </select>
            <select value={selectedMovement} onChange={(e) => setSelectedMovement(e.target.value)}>
                <option value="">Choose exercise…</option>
                {movementNames.map(name => (
                    <option key={name} value={name}>{name}</option>
                ))}
            </select>

            {typeOptions.map(ex => (
                <button key={ex.id} onClick={() => addExercise(ex)} disabled={usedExerciseIds.includes(ex.id) } >{ex.type}</button>
            ))}
        </div>
    )
}