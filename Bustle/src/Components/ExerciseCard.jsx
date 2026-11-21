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
    return(
        <div className="exercise-card">
            {/* item.exercise was attached by attachExercises in WorkoutScreen */}
            <h2>{group.exercise.name}</h2>
            {!group.warmup && <button onClick={() => addWarmup()}>+ Warm-up</button>}
            <p>{group.exercise.type}</p>
            


            {group.warmup && <SetList item={group.warmup} workoutId={workoutId} />}
            {group.working && <SetList item={group.working} workoutId={workoutId} />}
        </div>
    )
}
