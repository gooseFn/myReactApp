import styled from "styled-components";

const StyledButton = styled.button`
    padding: 12px 24px;
    font-size: 16px;
    color: #fff;
    background: #bd25eb;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background: #d81daf;
        }
`;

export default function Button({ children, onClick }) {
    return <StyledButton onClick={onClick}>{children}</StyledButton>;
}