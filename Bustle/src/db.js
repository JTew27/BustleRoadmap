import Dexie from 'dexie';
import {days, exercises} from './data/seedData'


//create a new database called "BustleDB"
export const db = new Dexie('BustleDB');

db.version(1).stores({


    //++id auto-incrementing primary key
    workouts: '++id, date, dayId',

    sets: '[workoutId+positionOrder+setNumber], workoutId, exerciseId',
})

db.version(2).stores({

    workouts:'++id, date, dayId',

    sets: '[workoutId+positionOrder+setNumber], workoutId, exerciseId',
    
    workoutExercises: '++id, category, workoutId, exerciseId'

})

db.version(3).stores({

    workouts:'++id, date, dayId',

    sets: '[workoutId+positionOrder+setNumber], workoutId, exerciseId',
    
    workoutExercises: null,

    exercises: '++id, muscleGroup',

    days: '++id'

})


db.version(4).stores({

    workouts:'++id, date, dayId',

    sets: '[workoutId+positionOrder+setNumber], workoutId, exerciseId',
    
    workoutExercises: '++id , workoutId',

    exercises: '++id, muscleGroup',

    days: '++id'

})
export async function seedDatabase(){
    const howMany = await db.exercises.count()
    if (howMany > 0)return
    await db.days.bulkPut(days) //save whole array in one 
    await db.exercises.bulkPut(exercises)

}