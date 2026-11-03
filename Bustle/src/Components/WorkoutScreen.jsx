import { getRoutineForDay} from "../utils/workoutUtils" 
import { exercises, routine } from "../data/sampleData"
import {ExerciseCard} from "./ExerciseCard"



export function WorkoutScreen({ dayId}){
    const dayRoutine = getRoutineForDay(dayId, routine, exercises)
    return(
        <div className="Workout-card" 
        >
            <h1>Log {dayId}</h1>  
           
            {dayRoutine.map(item => (
                <ExerciseCard key = {item.positionOrder} item = {item} />
            ))}
              
        </div>
    )
}

