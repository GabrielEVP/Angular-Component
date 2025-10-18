// CSS Module declarations for Storybook
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.scss' {
  const content: Record<string, string>;
  export default content;
}

// Global CSS files
declare module '*/styles.css' {
  const content: string;
  export default content;
}

declare module '*/tailwind-fallback.css' {
  const content: string;
  export default content;
}

// Node.js require function for CSS imports
declare function require(id: string): unknown;
