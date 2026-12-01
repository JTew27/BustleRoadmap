import { useState, useEffect} from 'react'
import './App.css'
import { getLastCompleteDate, formatDate, getTodayDate, getCompletedWorkouts,getPreviousWorkout, buildEntries } from './utils/workoutUtils'
import {DayCard} from './Components/DayCard'
import {WorkoutScreen} from './Components/WorkoutScreen'
import { db } from './db'

function App() {
 
  //console.log(getPreviousSets(workouts, 5, sets, 105))
  const [activeDayId, setActiveDayId] = useState(null)
  const [activeWorkoutId, setActiveWorkoutId] = useState(null)
  const [workoutList, setWorkoutList] = useState([])
  const [days, setDays] = useState([])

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

  useEffect(() => {

    async function getDays(){
      setDays(await db.days.toArray())
    }
    getDays()


  }, [])
  async function startWorkout(dayId) {
    const today = getTodayDate()

    //Query is there already a workout for this day, dated today?

    const existingWorkout = await db.workouts
    .where({dayId: dayId})
    .and (w => w.date === today && !w.finishedAt)
    .first()
  
    if(existingWorkout){
      setActiveWorkoutId(existingWorkout.id)
      setActiveDayId(dayId)  
      return
    }

    const allworkouts = await db.workouts.toArray()
    const previous = getPreviousWorkout(allworkouts, dayId)

    const sourceEntries = previous
    ? await db.workoutExercises.where({ workoutId: previous.id}).toArray()
    : []

    const id = await db.workouts.add({ dayId, date: today, startedAt: new Date().toISOString(), finishedAt: null })
    await db.workoutExercises.bulkAdd(buildEntries(sourceEntries, id))

    setActiveWorkoutId(id)
    setActiveDayId(dayId)  
  }
    if(activeDayId !== null) {
      const dayName = days.find(d => d.id === activeDayId)
      return (
        <div>
          <button onClick={() => { setActiveDayId(null); setActiveWorkoutId(null); }}>Home</button>
         <WorkoutScreen dayId = {activeDayId} workoutId = {activeWorkoutId} onFinish = {() => { setActiveDayId(null); setActiveWorkoutId(null); }} day = {dayName}></WorkoutScreen>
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
