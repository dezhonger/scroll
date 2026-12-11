export function getScheduledTaskId(): string | null {
    if (!/^\/scheduled\/?$/.test(window.location.pathname)) return null;
    return new URLSearchParams(window.location.search).get('automationId') || null;
}

export function findScheduledResult(scope: ParentNode): HTMLElement | undefined {
    const results = scope.querySelectorAll<HTMLElement>('section [data-search-result-target] [data-markdown-text-style]');
    return Array.from(results).find((result) => {
        const { width, height } = result.getBoundingClientRect();
        return width > 0 && height > 0;
    });
}

export function expandScheduledResultFor(target: HTMLElement): boolean {
    const preview = target.closest<HTMLElement>('[data-search-result-target]');
    if (!preview || target.getBoundingClientRect().bottom <= preview.getBoundingClientRect().bottom) return false;

    // The preview and its expand button sit in the same control wrapper.
    const button = preview.parentElement?.parentElement?.querySelector<HTMLButtonElement>(
        ':scope > button[data-thread-find-skip][aria-expanded="false"]'
    );
    button?.click();
    return !!button;
}
