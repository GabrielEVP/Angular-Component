declare module '*.md' {
  const content: string;
  export default content;
}

// CSS imports for Storybook
declare module '*.css';
declare module '*.scss';

// Node.js require function
declare function require(module: string): unknown;
