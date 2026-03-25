import React from "react";
import styled from "styled-components";
import Header from "../Header/Header";
import Scrollbar from "../Scrollbar/Scrollbar";
import { MAX_BRACKET } from "../../../lib/constants";
import BracketDisplay from "../BracketDisplay/BracketDisplay";
import FavoritesWidget from "../FavoritesWidget";
import { indexToBracket, bracketToIndex } from "../../../lib/bracketTools";

const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  height: 100svh;
  max-height: 100svh;
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  overscroll-behavior: none;
`;

const HeaderAndContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;

const Content = styled.div`
  overflow: hidden;
  display: flex;
  flex-direction: row;
  flex: 1;
  min-height: 0;
  overscroll-behavior: none;
`;

function App() {
  const [virtualPosition, setVirtualPosition] = React.useState(0n);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [targetPosition, setTargetPosition] = React.useState(null);
  const [itemsToShow, setItemsToShow] = React.useState(10);
  const [showFavorites, _setShowFavorites] = React.useState(false);
  const animationRef = React.useRef(null);

  const [favedBrackets, setFavedBrackets] = React.useState(
    localStorage.getItem("favedBrackets")
      ? JSON.parse(localStorage.getItem("favedBrackets"))
      : {}
  );

  const setShowFavorites = React.useCallback(
    (value) => {
      setVirtualPosition(0n);
      _setShowFavorites(value);
    },
    [_setShowFavorites]
  );

  const MAX_POSITION = React.useMemo(() => {
    if (showFavorites) {
      const itemsToShowBig = BigInt(itemsToShow);
      const favedLength = BigInt(Object.keys(favedBrackets).length);
      if (favedLength > itemsToShowBig) {
        return favedLength - itemsToShowBig;
      }
      return 0n;
    }
    return MAX_BRACKET - BigInt(itemsToShow);
  }, [itemsToShow, showFavorites, favedBrackets]);

  const toggleFaved = React.useCallback((bracketId) => {
    setFavedBrackets((prev) => {
      const newFaved = { ...prev };
      if (newFaved[bracketId]) {
        delete newFaved[bracketId];
      } else {
        newFaved[bracketId] = true;
      }
      localStorage.setItem("favedBrackets", JSON.stringify(newFaved));
      return newFaved;
    });
  }, []);

  const animateToPosition = React.useCallback(
    (targetPos) => {
      setTargetPosition(targetPos);
      setIsAnimating(true);
    },
    [setTargetPosition, setIsAnimating]
  );

  React.useEffect(() => {
    if (isAnimating && targetPosition !== null) {
      const startPosition = virtualPosition;
      const startTime = performance.now();
      const duration = 300;

      const animate = () => {
        const currentTime = performance.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const currentPos =
          startPosition +
          ((targetPosition - startPosition) *
            BigInt(Math.floor(easeProgress * 1000))) /
            1000n;

        setVirtualPosition(currentPos);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setVirtualPosition(targetPosition);
          setIsAnimating(false);
          setTargetPosition(null);
        }
      };

      animationRef.current = requestAnimationFrame(animate);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAnimating, targetPosition]);

  const displayedBrackets = React.useMemo(() => {
    if (showFavorites) {
      const allBrackets = Object.keys(favedBrackets)
        .map((bracketId) => {
          const index = BigInt(bracketId);
          return {
            index,
            bracketBits: indexToBracket(index),
            bracketId,
          };
        })
        .sort((a, b) => {
          const delta = a.index - b.index;
          if (delta < 0n) return -1;
          if (delta > 0n) return 1;
          return 0;
        });
      let startIndex = virtualPosition;
      if (startIndex > MAX_POSITION) startIndex = MAX_POSITION;
      return allBrackets.slice(Number(startIndex), Number(startIndex) + itemsToShow);
    }
    return Array.from({ length: itemsToShow }, (_, i) => {
      const index = virtualPosition + BigInt(i);
      if (index < 0n || index >= MAX_BRACKET) return null;
      const bracketBits = indexToBracket(index);
      return {
        index,
        bracketBits,
        bracketId: index.toString(),
      };
    });
  }, [virtualPosition, itemsToShow, showFavorites, favedBrackets, MAX_POSITION]);

  // Random bracket navigation
  const goToRandom = React.useCallback(() => {
    // Generate a random position in [0, MAX_BRACKET)
    const randomHigh = BigInt(Math.floor(Math.random() * 2 ** 31)) << 32n;
    const randomLow = BigInt(Math.floor(Math.random() * 2 ** 31));
    const randomPos = (randomHigh | randomLow) % MAX_POSITION;
    animateToPosition(randomPos);
  }, [MAX_POSITION, animateToPosition]);

  return (
    <>
      <FavoritesWidget
        setShowFavorites={setShowFavorites}
        isShowingFavorites={showFavorites}
      />
      <Wrapper>
        <HeaderAndContent>
          <Header goToRandom={goToRandom} />
          <Content>
            <BracketDisplay
              itemsToShow={itemsToShow}
              setItemsToShow={setItemsToShow}
              virtualPosition={virtualPosition}
              setVirtualPosition={setVirtualPosition}
              favedBrackets={favedBrackets}
              toggleFaved={toggleFaved}
              isAnimating={isAnimating}
              MAX_POSITION={MAX_POSITION}
              animateToPosition={animateToPosition}
              displayedBrackets={displayedBrackets}
            />
          </Content>
        </HeaderAndContent>
        <Scrollbar
          virtualPosition={virtualPosition}
          MAX_POSITION={MAX_POSITION}
          animateToPosition={animateToPosition}
          setVirtualPosition={setVirtualPosition}
          setIsAnimating={setIsAnimating}
        />
      </Wrapper>
    </>
  );
}

export default App;
