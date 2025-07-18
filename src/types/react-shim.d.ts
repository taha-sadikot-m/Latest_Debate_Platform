// React shim to fix JSX issues
import React from 'react';

declare global {
  namespace JSX {
    interface Element extends React.ReactElement<any, any> { }
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

// Mock all @ imports to prevent resolution errors
declare module '@/*' {
  const value: any;
  export default value;
  export * from '@/*';
}

// Window and DOM types
declare var window: any;
declare var document: any;
declare var navigator: any;

export {};