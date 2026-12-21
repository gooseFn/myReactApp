import styled from 'styled-components';

const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 100;
`;

const Window = styled.div`
    background: #1a1a1a;
    color: #ffffff;
    border-radius: 12px;
    padding: 24px;
    width: 100%;
    max-width: 480px;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
`;

const CloseButton = styled.button`
    position: absolute;
    top: 12px;
    right: 12px;
    background: transparent;
    border: none;
    color: #aaaaaa;
    font-size: 20px;
    cursor: pointer;
    padding: 4px 8px;

    &:hover {
        color: #ffffff;
    }
`;

export default function Modal({ onClose, children }) {
    return (
        <Overlay onClick={onClose}>
            <Window onClick={(e) => e.stopPropagation()}>
                <CloseButton onClick={onClose}>✕</CloseButton>
                {children}
            </Window>
        </Overlay>
    )
}