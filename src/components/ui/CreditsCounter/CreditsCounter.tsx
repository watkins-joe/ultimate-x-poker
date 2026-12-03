import "./CreditsCounter.css";

interface CreditMeterProps {
  balanceCents: number;
  creditsMode: boolean;
  denominationValueCents: number;
  onModeChange: () => void;
}

export function CreditMeter({
  balanceCents,
  creditsMode,
  denominationValueCents,
  onModeChange,
}: CreditMeterProps) {
  const amountDollars = balanceCents / 100;
  const credits =
    balanceCents === 0 ? 0 : Math.floor(balanceCents / denominationValueCents);

  return (
    <button
      className="credit-meter-toggle"
      type="button"
      onClick={onModeChange}
    >
      {creditsMode ? (
        <output className="credit-meter">CREDIT {credits}</output>
      ) : (
        <output className="credit-meter">
          CREDIT ${amountDollars.toFixed(2)}
        </output>
      )}
    </button>
  );
}
