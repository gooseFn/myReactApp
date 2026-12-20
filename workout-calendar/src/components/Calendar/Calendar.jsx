import { useState } from 'react';
import styled from 'styled-components';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';

const Wrapper = styled.section`
    max-width: 1500px;
    margin: 0 auto;
    padding: 24px;
`;

export default function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const goPrev = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const goNext = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }
    
    return (
        <Wrapper>
            <CalendarHeader date={currentDate} onPrev={goPrev} onNext={goNext} />
            <CalendarGrid date={currentDate} />
        </Wrapper>
    )
}

