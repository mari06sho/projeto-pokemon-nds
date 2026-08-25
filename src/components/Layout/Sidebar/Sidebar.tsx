import { Menu, LayoutDashboard, ListChecks, LogOut } from 'lucide-react';
import {
  SidebarContainer,
  LogoRow,
  LogoText,
  NavList,
  NavItem,
  UserRow,
} from './Sidebar.styles';

export function Sidebar() {
  return (
    <SidebarContainer>
      <div>
        <LogoRow>
          <LogoText>
            <ListChecks size={20} />
            TODO
          </LogoText>
          <Menu size={20} style={{ cursor: 'pointer' }} />
        </LogoRow>

        <NavList>
          <NavItem $active>
            <LayoutDashboard size={18} />
            Tarefas
          </NavItem>
          <NavItem>
            <ListChecks size={18} />
            Listas
          </NavItem>
        </NavList>
      </div>

      <UserRow>
        <div>
          <div style={{ fontWeight: 'bold' }}>Mariana Holanda</div>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Usuário</div>
        </div>
        <LogOut size={18} style={{ cursor: 'pointer' }} />
      </UserRow>
    </SidebarContainer>
  );
}