export const formatDate = (isoString?: Date | string | null) =>
    isoString
        ? new Date(isoString).toLocaleDateString('uk-UA', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })
        : '—';
