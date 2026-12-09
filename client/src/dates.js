const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function toKey(date) {
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return date.getFullYear() + '-' + month + '-' + day;
}

export function lastSevenDays() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push({ key: toKey(date), label: DAY_NAMES[date.getDay()], minutes: 0 });
    }
    return days;
}

export function formatDate(key) {
    const [year, month, day] = key.slice(0, 10).split('-');
    return month + '/' + day + '/' + year;
}