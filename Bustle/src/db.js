import Dexie from 'dexie';

//create a new database called "BustleDB"
export const db = new Dexie('BustleDB');

db.version(1).stores({


    //++id auto-incrementing primary key
    workouts: '++id, date, dayId',

    sets: '[workoutId+positionOrder+setNumber], workoutId, exerciseId',
})

