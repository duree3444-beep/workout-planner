// 강도 막대: onChange가 있으면 눌러서 바꿀 수 있고, 없으면 보여주기만 한다
export default function LevelBar({ level = 1, onChange, showLabel = true }) {
  return (
    <div className="level" role="group" aria-label={`운동 강도 ${level}/5`}>
      {showLabel && <span className="level-label">강도 {level}/5</span>}
      <div className="segs">
        {[1, 2, 3, 4, 5].map((n) =>
          onChange ? (
            <button
              key={n}
              className={n <= level ? 'seg on' : 'seg'}
              aria-label={`강도 ${n}`}
              onClick={() => onChange(n)}
            />
          ) : (
            <i key={n} className={n <= level ? 'seg on' : 'seg'} />
          )
        )}
      </div>
    </div>
  );
}
