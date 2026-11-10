import {useState, useEffect} from 'react'
import {workouts, sets} from '../data/sampleData'
import {getLastSets} from '../utils/workoutUtils'
import {db} from '../db'

export function ExerciseCard({ item, workoutId}){
  

    //state: rows = current valuue, setRows = function to update the value of rows
    // Array.from builds an array of length item.targetSets, and for each index, it creates an object with setNumber, weight, and reps properties
    // (_, index) => runs once per index, and the underscore is a placeholder for the first argument which is not used
    // ({}) round brackets are used to return an object from the arrow function

   const [rows, setRows] = useState(
    Array.from({ length: item.targetSets }, (_, index) => ({
      setNumber: index + 1,
      weight: "",
      reps: ""
    })))

    const lastSets = getLastSets(workouts, sets, item.exerciseId)

    useEffect(() => {
        async function loadSets() {
            const saved= await db.sets
            .where({workoutId: workoutId})
            .and(s => s.positionOrder === item.positionOrder)
            .toArray()
            setRows(prev => prev.map(row => {
                const savedSet = saved.find(s => s.setNumber === row.setNumber)
                return savedSet ? { ...row, weight: savedSet.weight ?? "", reps: savedSet.reps ?? "" } : row
            }))
        }
        loadSets()
    }, [workoutId, item.positionOrder])



    //Save one row into the database
    async function saveSet(row) {
        //PUT insert or overwrite is a wet with the same key already exists

        await db.sets.put({
            workoutId,
            positionOrder: item.positionOrder,
            setNumber: row.setNumber,
            exerciseId: item.exerciseId,
            isWarmup: item.isWarmup,

            //Ternary an empty boc is saved as null 
            //number ("") would give 0 
            weight: row.weight === "" ? null : Number(row.weight),
            reps: row.reps === "" ? null : Number(row.reps)
        })
    }
        

    return(
        <div className="exercise-card" >
            <h2>{item.exercise.name}</h2>

            {/* CONDITIONAL RENDERING: only show if there's history (length > 0). */}
            {/* .MAP turns each set object into a short string, e.g. { weight: 15, reps: 8 } "15×8" */}
            {/*   `${...}`  TEMPLATE LITERAL: backtick string that slots values in where ${ } is */}
            {/* .JOIN(", ") glues the strings into one line: ["15×8", "15×7"]  "15×8, 15×7" */}

            <p>Target Sets: {item.targetSets} sets × {item.repMin}–{item.repMax} reps</p>
            {lastSets.length > 0 && (
                <div>
                    <p>Previous: { lastSets.map(set => `${set.weight}kg × ${set.reps}reps `).join(', ')}</p>
                </div>
            )}
            {item.isWarmup && <p className="label">Warm-up</p>}
            
            {/* .MAP: for each item in the rows array, give back some JSX. */}
            {/*   row    the current row object, e.g. { setNumber: 1, weight: "", reps: "" } */}
           {/*   index  its position in the array (0, 1, 2); not needed yet, but chunk 4 uses it */}
            {rows.map((row, index) => {
                // .FIND: the set from last time with the same set number, or undefined if none
                const lastSet = lastSets.find(set => set.setNumber === row.setNumber)

                // curly arrow body → return the JSX ourselves
                return (
            //a unique key is needed for each row to help React identify which items have changed, are added, or are removed. Using the index as a key is not ideal if the list can change order, but it's acceptable here since the number of sets is fixed.
                <div key={index} className="set-row"> 
                    {/* span like p but stays on the same line and doesn't have a line break after it */}
                    <span>Set {row.setNumber}</span> 
                    {/*   inputMode="decimal" → iPhone shows a number keypad with a "." key (for 2.5 kg) */}
                    <input type="number" inputMode="decimal" placeholder={lastSet ? `${lastSet.weight}Kg last time` : "kg "} value={row.weight} onChange={(e) => {
                     const newRows = [...rows] // copy the current rows array
                     newRows[index] = {...newRows[index], weight: e.target.value} // update the weight of the curr`ent row
                     //setRows(newRows) // update the state with the new array
                     setRows(newRows) // update the state with the new array
                     saveSet(newRows[index]) // save the current row to the database
                     }} />

                    <input
                          inputMode="numeric" placeholder={lastSet ? `${lastSet.reps} Reps last time` : "Reps "} value={row.reps} onChange={(e) => {
                            const newRows = [...rows] // copy the current rows array, if removed ..rows the other arrays dissappear
                            newRows[index] = {...newRows[index], reps: e.target.value} // update the reps of the current row
                            setRows(newRows) // update the state with the new array
                            saveSet(newRows[index]) // save the current row to the database
                          }} />
                        

                    </div>
                    )
})}

             {/* <pre>{JSON.stringify(rows, null, 2)}</pre> */}
        </div>
    )
}