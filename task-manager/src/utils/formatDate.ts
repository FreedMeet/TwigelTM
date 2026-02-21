export const formatDate = (isoString?: string | Date | number) =>
    isoString
        ? new Date(isoString).toLocaleDateString('uk-UA', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })
        : '—';