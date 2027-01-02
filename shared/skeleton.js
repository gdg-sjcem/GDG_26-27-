// Skeleton handoff: shimmer placeholder on each image until it loads
{
    $$('img').forEach(img => {
        if (img.complete && img.naturalWidth) return; // already cached, no skeleton needed
        img.classList.add('skel');
        // Loaded: fade the photo in over the skeleton, then remove the skeleton
        img.addEventListener('load', () => {
            img.classList.add('loaded');
            setTimeout(() => img.classList.remove('skel', 'loaded'), 400); // matches the .4s fade
        }, { once: true });
        // Failed: just remove the shimmer (the team code shows initials for people)
        img.addEventListener('error', () => img.classList.remove('skel'), { once: true });
    });
}