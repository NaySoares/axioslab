export function getYearByDate(date: Date): string {
      const year = date.getFullYear();
      return year.toString();
  }

export function getDuration(initialDate: Date, endDate: Date): string {
    const diffInMs = endDate.getTime() - initialDate.getTime();
    const diffInMonths = Math.floor(diffInMs / (1000 * 60 * 60 * 24 * 30.44));
    const years = Math.floor(diffInMonths / 12);
    const months = diffInMonths % 12;

    let durationString = '';
    if (years > 0) {
        durationString += `${years} ano${years > 1 ? 's' : ''}`;
    }
    if (months > 0) {
        if (years > 0) {
            durationString += ' ';
        }
        durationString += `${months} ${months > 1 ? 'meses' : 'mês'}`;
    }

    return durationString;
}

export function getMouthAndYearByDate(date: Date): string {
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    return `${month} de ${year}`;
}