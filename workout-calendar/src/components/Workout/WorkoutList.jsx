import styled from 'styled-components';
import WorkoutCard from './WorkoutCard';

const List = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const Empty = styled.p`
    font-size: 14px;
    color: #9ca3af;
    margin: 0;
`;

export default function WorkoutList({ workouts, onToggle, onDelete }) {
    if (workouts.length === 0) {
        return <Empty>На этот день тренировок нет</Empty>;
    }

    return (
        <List>
            {workouts.map((workout) => (
                <WorkoutCard
                    key={workout.id}
                    workout={workout}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </List>
    );
}