import styled from 'styled-components';

const Card = styled.div`
    padding: 12px;
    border-radius: 8px;
    background: #111;
    border: 1px solid #333;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const Text = styled.p`
    margin: 0;
    white-space: pre-wrap;
    font-size: 14px;
`;

const Row = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
`;

const Status = styled.span`
    font-size: 12px;
    color: ${({ $done }) => ($done ? '#22c55e' : '#9ca3af')};
`;

const Action = styled.button`
    padding: 6px 10px;
    border-radius: 6px;
    border: none;
    background: #333;
    color: #fff;
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;

    &:hover {
        background: #444;
    }
`;

export default function WorkoutCard({ workout, onToggle, onDelete }) {
  const isDone = workout.status === 'done';

  return (
    <Card>
      <Text>{workout.text}</Text>
      <Row>
        <Status $done={isDone}>{isDone ? 'Выполнено' : 'Запланировано'}</Status>
        <Action onClick={() => onToggle(workout.id)}>
          {isDone ? 'Вернуть в план' : 'Выполнено'}
        </Action>
        <Action onClick={() => onDelete(workout.id)}>Удалить</Action>
      </Row>
    </Card>
  );
}