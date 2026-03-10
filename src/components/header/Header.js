import styled from 'styled-components';
import { Logo } from './Logo';
import { SearchFilters } from './SearchFilters';

export function Header() {
  return (
    <HeaderContainer>
      <Logo />
      <SearchFilters />
    </HeaderContainer>
  );
}

const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  padding: 40px 0;
  max-width: 1240px;
  margin: 0 auto;

  @media (max-width: 950px) {
    flex-direction: column;
    justify-content: center;
    gap: 30px;
    max-width: 100%;
  }
`;
