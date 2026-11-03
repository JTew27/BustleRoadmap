import { useState } from 'react'
import './App.css'
import { workouts,days } from './data/sampleData'
import { getLastCompleteDate, formatDate } from './utils/workoutUtils'
import {DayCard} from './Components/DayCard'
import {WorkoutScreen} from './Components/WorkoutScreen'

function App() {
 
  //console.log(getPreviousSets(workouts, 5, sets, 105))
  const [activeDayId, setActiveDayId] = useState(null)
  


    if(activeDayId !== null) {
      
      return (
        <div>
         <WorkoutScreen dayId = {activeDayId} ></WorkoutScreen>
          
          <button onClick={() => setActiveDayId(null)}>Home</button>
        </div>
      )
    }
return (
    <>
      <section id="center">
        <div>
          <h1>Bustle</h1>
          <div className="day-list">
            {days.map(day => (
            <DayCard
            name = {day.name}
            key = {day.id}
            lastDone = {formatDate(getLastCompleteDate(workouts, day.id))}
            day = {day.id}
            onStartWorkout = {() => setActiveDayId(day.id)}
           
          /> ))}</div>
          
          
        </div>
      </section>

    </>
  )
}

export default App
