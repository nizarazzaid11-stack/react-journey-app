function VoteSummary({ total, leaders, onReset }) {
  let status;
  if (total === 0) {
    status = <p>Belum ada vote.</p>;
  } else if (leaders.length > 1) {
    status = <p className="tie">Seri!</p>;
  } else {
    status = (
      <p>
        Tertinggi: <strong>{leaders[0].name}</strong>
      </p>
    );
  }

  return (
    <div className="vote-summary">
      <p>
        Total vote: <strong>{total}</strong>
      </p>
      {status}
      <button onClick={onReset} disabled={total === 0}>
        Reset
      </button>
    </div>
  );
}

export default VoteSummary;
