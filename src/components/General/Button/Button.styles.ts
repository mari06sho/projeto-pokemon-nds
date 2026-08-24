import styled from 'styled-components';

export const StyledButton = styled.button`
  padding: ${({ theme }) => theme.spacing.small} ${({ theme }) => theme.spacing.medium};
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 6px;
  font-size: ${({ theme }) => theme.fonts.sizeBase};
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`;