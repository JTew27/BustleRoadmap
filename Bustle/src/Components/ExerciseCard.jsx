import {useState} from 'react'

export function ExerciseCard({ item}){
  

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


   
    return(
        <div className="exercise-card" >
            <h2>{item.exercise.name}</h2>
            <p>Target Sets: {item.targetSets} sets × {item.repMin}–{item.repMax} reps</p>
            {item.isWarmup && <p className="label">Warm-up</p>}
            
            {/* .MAP: for each item in the rows array, give back some JSX. */}
            {/*   row   → the current row object, e.g. { setNumber: 1, weight: "", reps: "" } */}
           {/*   index → its position in the array (0, 1, 2); not needed yet, but chunk 4 uses it */}
            {rows.map((row, index) => (
            //a unique key is needed for each row to help React identify which items have changed, are added, or are removed. Using the index as a key is not ideal if the list can change order, but it's acceptable here since the number of sets is fixed.
                <div key={index} className="set-row"> 
                    {/* span like p but stays on the same line and doesn't have a line break after it */}
                    <span>Set {row.setNumber}</span> 
                    
                    {/*   inputMode="decimal" → iPhone shows a number keypad with a "." key (for 2.5 kg) */}
                    <input type="number" inputMode="decimal" placeholder="Kg" value={row.weight} onChange={(e) => {
                     const newRows = [...rows] // copy the current rows array
                     newRows[index] = {...newRows[index], weight: e.target.value} // update the weight of the current row
                     //setRows(newRows) // update the state with the new array
                     setRows(newRows) // update the state with the new array
                     }} />



                    </div>))}

              <pre>{JSON.stringify(rows, null, 2)}</pre>
        </div>
    )
}