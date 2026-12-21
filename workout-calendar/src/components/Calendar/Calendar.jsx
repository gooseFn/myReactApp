import { useState } from 'react';
import styled from 'styled-components';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Modal from '../UI/Modal'
import WorkoutList from '../Workout/WorkoutList';
import WorkoutForm from '../Workout/WorkoutForm';
import {
    fetchWorkouts,
    createWorkout,
    deleteWorkout,
    toggleStatus,
} from '../../api/workouts';


const Wrapper = styled.section`
    max-width: 1500px;
    margin: 0 auto;
    padding: 24px;
`;

const ModalTitle = styled.h3`
  margin-bottom: 12px;
  font-size: 18px;
`;

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);

    const queryClient = useQueryClient();

    const { data: workouts = [] } = useQuery({
        queryKey: ['workouts'],
        queryFn: fetchWorkouts,
    });

    const createMutation = useMutation({
        mutationFn: createWorkout,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['workouts'] });
        }
    });

    const deleteMutation = useMutation({
        mutationFn: deleteWorkout,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['workouts'] });
        }
    });

    const toggleMutation = useMutation({
        mutationFn: toggleStatus,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['workouts'] });
        }
    });

    const goPrev = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const goNext = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    const dayWorkouts = selectedDate
        ? workouts.filter((w) => w.date === selectedDate)
        : [];

    return (
        <Wrapper>
            <CalendarHeader date={currentDate} onPrev={goPrev} onNext={goNext} />
            <CalendarGrid
                date={currentDate}
                workouts={workouts}
                onDayClick={setSelectedDate}
            />

            {selectedDate && (
                <Modal onClose={() => setSelectedDate(null)}>
                    <ModalTitle>День: {selectedDate}</ModalTitle>

                    <WorkoutList
                        workouts={dayWorkouts}
                        onToggle={(id) => toggleMutation.mutate(id)}
                        onDelete={(id) => deleteMutation.mutate(id)}
                    />

                    <WorkoutForm
                        date={selectedDate}
                        onCreate={(data) => createMutation.mutate(data)}
                    />
                </Modal>
            )}
        </Wrapper>
    )
}

