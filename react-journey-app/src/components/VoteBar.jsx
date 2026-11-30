function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  // Cek total === 0 dulu supaya tidak terjadi 0 / 0 = NaN
  const percentA = total === 0 ? 50 : (votesA / total) * 100;

  return (
    <div
      className="vote-bar"
      role="progressbar"
      aria-valuenow={Math.round(percentA)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Perbandingan vote kandidat pertama"
    >
      <div className="vote-bar-a" style={{ width: `${percentA}%` }} />
      <div className="vote-bar-b" style={{ width: `${100 - percentA}%` }} />
    </div>
  );
}

export default VoteBar;
