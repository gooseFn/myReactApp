import styled from "styled-components";
import Button from "../UI/Button"

const Wrapper = styled.section`
    height: 90vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 24px;
    text-align: center;
`;

const Title = styled.h1`
    font-size: 36px;
`;

const Subtitle = styled.p`
    font-size: 18px;
    color: #646363;
`;

export default function WelcomeScreen({ onStart }) {
  return (
    <Wrapper>
      <Title>Календарь тренировок</Title>
      <Subtitle>Планируй, отмечай и отслеживай свои тренировки</Subtitle>
      <Button onClick={onStart}>Начать</Button>
    </Wrapper>
  );
}