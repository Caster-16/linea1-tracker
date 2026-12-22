import { FrontTrainIcon } from "./icons/TrainIcons";

export default function TrainCounters({ remainingToBayovar, remainingToVes }) {
  return (
    <section className="counters-grid">
      <div className="counter-card bay-card">
        <div className="counter-icon-circle green">
          <FrontTrainIcon className="card-train-icon" />
        </div>
        <div className="counter-label">
          <span>Trenes restantes hacia</span>
          <strong>Bayóvar (←)</strong>
        </div>
        <span className="counter-sep" />
        <span className="counter-value green">{remainingToBayovar}</span>
      </div>

      <div className="counter-card ves-card">
        <div className="counter-icon-circle blue">
          <FrontTrainIcon className="card-train-icon" />
        </div>
        <div className="counter-label">
          <span>Trenes restantes hacia</span>
          <strong>Villa El Salvador (→)</strong>
        </div>
        <span className="counter-sep" />
        <span className="counter-value blue">{remainingToVes}</span>
      </div>
    </section>
  );
}
