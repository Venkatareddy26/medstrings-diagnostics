// JSON lives in a non-executable script element. Escape HTML delimiters so even
// catalogue text containing </script> cannot create markup or executable code.
export function serializePageData(data) {
  return JSON.stringify(data).replace(
    /[<>&\u2028\u2029]/g,
    (character) =>
      `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}
