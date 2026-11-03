import {useState} from 'react'

export function ExerciseCard({ item}){
  
    const [weight, setWeight] = useState("")
    const [reps, setReps] = useState("")

    return(
        <div className="exercise-card" >
            <h2>{item.exercise.name}</h2>
            <input inputMode="decimal" placeholder="Weight" value={weight} onChange={(e) => setWeight(e.target.value)} />
            <input inputMode="decimal" placeholder="Reps" value={reps} onChange={(e) => setReps(e.target.value)} />
            <p>weight: {weight}</p>
            <p>reps: {reps}</p>

            <p>Target Sets: {item.targetSets}</p>
            <p>Target Reps: {item.repMin} - {item.repMax}</p>
            

              

        </div>
    )
}