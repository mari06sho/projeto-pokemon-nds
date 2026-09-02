import type { ReactNode } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { LayoutContainer, ContentArea, MainContent, Footer } from './MainLayout.styles';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <LayoutContainer>
      <Sidebar />
      <ContentArea>
        <MainContent>{children}</MainContent>
        <Footer>Desenvolvido com ❤️ por Gabriel Cleiton</Footer>
      </ContentArea>
    </LayoutContainer>
  );
}