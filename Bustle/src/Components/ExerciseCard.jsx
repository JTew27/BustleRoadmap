import {SetList} from './SetList'
import {db} from '../db'
import { useState } from "react"

// EXERCISECARD: the outer box for one exercise — WHAT it is (name, type, rep range).
// Everything about its SETS (rows, loading, saving, "Previous") lives in SetList.
export function ExerciseCard({ group, workoutId, onChanged, nextPosition }){

    const [menuOpen, setMenuOpen] = useState(false)

    async function addWarmup(){
        await db.workoutExercises.add({
            workoutId,
            exerciseId: group.exerciseId,
            positionOrder: nextPosition,
            isWarmup: true,
            targetSets: 1,
        })
        onChanged()
        setMenuOpen(false)
    }

    async function removeEntry(entry){
        
        await db.sets
            .where({ workoutId: workoutId })
            .and(s => s.positionOrder === entry.positionOrder)
            .delete()

        await db.workoutExercises.delete(entry.id)

    }

    async function removeExercises(){
        if (group.warmup){
            await removeEntry(group.warmup)
        }
        if (group.working){
            await removeEntry(group.working)
        }
        onChanged()
        setMenuOpen(false)
    }
    
    async function removeWarmup(){
        await removeEntry(group.warmup)
        onChanged()
        setMenuOpen(false)
    }

    return(
        <div className="exercise-card">
            {/* group.exercise was attached by attachExercises in WorkoutScreen */}
            <h2>{group.exercise.name} · {group.exercise.type}</h2>
            <p>{group.exercise.repMin}–{group.exercise.repMax} Reps</p>
            <button className="options-button" aria-label="Options" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? "Hide" : "Options"}
            </button>

            {menuOpen && (
                <div className="exercise-card-menu">
                    <button onClick={() => removeExercises()}>Remove Exercise </button> 
                    {/* only one of these two shows: + when there is no warm-up, − when there is */}
                    {!group.warmup && <button onClick={() => addWarmup() }>+ Warm-up</button>}
                    {group.warmup && <button onClick={() => removeWarmup()}>− Warm-up</button>}
                </div>
            )}
            {group.warmup && <SetList item={group.warmup} workoutId={workoutId} />}
            {group.working && <SetList item={group.working} workoutId={workoutId} />}
        </div>
    )
}
