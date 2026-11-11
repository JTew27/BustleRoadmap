import { getRoutineForDay} from "../utils/workoutUtils" 
import { exercises, routine } from "../data/sampleData"
import {ExerciseCard} from "./ExerciseCard"
import {db} from '../db'



export function WorkoutScreen({ dayId, workoutId, onFinish }) {
    const dayRoutine = getRoutineForDay(dayId, routine, exercises)

    async function finishWorkout(){
        await db.workouts.update(workoutId, {finishedAt: new Date().toISOString() })

        onFinish()
    }

    return(
        <div className="Workout-card" 
        >
            <h1>Log {dayId} Workout {workoutId}</h1>  
           
            {dayRoutine.map(item => (
                <ExerciseCard key = {item.positionOrder} item = {item} workoutId = {workoutId}/>
            ))}
              
              <button onClick={() => finishWorkout()}> Finish </button>
        </div>
    )
}

