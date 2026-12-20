import styled from 'styled-components';

const Cell = styled.div`
    min-height: 80px;
    padding: 10px;
    border-radius: 12px;
    border: 2px solid ${({ $isToday }) => ($isToday ? '#2563eb' : 'transparent')};
    background: ${({ $isToday }) => ($isToday ? 'rgba(38, 101, 238, 0.25)' : '#1a1a1a')};
    color: #ffffff;
    font-size: 14px;
    cursor: pointer;
`;

export default function DayCell({ day, isToday, onClick }) {
    return (
        <Cell $isToday={isToday} onClick={onClick}>
            {day}
        </Cell>
    );
}