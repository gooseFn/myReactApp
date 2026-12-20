import styled from 'styled-components';
import Button from '../UI/Button';

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 26px;
`;

const Title = styled.h2`
  font-size: 24px;
`;

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель',
  'Май', 'Июнь', 'Июль', 'Август',
  'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

export default function CalendarHeader({ date, onPrev, onNext }) {
    const month = MONTHS[date.getMonth()];
    const year = date.getFullYear();

    return (
        <Header>
            <Button onClick={onPrev}>←</Button>
            <Title>{month} {year}</Title>
            <Button onClick={onNext}>→</Button>
        </Header>
    );
}

