import { cn } from "@/lib/utils";

const rootSvgAttributes = new Set([
  "xmlns",
  "width",
  "height",
  "viewBox",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "class",
]);
const shapeSvgAttributes = new Set([
  ...rootSvgAttributes,
  "cx",
  "cy",
  "r",
  "x",
  "y",
  "rx",
  "ry",
  "x1",
  "x2",
  "y1",
  "y2",
  "d",
]);

function sanitizeSvgAttributes(
  source: string,
  allowedAttributes: Set<string>,
) {
  const attributePattern = /\s+([a-zA-Z][\w:-]*)\s*=\s*(["'])([\s\S]*?)\2/g;
  let cursor = 0;
  let sanitized = "";
  let match: RegExpExecArray | null;

  while ((match = attributePattern.exec(source)) !== null) {
    if (
      source.slice(cursor, match.index).trim() ||
      !allowedAttributes.has(match[1])
    ) {
      return null;
    }

    const [, name, , value] = match;
    if (
      /[\u0000-\u001f]/.test(value) ||
      (name === "xmlns" && value !== "http://www.w3.org/2000/svg") ||
      (["fill", "stroke"].includes(name) &&
        !/^(?:none|currentColor|#[\da-f]{3,8}|[a-z]+)$/i.test(value)) ||
      (name === "class" && !/^[\w\s-]*$/.test(value)) ||
      (name === "d" && !/^[\w\s,.-]+$/.test(value))
    ) {
      return null;
    }

    sanitized += ` ${name}="${value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")}"`;
    cursor = attributePattern.lastIndex;
  }

  return source.slice(cursor).trim() ? null : sanitized;
}

function sanitizeSvgIcon(svg: string | null) {
  if (!svg) return null;

  const svgMatch = svg.match(/^\s*<svg\b([^>]*)>([\s\S]*?)<\/svg>\s*$/i);
  if (!svgMatch) return null;

  const rootAttributes = sanitizeSvgAttributes(
    svgMatch[1],
    rootSvgAttributes,
  );
  if (rootAttributes === null) return null;

  const shapePattern =
    /<(circle|rect|path|line|polyline|polygon|ellipse)\b([^<>]*?)\/>/gi;
  const shapes = svgMatch[2];
  let cursor = 0;
  let sanitizedShapes = "";
  let match: RegExpExecArray | null;

  while ((match = shapePattern.exec(shapes)) !== null) {
    if (shapes.slice(cursor, match.index).trim()) return null;

    const attributes = sanitizeSvgAttributes(
      match[2],
      shapeSvgAttributes,
    );
    if (attributes === null) return null;

    sanitizedShapes += `<${match[1]}${attributes}/>`;
    cursor = shapePattern.lastIndex;
  }

  if (shapes.slice(cursor).trim()) return null;
  return `<svg${rootAttributes}>${sanitizedShapes}</svg>`;
}

interface SafeSvgIconProps {
  svg: string | null;
  className?: string;
}

export default function SafeSvgIcon({ svg, className }: SafeSvgIconProps) {
  const sanitizedSvg = sanitizeSvgIcon(svg);
  if (!sanitizedSvg) return null;

  return (
    <span
      className={cn(className)}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
    />
  );
}
