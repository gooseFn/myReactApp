const Key = 'workouts';

export async function fetchWorkouts() {
    const text = localStorage.getItem(Key);
    if (text === null) {
        return [];
    }
    return JSON.parse(text);
}

function save(workouts) {
    localStorage.setItem(Key, JSON.stringify(workouts));
}

export async function createWorkout(data) {
    const workouts = await fetchWorkouts();
    const newWorkout = {
        id: Date.now().toString(),
        status: 'planned',
        ...data,
    };

    workouts.push(newWorkout);
    save(workouts);
    return newWorkout;
}

export async function deleteWorkout(id) {
    const workouts = await fetchWorkouts();
    const remaining = workouts.filter((w) => w.id !== id);
    save(remaining);
    return remaining;
}

export async function toggleStatus(id) {
    const workouts = await fetchWorkouts();

    for (let i = 0; i < workouts.length; i++) {
        if (workouts[i].id === id) {
            workouts[i].status = workouts[i].status === 'done' ? 'planned' : 'done';
            break;
        }
    }

    save(workouts);
    return workouts;
}