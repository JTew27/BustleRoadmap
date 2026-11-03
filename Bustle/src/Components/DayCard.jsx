import {useState} from 'react'

export function DayCard({ name, day, lastDone, onStartWorkout}){
    const [isOpen, setIsOpen] = useState(false);
    return(
        <div className="day-card" data-day = {day}
        onClick = {() => setIsOpen(!isOpen)}
        >
            <h2>{name}</h2>
            <p>Last Complete: {lastDone}</p>
            {isOpen && <p>Day {day} is open
                <button onClick={(e) => {e.stopPropagation(); onStartWorkout()}}>Start Workout</button></p>}
            
        </div>
    )
}