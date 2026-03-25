import React from "react";
import styled, { keyframes } from "styled-components";
import UnstyledButton from "../UnstyledButton/UnstyledButton";
import {
  querySmallScreen,
  queryVerySmallScreen,
  SCROLLBAR_WIDTH,
  MAX_BRACKET,
  ITEM_HEIGHT,
  WIDTH_TO_SHOW_DOUBLE_HEIGHT,
  SCROLL_MULTIPLIER,
} from "../../../lib/constants";
import { Star, ClipboardCopy } from "../Icons";
import { resolveBracket, countUpsets, REGIONS } from "../../../lib/tournamentData";
import { formatBracketIndex } from "../../../lib/bracketTools";

const Wrapper = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
  outline: none;
`;

const List = styled.div`
  height: 100%;
  padding-bottom: 2rem;
`;

const RoundHeaders = styled.div`
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0.25rem 0 0.25rem ${SCROLLBAR_WIDTH}px;
  font-family: monospace;
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--slate-500);
  border-bottom: 2px solid var(--slate-400);
  letter-spacing: 0.5px;
  background: var(--slate-200);
  position: sticky;
  top: 0;
  z-index: 10;

  @media ${querySmallScreen} {
    padding-left: 0.25rem;
    font-size: 0.55rem;
  }
`;

const RoundHeaderSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex-shrink: 0;
`;

const RowWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0.25rem 0;
  margin-left: ${SCROLLBAR_WIDTH}px;
  font-family: monospace;
  border-bottom: 1px solid var(--border-color);
  height: ${ITEM_HEIGHT}px;
  background-color: var(--row-bg, transparent);
  transition: background-color 0.1s ease-in-out;

  @media (hover: hover) {
    &:hover {
      background-color: var(--slate-400);
    }
  }

  @media ${querySmallScreen} {
    margin-left: 0;
    height: ${ITEM_HEIGHT + 10}px;
  }
`;

const RowHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.25rem;
  height: 20px;
  min-height: 20px;
`;

const BracketIndex = styled.span`
  font-size: 0.75rem;
  color: var(--slate-700);
  font-weight: 700;

  @media ${queryVerySmallScreen} {
    font-size: 0.65rem;
  }
`;

const BracketBoxes = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  gap: 1px;
  padding: 0 0.25rem;
`;

const BoxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1px;
  height: 50%;
`;

const RoundGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1px;
  flex-shrink: 0;
`;

const RoundSeparator = styled.div`
  width: 3px;
  flex-shrink: 0;
`;

const TeamBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.55rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.3px;
  border-radius: 2px;
  user-select: none;
  overflow: hidden;
  white-space: nowrap;
  height: 100%;

  @media ${queryVerySmallScreen} {
    font-size: 0.45rem;
  }
`;

const ChampionBox = styled(TeamBox)`
  border: 1.5px solid gold;
`;

const SpinStretch = keyframes`
  0% { transform: scale(1) rotate(0deg); }
  20% { transform: scale(0.8) rotate(-40deg); }
  100% { transform: scale(1) rotate(360deg); }
`;

const BaseButton = styled(UnstyledButton)`
  height: 16px;
  width: 16px;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: transform 0.1s ease-in-out, color 0.1s ease-in-out;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;

  &:focus { outline: none; }
`;

const CopyButton = styled(BaseButton)`
  color: var(--slate-700);
  @media (hover: hover) { &:hover { color: var(--slate-900); } }
  &:active { transform: scale(0.8); }
`;

const FavoriteButton = styled(BaseButton)`
  color: var(--yellow-700);
  --fill-color: ${(props) => (props.$isFaved ? "var(--yellow-500)" : "transparent")};
  &[data-just-faved="true"] {
    animation: ${SpinStretch} 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) both;
  }
`;

const ShareButton = styled(BaseButton)`
  color: var(--slate-600);
  @media (hover: hover) { &:hover { color: var(--slate-900); } }
  &:active { transform: scale(0.8); }
`;

const FadeOutDown = keyframes`
  0% { opacity: 0; }
  15% { opacity: 1; }
  40% { opacity: 1; }
  100% { opacity: 0; }
`;

const CopiedText = styled.span`
  font-size: 0.6rem;
  color: var(--green-900);
  animation: ${FadeOutDown} 0.6s ease-in both;
  user-select: none;
`;

