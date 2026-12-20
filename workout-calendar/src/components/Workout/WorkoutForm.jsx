import { useState } from 'react';
import styled from 'styled-components';

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
`;

const TextArea = styled.textarea`
    min-height: 80px;
    padding: 8px;
    border-radius: 8px;
    border: 1px solid #333;
    background: #111;
    color: #f5f7fa;
    font-family: inherit;
    font-size: 14px;
    resize: vertical;
`;

const Submit = styled.button`
    padding: 10px 16px;
    border-radius: 8px;
    border: none;
    background: #2563eb;
    color: #fff;
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;

    &:hover {
        background: #1d4ed8;
    }

    &:disabled {
        background: #1f2937;
        color: #6b7280;
        cursor: not-allowed;
  }
`;

export default function WorkoutForm({ date, onCreate }) {
    const [text, setText] = useState('');
    const isEmpty = text.trim() === '';
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (isEmpty) return;
        onCreate({ date, text: trimmed });
        setText('');
    };

    return (
        <Form onSubmit={handleSubmit}>
            <TextArea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Например: Жим лёжа 3×10, отжимания 3×15"
            />
            <Submit disabled={isEmpty}>Добавить тренировку</Submit>
        </Form>
    );
}