# Motion

- Establish why each animation exists: orient, indicate state, guide attention, preserve continuity or express brand. Remove motion that slows the task or creates noise. Do not animate every section.
- Plan an entrance, micro-interactions and transitions with a consistent timing language; typical small feedback may be ~120–200ms, transitions ~200–400ms, larger narrative moments longer only by design. Measure instead of enforcing universal durations.
- Use an appropriate easing curve: decelerate arrivals, accelerate exits, smooth bidirectional changes. Match movement direction to spatial relationship. Avoid overshoot for consequential actions such as payments and destructive confirmations.
- Prefer compositor-friendly opacity/transform for frequent movement; test expensive filter/blur, layout-triggering or large canvas effects using traces and lower-powered devices. Choose CSS for simple motion, a maintained animation library when complexity warrants; do not install gratuitous dependencies.
- Make hero/intro cinematic only when aligned with brand and usability. Never lock essential controls or content behind loading, scrolling or an unskippable decorative intro; no fake progress. Content must remain visible with JS unavailable when feasible.
- Scroll effects should follow normal scrolling, maintain content readability, avoid trapping or hijacking input and not create blank reveal gaps. Use reliable fallback when observers fail.
- Respect prefers-reduced-motion; remove nonessential transforms, parallax, zoom, autoplay and looping motion for affected users, while preserving state feedback and content. Provide pause/stop controls as required. Avoid flashing.
- Test timing at slow CPU/network, touch/keyboard, interrupt/reverse interactions, resize, back navigation and reduced-motion mode. Capture real screenshots or recording at matching conditions; inspect performance and layout stability. Never fabricate motion verification.
