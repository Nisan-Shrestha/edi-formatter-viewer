/**
 * Ambient type declarations for module system compatibility
 */

declare const module: { exports: any } | undefined;
declare function require(id: string): any;

interface Delimiters {
  segmentTerminator: string;
  elementSeparator: string;
  componentSeparator: string;
}

interface Segment {
  index: number;
  id: string;
  raw: string;
  elements: string[];
  startOffset: number;
  endOffset: number;
}

interface FormatResult {
  formatted: string;
  segmentCount: number;
  delimiters: Delimiters;
}

interface ValidationResult {
  id: string;
  label: string;
  pass: boolean;
  detail: string;
}
