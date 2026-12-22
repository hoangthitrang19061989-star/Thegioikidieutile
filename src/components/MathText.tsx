import React, { useMemo } from "react";
import katex from "katex";

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

/**
 * Renders genuine MathType / LaTeX textbook typography using KaTeX.
 */
export function MathFormula({ latex, display = false, className = "" }: MathFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: "htmlAndMathml",
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Parses Vietnamese prose containing inline `$...$` LaTeX math segments
 * and renders prose as safe React text nodes and math segments with KaTeX.
 */
export function RichMathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const parts = useMemo(() => {
    const tokens: Array<{ kind: "text" | "math"; value: string }> = [];
    const regex = /\$([^$]+)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ kind: "text", value: text.slice(lastIndex, match.index) });
      }
      tokens.push({ kind: "math", value: match[1] });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      tokens.push({ kind: "text", value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part.kind === "math" ? (
          <MathFormula key={idx} latex={part.value} className="inline-block align-baseline mx-0.5" />
        ) : (
          <React.Fragment key={idx}>{part.value}</React.Fragment>
        )
      )}
    </span>
  );
}

interface FractionProps {
  numerator: string;
  denominator: string;
  className?: string;
}

export function MathFraction({ numerator, denominator, className = "" }: FractionProps) {
  return (
    <MathFormula
      latex={`\\frac{${numerator}}{${denominator}}`}
      className={`inline-block align-middle mx-0.5 ${className}`}
    />
  );
}

export function FormulaDirect({
  showCondition = true,
  className = "",
}: {
  showCondition?: boolean;
  className?: string;
}) {
  const latex = showCondition ? "y = ax \\quad (a \\neq 0)" : "y = ax";
  return <MathFormula latex={latex} className={className} />;
}

export function FormulaInverse({
  showCondition = true,
  className = "",
}: {
  showCondition?: boolean;
  className?: string;
}) {
  const latex = showCondition ? "y = \\frac{a}{x} \\quad (a \\neq 0)" : "y = \\frac{a}{x}";
  return <MathFormula latex={latex} className={className} />;
}
