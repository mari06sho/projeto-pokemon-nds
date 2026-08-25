import styled from 'styled-components';

export const SidebarContainer = styled.aside`
  width: 240px;
  height: 100vh;
  background-color: ${({ theme }) => theme.colors.text};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing.medium};
  color: white;
`;

export const LogoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const LogoText = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
  font-size: 18px;
`;

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: ${({ theme }) => theme.spacing.large};
`;

export const NavItem = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: ${({ theme }) => theme.spacing.small};
  border-radius: 6px;
  cursor: pointer;
  background-color: ${({ $active }) => ($active ? 'white' : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.text : 'white')};
`;

export const UserRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: ${({ theme }) => theme.spacing.medium};
`;