export function formatHour(hour: number | null | undefined): string | undefined {
    if (hour == null || !Number.isInteger(hour) || hour < 0 || hour > 23) return undefined;
    return String(hour).padStart(2, '0') + ':00';
}
