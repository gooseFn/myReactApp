import styled from 'styled-components';

const Cell = styled.div`
    min-height: 80px;
    padding: 10px;
    border-radius: 12px;
    border: 2px solid ${({ $isToday }) => ($isToday ? '#bd25eb' : 'transparent')};
    background: ${({ $isToday }) => ($isToday ? 'rgba(158, 38, 238, 0.25)' : '#1a1a1a')};
    color: #ffffff;
    font-size: 14px;
    cursor: pointer;
    position: relative;
`;

const Dot = styled.span`
    position: absolute;
    bottom: 6px;
    right: 6px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $marker }) => ($marker === 'done' ? '#22c55e' : '#25c3eb')};
`;

export default function DayCell({ day, isToday, marker, onClick }) {
    return (
        <Cell $isToday={isToday} onClick={onClick}>
            {day}
            {marker && <Dot $marker={marker} />}
        </Cell>
    );
}