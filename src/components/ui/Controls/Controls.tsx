import {
  BETTING_OPTIONS,
  DENOMINATIONS,
  type BetAmount,
  type Denomination,
} from "../../../config/gameConfig";
import type { GameDefinition } from "../../../config/games";
import Button from "../Button/Button";
import "./Controls.scss";

interface ControlsProps {
  currentBet: BetAmount;
  denomination: Denomination;
  canDeal: boolean;
  canBetMax: boolean;
  isRoundActive: boolean;
  isBetting: boolean;
  isResetConfirmationActive: boolean;
  gameName: GameDefinition["name"];
  canDraw: boolean;
  isDrawing: boolean;
  canSpeedUpDraw: boolean;
  onBetChange: (bet: BetAmount) => void;
  onDeal: (bet?: BetAmount) => void;
  onDraw: () => void;
  onSpeedUpDraw: () => void;
  onResetBalance: () => void;
  onDenomClick: () => void;
  onMenuClick: () => void;
  onPaytableClick: () => void;
  onVolumeClick: () => void;
}

function Controls({
  currentBet,
  denomination,
  canDeal,
  canBetMax,
  isRoundActive,
  isBetting,
  isResetConfirmationActive,
  gameName,
  canDraw,
  isDrawing,
  canSpeedUpDraw,
  onBetChange,
  onDeal,
  onDenomClick,
  onMenuClick,
  onPaytableClick,
  onVolumeClick,
  onDraw,
  onSpeedUpDraw,
  onResetBalance,
}: ControlsProps) {
  const currentBetIndex = BETTING_OPTIONS.indexOf(currentBet);
  const canChangeBet = !isRoundActive;

  return (
    <>
      <div className="controls--container">
        <div className="controls--column">
          <Button
            disabled={!canChangeBet}
            text="BET UP"
            onButtonClick={() => {
              const nextBet =
                BETTING_OPTIONS[(currentBetIndex + 1) % BETTING_OPTIONS.length];
              onBetChange(nextBet);
            }}
          />
          <Button
            disabled={isRoundActive}
            text="MENU"
            onButtonClick={onMenuClick}
          />
        </div>
        <div className="controls--column">
          <div className="bet">BET {currentBet}</div>
          <div className="denom">
            <button
              aria-label="Change denomination"
              disabled={isRoundActive}
              onClick={onDenomClick}
              type="button"
            >
              <img
                alt={`${denomination} denomination`}
                src={`/assets/ui/denoms/${DENOMINATIONS[denomination].image}`}
              />
            </button>
          </div>
          <Button disabled={false} text="..." onButtonClick={onPaytableClick} />
        </div>
        <div className="controls--column">
          <Button
            disabled={!canChangeBet || !canBetMax}
            text="BET MAX"
            sound="maxBet"
            onButtonClick={() => {
              const maxBet = BETTING_OPTIONS[BETTING_OPTIONS.length - 1];
              onBetChange(maxBet);
              onDeal(maxBet);
            }}
          />
          <Button
            disabled={
              canSpeedUpDraw
                ? false
                : isDrawing ||
                  isBetting ||
                  (canDraw ? false : !canDeal || isRoundActive)
            }
            text={canDraw || canSpeedUpDraw ? "DRAW" : "DEAL"}
            visuallyDisabled={canSpeedUpDraw}
            onButtonClick={() => {
              if (canSpeedUpDraw) {
                onSpeedUpDraw();
              } else if (canDraw) {
                onDraw();
              } else {
                onDeal();
              }
            }}
          />
        </div>
      </div>
      <div className="game-info">
        <button
          aria-label="Reset balance by clicking twice"
          className={`game-name ${isResetConfirmationActive ? " confirming" : ""}`}
          disabled={isRoundActive}
          onClick={onResetBalance}
          type="button"
        >
          {isResetConfirmationActive ? "ARE YOU SURE?" : gameName}
        </button>
        <button
          aria-label="Open sound volume settings"
          className="game-status"
          onClick={onVolumeClick}
          type="button"
        >
          {!isRoundActive ? "GAME OVER" : ""}
        </button>
      </div>
    </>
  );
}

export default Controls;
