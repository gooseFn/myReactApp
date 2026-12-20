import { useState } from 'react';
import styled from 'styled-components';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import { useQuery } from '@tanstack/react-query';
import { fetchWorkouts } from '../../api/workouts';
import Modal from '../UI/Modal'

const Wrapper = styled.section`
    max-width: 1500px;
    margin: 0 auto;
    padding: 24px;
`;

const ModalTitle = styled.h3`
  margin: 0 0 12px;
  font-size: 18px;
`;

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);

    const { data: workouts = [], isLoading, isError } = useQuery({
        queryKey: ['workouts'],
        queryFn: fetchWorkouts,
    });


    const goPrev = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const goNext = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    return (
        <Wrapper>
            <CalendarHeader date={currentDate} onPrev={goPrev} onNext={goNext} />
            <CalendarGrid date={currentDate} onDayClick={setSelectedDate} />
            {selectedDate && (
                <Modal onClose={() => setSelectedDate(null)}>
                    <ModalTitle>День: {selectedDate}</ModalTitle>
                    <p>Тренировок всего: {workouts.length}</p>
                </Modal>
            )}
        </Wrapper>
    )
}

