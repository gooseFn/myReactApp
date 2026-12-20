import styled from 'styled-components';
import DayCell from './DayCell';

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 20px;
`;

const Weekday = styled.div`
    text-align: center;
    font-size: 12px;
    color: #aaaaaa;
    padding: 4px;
`;

const EmptyCell = styled.div`
    min-height: 64px;
`;

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function toDateKey(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

export default function CalendarGrid({ date, workouts = [], onDayClick }) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const offset = (firstDayOfMonth.getDay() + 6) % 7;
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    return (
        <Grid>
            {WEEKDAYS.map((w) => (
                <Weekday key={w}>{w}</Weekday>
            ))}

            {Array.from({ length: offset }, (unused, i) => (
                <EmptyCell key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }, (unused, i) => {
                const day = i + 1;
                const dateKey = toDateKey(year, month, day);
                const dayWorkouts = workouts.filter((w) => w.date === dateKey);
                let marker = null;
                if (dayWorkouts.length > 0) {
                    const allDone = dayWorkouts.every((w) => w.status === 'done');
                    marker = allDone ? 'done' : 'planned';
                }
                return (
                    <DayCell
                        key={day}
                        day={day}
                        isToday={isCurrentMonth && day === today.getDate()}
                        marker={marker}
                        onClick={() => onDayClick(dateKey)}
                    />
                );
            })}
        </Grid>
    );
}