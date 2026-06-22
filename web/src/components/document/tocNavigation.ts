export type HeadingPosition = { id: string; top: number };

export function selectActiveHeading(
  headings: HeadingPosition[],
  scrollTop: number,
  threshold = 120
) {
  if (headings.length === 0) return undefined;
  const readingLine = scrollTop + threshold;
  let active = headings[0].id;
  for (const heading of headings) {
    if (heading.top > readingLine) break;
    active = heading.id;
  }
  return active;
}
