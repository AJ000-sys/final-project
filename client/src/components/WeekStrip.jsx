export default function WeekStrip({ days }) {
    let max = 60;
    for (const d of days) {
        if (d.minutes > max) max = d.minutes;
    }

    return (
        <ul className="strip">
            {days.map((d) => (
                <li key={d.key}>
                    <span className="bar-track">
                        <span className="bar" style={{ height: (d.minutes / max) * 100 + '%' }} />
                    </span>
                    <span className="strip-mins">{d.minutes || '–'}</span>
                    <span className="strip-day">{d.label}</span>
                </li>
            ))}
        </ul>
    );
}