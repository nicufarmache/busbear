export function ComposeStyle (styles) {
  return styles
    .filter(style => !!style)
    .reduce((prev, current) => {
      const result = { ...prev };
      for (const [key, value] of Object.entries(current)) {
        result[key] = result[key] || {}
        result[key] = {...result[key], ...value}
      }
      return result;
    }, {})
}
