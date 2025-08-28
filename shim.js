import { Buffer } from 'buffer';

// This is a robust way to ensure 'global' is defined.
if (typeof global.self === 'undefined') {
  Object.defineProperty(global, 'self', {
    value: global
  });
}

// Polyfill for Buffer
if (typeof global.Buffer === 'undefined') {
  global.Buffer = Buffer;
}

// Polyfill for ArrayBuffer (if needed)
if (typeof global.ArrayBuffer === 'undefined') {
  global.ArrayBuffer = ArrayBuffer;
}

// This is a common requirement for jsPDF and other libraries
if (typeof global.TextDecoder === 'undefined') {
  // If TextDecoder is not available, you can provide a mock or a polyfill library
  // For simplicity, we can provide a basic mock if it causes the app to crash.
  // In a real app, you would use a more complete polyfill like 'text-encoding'
  class TextDecoder {
    decode(uint8Array) {
      // Basic mock implementation for common use cases
      return String.fromCharCode.apply(null, uint8Array);
    }
  }
  global.TextDecoder = TextDecoder;
}