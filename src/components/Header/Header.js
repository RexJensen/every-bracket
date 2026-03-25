import React from "react";
import styled from "styled-components";
import {
  querySmallScreen,
} from "../../../lib/constants";
import UnstyledButton from "../UnstyledButton/UnstyledButton";

const SUBHEADS = [
  "One of these has to be right",
  "Scroll till you find yours",
  "Good luck picking just one",
];

const Wrapper = styled.header`
  padding: 0.75rem 1rem 0.5rem 24px;
  line-height: 1;
  border-bottom: 1px solid var(--border-color);
  font-family: monospace;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  position: relative;
  background: linear-gradient(135deg, var(--slate-100) 0%, var(--slate-200) 100%);

  @media ${querySmallScreen} {
    flex-direction: column;
    gap: 0.75rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    text-align: center;
  }
`;

const TitleSubhead = styled.div`
  display: flex;
  gap: 0.15rem;
  flex-direction: column;

  @media ${querySmallScreen} {
    align-items: center;
  }
`;

const Subhead = styled.div`
  font-size: 0.75rem;
  opacity: 0.6;
`;

const Title = styled.h1`
  font-size: 1.4rem;
  margin: 0;
  letter-spacing: -0.5px;
`;

const BracketCount = styled.div`
  font-size: 0.7rem;
  opacity: 0.5;
  margin-top: 2px;
`;

const Attribution = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
  font-size: 0.7rem;

  @media ${querySmallScreen} {
    align-items: center;
  }
`;

const Link = styled.a`
  color: inherit;
  transition: color 0.1s ease-in-out;
  @media (hover: hover) {
    &:hover { color: var(--neutral-500); }
  }
`;

const NavButtons = styled.div`
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const NavButton = styled(UnstyledButton)`
  font-family: monospace;
  font-size: 0.7rem;
  padding: 0.2rem 0.6rem;
  border: 1px solid var(--slate-400);
  border-radius: 4px;
  cursor: pointer;
  background: var(--slate-50);
  color: var(--neutral-800);
  transition: background-color 0.1s;

  @media (hover: hover) {
    &:hover {
      background: var(--slate-300);
    }
  }
`;

function Header({ goToRandom }) {
  const subhead = React.useMemo(() => {
    return SUBHEADS[Math.floor(Math.random() * SUBHEADS.length)];
  }, []);

  return (
    <Wrapper>
      <TitleSubhead>
        <Title>Every Bracket: Men's</Title>
        <Subhead>{subhead}</Subhead>
        <BracketCount>
          Brackets remaining: 9,223,372,036,854,775,808
        </BracketCount>
      </TitleSubhead>
      <NavButtons>
        <NavButton onClick={goToRandom}>random</NavButton>
      </NavButtons>
      <Attribution>
        <span>
          A website by <Link href="https://hoopsforecast.com">Hoops Forecast</Link>
        </span>
        <span>
          Forked from <Link href="https://everyuuid.com">everyuuid.com</Link>
        </span>
      </Attribution>
    </Wrapper>
  );
}

export default Header;
