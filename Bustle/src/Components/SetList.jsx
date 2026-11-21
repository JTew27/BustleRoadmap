import { useState, useEffect } from 'react'
import { getLastSessionSets } from '../utils/workoutUtils'
import { db } from '../db'

export function SetList({item, workoutId}){

    const [lastSets, setLastSets] = useState(
        []
    )

    useEffect(() => {
        async function loadLastSets() {
            // a wrokout doesnt know what exercise it contains as they are stored seperately so i cant filter workouts by exercise
            const workouts = await db.workouts.toArray()

            const sets = await db.sets.where({ exerciseId: item.exerciseId }).toArray()

            const previous = getLastSessionSets(workouts, sets, {
                exerciseId: item.exerciseId, // which exercise is this card?
                isWarmup: item.isWarmup, //is this a warmup card? to match
                excludeWorkoutId: workoutId, // the current workout youre in now: dont count it 
            })

            setLastSets(previous)
        }
        loadLastSets()
    }, [item.exerciseId, item.isWarmup, workoutId])

    // Array.from builds an array of length item.targetSets, and for each index, it creates an object with setNumber, weight, and reps properties
    // (_, index) => runs once per index, and the underscore is a placeholder for the first argument which is not used
    // ({}) round brackets are used to return an object from the arrow function
    const [rows, setRows] = useState(
        Array.from({ length: item.targetSets }, (_, index) => ({
            setNumber: index + 1,
            weight: "",
            reps: ""
        })))



    useEffect(() => {
        async function loadSets() {
            const saved = await db.sets
                .where({ workoutId: workoutId })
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

    async function addSet(){

        //new empty row 
        const newRow = {setNumber:rows.length + 1, weight: "", reps: ""}

        //copy everything in all current rows so that newRow can also be added on the end as a new variable
        const newRows = [...rows, newRow]

        setRows(newRows)

        await db.workoutExercises.update(item.id, { targetSets: newRows.length})
    }

    async function removeSet(){

        if (rows.length <= 1){
            return 
        }
        
        const lastRow = rows[rows.length - 1]
        const newRows = rows.slice(0, - 1)

        setRows(newRows)


        await db.sets.delete([workoutId, item.positionOrder, lastRow.setNumber])
        await db.workoutExercises.update(item.id, { targetSets: newRows.length })
    }
    

    return(
        <div className="set-list">
            {lastSets.length > 0 && (
                <div>
                    <p>Previous: {lastSets.map(set => `${set.weight}kg × ${set.reps}reps `).join(', ')}</p>
                </div>
            )}
            {rows.map((row, index) => {
                // .FIND: the set from last time with the same set number, or undefined if none
                const lastSet = lastSets.find(set => set.setNumber === row.setNumber)

                // curly arrow body → return the JSX ourselves
                return (
                    //a unique key is needed for each row to help React identify which items have changed, are added, or are removed. Using the index as a key is not ideal if the list can change order, but it's acceptable here since the number of sets is fixed.
                    <div key={index} className="set-row">
                        {/* span like p but stays on the same line and doesn't have a line break after it */}
                        <span>{item.isWarmup ? `w${row.setNumber}` : `Set ${row.setNumber}`}</span>
                        {/*   inputMode="decimal" → iPhone shows a number keypad with a "." key (for 2.5 kg) */}
                        <input type="number" inputMode="decimal" placeholder={lastSet ? `${lastSet.weight}Kg last time` : "kg "} value={row.weight} onChange={(e) => {
                            const newRows = [...rows] // copy the current rows array
                            newRows[index] = { ...newRows[index], weight: e.target.value } // update the weight of the curr`ent row
                            //setRows(newRows) // update the state with the new array
                            setRows(newRows) // update the state with the new array
                            saveSet(newRows[index]) // save the current row to the database
                        }} />

                        <input
                            inputMode="numeric" placeholder={lastSet ? `${lastSet.reps} Reps last time` : "Reps "} value={row.reps} onChange={(e) => {
                                const newRows = [...rows] // copy the current rows array, if removed ..rows the other arrays dissappear
                                newRows[index] = { ...newRows[index], reps: e.target.value } // update the reps of the current row
                                setRows(newRows) // update the state with the new array
                                saveSet(newRows[index]) // save the current row to the database
                            }} />
                    </div>
                )
            })}
        <button onClick={() => addSet()}> + Set</button>
        <button onClick={() => removeSet()} disabled={rows.length === 1}> - Set</button>
        </div>
    )

}