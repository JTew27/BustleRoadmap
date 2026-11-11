import { useState, useEffect} from 'react'
import './App.css'
import { days } from './data/sampleData'
import { getLastCompleteDate, formatDate, getTodayDate, getCompletedWorkouts } from './utils/workoutUtils'
import {DayCard} from './Components/DayCard'
import {WorkoutScreen} from './Components/WorkoutScreen'
import { db } from './db'

function App() {
 
  //console.log(getPreviousSets(workouts, 5, sets, 105))
  const [activeDayId, setActiveDayId] = useState(null)
  const [activeWorkoutId, setActiveWorkoutId] = useState(null)
  const [workoutList, setWorkoutList] = useState([])

  useEffect(() => {
    // Fetch workout list when the component mounts
    const fetchWorkoutList = async () => {
      const workouts = await db.workouts.toArray()
      const sets = await db.sets.toArray()
      const completedWorkouts = getCompletedWorkouts(workouts, sets)
      setWorkoutList(completedWorkouts)
    }
    

    

    fetchWorkoutList()
  }, [activeDayId]) // Re-fetch when activeDayId or activeWorkoutId changes

  async function startWorkout(dayId) {
    const today = getTodayDate()

    //Query is there already a workout for this day, dated today?

    const existingWorkout = await db.workouts
    .where({dayId: dayId})
    .and (w => w.date === today && !w.finishedAt)
    .first()
    //ternary resue the existing workouts id or create a new workout
    const id = existingWorkout ? existingWorkout.id : await db.workouts.add({ dayId, date: today})

    setActiveWorkoutId(id)
    setActiveDayId(dayId)  
  }
    if(activeDayId !== null) {
      
      return (
        <div>
         <WorkoutScreen dayId = {activeDayId} workoutId = {activeWorkoutId} onFinish = {() => { setActiveDayId(null); setActiveWorkoutId(null); }}></WorkoutScreen>
          <button onClick={() => { setActiveDayId(null); setActiveWorkoutId(null); }}>Home</button>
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
            lastDone = {formatDate(getLastCompleteDate(workoutList, day.id))}
            day = {day.id}
            onStartWorkout = {() => startWorkout(day.id)}
           
          /> ))}</div>
          
          
        </div>
      </section>

    </>
  )
}

export default App