// Box widths by round
const BOX_WIDTHS = {
  r64: 18,
  r32: 20,
  s16: 22,
  e8: 24,
  f4: 26,
  champ: 28,
};

const BOX_WIDTHS_SMALL = {
  r64: 14,
  r32: 16,
  s16: 18,
  e8: 20,
  f4: 22,
  champ: 24,
};

function getBoxWidths() {
  if (typeof window !== "undefined" && window.innerWidth <= 550) {
    return BOX_WIDTHS_SMALL;
  }
  return BOX_WIDTHS;
}

// Render a single team box
function TeamBoxEl({ team, round, isChampion }) {
  const widths = getBoxWidths();
  const width = widths[round] || 18;
  const Component = isChampion ? ChampionBox : TeamBox;

  return (
    <Component
      style={{
        backgroundColor: team.bg,
        color: team.fg,
        width: `${width}px`,
        minWidth: `${width}px`,
      }}
      title={`(${team.seed}) ${team.name}`}
    >
      {team.abbr.charAt(0)}
    </Component>
  );
}

function BracketRow({
  index,
  bracketBits,
  isFaved,
  toggleFaved,
  bracketId,
}) {
  const [justFaved, setJustFaved] = React.useState(null);
  const [justCopied, setJustCopied] = React.useState(0);
  const timeoutRef = React.useRef(null);

  const bracket = React.useMemo(() => resolveBracket(bracketBits), [bracketBits]);
  const upsets = React.useMemo(() => countUpsets(bracketBits), [bracketBits]);

  const handleCopy = React.useCallback(async () => {
    clearTimeout(timeoutRef.current);
    const text = `Bracket #${formatBracketIndex(index)} - Champion: ${bracket.champion.name}`;
    await navigator.clipboard.writeText(text).catch(() => {});
    setJustCopied((prev) => prev + 1);
    timeoutRef.current = setTimeout(() => setJustCopied(0), 1000);
  }, [index, bracket]);

  // Determine row tint based on upset count
  const rowBg = upsets > 16 ? "rgba(220, 50, 50, 0.08)" : "transparent";

  // Build the two rows of team boxes
  // Top row: top half of each region (games 0-3 in R64, 0-1 in R32, 0 in S16)
  // Bottom row: bottom half of each region (games 4-7 in R64, 2-3 in R32, 1 in S16)
  const topR64 = [];
  const bottomR64 = [];
  const topR32 = [];
  const bottomR32 = [];
  const topS16 = [];
  const bottomS16 = [];
  const e8Teams = [];
  const f4Teams = bracket.f4;
  const champion = bracket.champion;

  for (let r = 0; r < 4; r++) {
    const region = bracket.regions[r];
    // R64: first 4 are top half, last 4 are bottom half
    topR64.push(...region.r64Winners.slice(0, 4));
    bottomR64.push(...region.r64Winners.slice(4, 8));
    // R32: first 2 are top, last 2 are bottom
    topR32.push(...region.r32Winners.slice(0, 2));
    bottomR32.push(...region.r32Winners.slice(2, 4));
    // S16
    topS16.push(region.s16Winners[0]);
    bottomS16.push(region.s16Winners[1]);
    // E8
    e8Teams.push(region.e8Winner);
  }

  return (
    <RowWrapper style={{ "--row-bg": rowBg }}>
      <RowHeader>
        <BracketIndex>{formatBracketIndex(index)}</BracketIndex>
        <FavoriteButton
          $isFaved={isFaved}
          data-just-faved={isFaved && justFaved === bracketId}
          onClick={() => {
            if (!isFaved) setJustFaved(bracketId);
            toggleFaved(bracketId);
          }}
        >
          <Star fill="var(--fill-color)" style={{ height: "100%", aspectRatio: 1 }} />
        </FavoriteButton>
        <CopyButton onClick={handleCopy}>
          <ClipboardCopy style={{ height: "100%", aspectRatio: 1 }} />
        </CopyButton>
        {justCopied !== 0 && <CopiedText key={justCopied}>copied!</CopiedText>}
      </RowHeader>
      <BracketBoxes>
        <BoxRow>
          <RoundGroup>
            {topR64.map((team, i) => (
              <TeamBoxEl key={`r64t${i}`} team={team} round="r64" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {topR32.map((team, i) => (
              <TeamBoxEl key={`r32t${i}`} team={team} round="r32" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {topS16.map((team, i) => (
              <TeamBoxEl key={`s16t${i}`} team={team} round="s16" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {e8Teams.map((team, i) => (
              <TeamBoxEl key={`e8${i}`} team={team} round="e8" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {f4Teams.map((team, i) => (
              <TeamBoxEl key={`f4${i}`} team={team} round="f4" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            <TeamBoxEl team={champion} round="champ" isChampion />
          </RoundGroup>
        </BoxRow>
        <BoxRow>
          <RoundGroup>
            {bottomR64.map((team, i) => (
              <TeamBoxEl key={`r64b${i}`} team={team} round="r64" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {bottomR32.map((team, i) => (
              <TeamBoxEl key={`r32b${i}`} team={team} round="r32" />
            ))}
          </RoundGroup>
          <RoundSeparator />
          <RoundGroup>
            {bottomS16.map((team, i) => (
              <TeamBoxEl key={`s16b${i}`} team={team} round="s16" />
            ))}
          </RoundGroup>
        </BoxRow>
      </BracketBoxes>
    </RowWrapper>
  );
}

function RoundHeaderBar() {
  const widths = getBoxWidths();
  // Calculate approximate widths for each round header
  const r64Width = widths.r64 * 16 + 15; // 16 boxes + gaps
  const r32Width = widths.r32 * 8 + 7;
  const s16Width = widths.s16 * 4 + 3;
  const e8Width = widths.e8 * 4 + 3;
  const f4Width = widths.f4 * 2 + 1;
  const champWidth = widths.champ;

  return (
    <RoundHeaders>
      <RoundHeaderSection style={{ width: `${r64Width}px` }}>R64</RoundHeaderSection>
      <RoundHeaderSection style={{ width: `${r32Width + 3}px` }}>R32</RoundHeaderSection>
      <RoundHeaderSection style={{ width: `${s16Width + 3}px` }}>S16</RoundHeaderSection>
      <RoundHeaderSection style={{ width: `${e8Width + 3}px` }}>E8</RoundHeaderSection>
      <RoundHeaderSection style={{ width: `${f4Width + 3}px` }}>F4</RoundHeaderSection>
      <RoundHeaderSection style={{ width: `${champWidth + 3}px` }}>&#127942;</RoundHeaderSection>
    </RoundHeaders>
  );
}

function BracketDisplay({
  itemsToShow,
  setItemsToShow,
  virtualPosition,
  setVirtualPosition,
  favedBrackets,
  toggleFaved,
  isAnimating,
  MAX_POSITION,
  animateToPosition,
  displayedBrackets,
}) {
  const ref = React.useRef(null);

  const movePosition = React.useCallback(
    (delta) => {
      if (isAnimating) return;
      setVirtualPosition((prev) => {
        const newPos = prev + delta;
        return newPos < 0n ? 0n : newPos > MAX_POSITION ? MAX_POSITION : newPos;
      });
    },
    [isAnimating, MAX_POSITION, setVirtualPosition]
  );

  React.useEffect(() => {
    if (!ref.current) return;

    const computeItemsToShow = () => {
      const rect = ref.current.getBoundingClientRect();
      const height = rect.height;
      const items = Math.max(1, Math.floor(height / ITEM_HEIGHT));
      setItemsToShow(items);
    };
    computeItemsToShow();

    window.addEventListener("resize", computeItemsToShow);
    return () => window.removeEventListener("resize", computeItemsToShow);
  }, [setItemsToShow]);

  React.useEffect(() => {
    if (ref.current) ref.current.focus();
  }, []);

  // Wheel scroll - fast!
  React.useEffect(() => {
    if (!ref.current) return;
    const handleWheel = (e) => {
      if (isAnimating) return;
      e.preventDefault();
      const delta = BigInt(Math.floor(e.deltaY)) * SCROLL_MULTIPLIER;
      movePosition(delta);
    };
    ref.current.addEventListener("wheel", handleWheel, { passive: false });

    // Touch scroll
    let lastTouchY = 0;
    let lastTouchTime = 0;
    let velocity = 0;
    let animationFrame = null;

    const applyMomentum = () => {
      if (Math.abs(velocity) > 0.5) {
        movePosition(BigInt(Math.floor(velocity)) * SCROLL_MULTIPLIER);
        velocity *= 0.95;
        animationFrame = requestAnimationFrame(applyMomentum);
      } else {
        velocity = 0;
      }
    };

    const handleTouchStart = (e) => {
      lastTouchY = e.touches[0].clientY;
      lastTouchTime = Date.now();
      velocity = 0;
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      const touchY = e.touches[0].clientY;
      const deltaY = lastTouchY - touchY;
      const now = Date.now();
      const deltaTime = now - lastTouchTime;
      velocity = (deltaY / deltaTime) * 16.67;
      lastTouchY = touchY;
      lastTouchTime = now;
      movePosition(BigInt(Math.floor(deltaY * 2)) * SCROLL_MULTIPLIER);
    };

    const handleTouchEnd = () => {
      if (Math.abs(velocity) > 0.5) {
        animationFrame = requestAnimationFrame(applyMomentum);
      }
    };

    ref.current.addEventListener("touchstart", handleTouchStart, { passive: false });
    ref.current.addEventListener("touchmove", handleTouchMove, { passive: false });
    ref.current.addEventListener("touchend", handleTouchEnd, { passive: false });

    return () => {
      if (!ref.current) return;
      ref.current.removeEventListener("wheel", handleWheel);
      ref.current.removeEventListener("touchstart", handleTouchStart);
      ref.current.removeEventListener("touchmove", handleTouchMove);
      ref.current.removeEventListener("touchend", handleTouchEnd);
    };
  }, [movePosition, isAnimating]);

  const handleKeyDown = React.useCallback(
    (e) => {
      if (isAnimating) return;
      const PAGE_SIZE = BigInt(itemsToShow);
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const cmdKey = isMac ? e.metaKey : e.ctrlKey;
      const shiftKey = e.shiftKey;

      const handleAndPrevent = (action) => {
        e.preventDefault();
        action();
      };

      const animateWithDelta = (delta) => {
        let target = virtualPosition + delta;
        if (target < 0n) target = 0n;
        else if (target > MAX_POSITION) target = MAX_POSITION;
        animateToPosition(target);
      };

      switch (e.key) {
        case "ArrowDown":
          if (cmdKey) handleAndPrevent(() => animateWithDelta(MAX_POSITION));
          else handleAndPrevent(() => movePosition(1n));
          return;
        case "ArrowUp":
          if (cmdKey) handleAndPrevent(() => animateWithDelta(-MAX_POSITION));
          else handleAndPrevent(() => movePosition(-1n));
          return;
        case " ":
          handleAndPrevent(() =>
            animateWithDelta(shiftKey ? -PAGE_SIZE : PAGE_SIZE)
          );
          return;
        case "PageDown":
          handleAndPrevent(() =>
            cmdKey ? animateWithDelta(MAX_POSITION) : animateWithDelta(PAGE_SIZE)
          );
          return;
        case "PageUp":
          handleAndPrevent(() =>
            cmdKey ? animateWithDelta(-MAX_POSITION) : animateWithDelta(-PAGE_SIZE)
          );
          return;
        case "Home":
          handleAndPrevent(() => animateWithDelta(-MAX_POSITION));
          return;
        case "End":
          handleAndPrevent(() => animateWithDelta(MAX_POSITION));
          return;
        case "j":
          handleAndPrevent(() => movePosition(1n));
          return;
        case "k":
          handleAndPrevent(() => movePosition(-1n));
          return;
        default:
          break;
      }
    },
    [isAnimating, virtualPosition, movePosition, MAX_POSITION, itemsToShow, animateToPosition]
  );

  return (
    <Wrapper ref={ref} onKeyDown={handleKeyDown} tabIndex={0}>
      <RoundHeaderBar />
      <List>
        {displayedBrackets.map((item, i) => {
          if (!item) return null;
          return (
            <BracketRow
              key={i}
              index={item.index}
              bracketBits={item.bracketBits}
              bracketId={item.bracketId}
              isFaved={favedBrackets[item.bracketId]}
              toggleFaved={toggleFaved}
            />
          );
        })}
      </List>
    </Wrapper>
  );
}

export default BracketDisplay;
