// IMPORT: the component that draws one entry's set rows (moved out of this file)
import {SetList} from './SetList'
import {db} from '../db'

// EXERCISECARD: the outer box for one exercise — WHAT it is (name, type, rep range).
// Everything about its SETS (rows, loading, saving, "Previous") lives in SetList.
export function ExerciseCard({ group, workoutId, onChanged, nextPosition }){

    async function addWarmup(){
        await db.workoutExercises.add({
            workoutId,
            exerciseId: group.exerciseId,
            positionOrder: nextPosition,
            isWarmup: true,
            targetSets: 1,
        })
        onChanged()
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
    }
    
    async function removeWarmup(){
        await removeEntry(group.warmup)
        onChanged()
    }

    return(
        <div className="exercise-card">
            {/* group.exercise was attached by attachExercises in WorkoutScreen */}
            {/* HEADING: name · type, so two cards of the same movement (e.g. Lat Pulldown) look different */}
            <h2>{group.exercise.name} · {group.exercise.type}</h2>
            {/* REP RANGE: read from the exercise, never stored on the entry */}
            <p>{group.exercise.repMin}–{group.exercise.repMax} reps</p>

            <button onClick={() => removeExercises()}>Remove</button>
            {/* exactly one of these two shows: + when there is no warm-up, − when there is */}
            {!group.warmup && <button onClick={() => addWarmup()}>+ Warm-up</button>}
            {group.warmup && <button onClick={() => removeWarmup()}>− Warm-up</button>}

            {group.warmup && <SetList item={group.warmup} workoutId={workoutId} />}
            {group.working && <SetList item={group.working} workoutId={workoutId} />}
        </div>
    )
}
