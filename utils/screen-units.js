export default function getUnits({ height, width }) {
  const maxWidth = height/1.8

  return {
    maxWidth,
    vw: (width < maxWidth) ? width / 100 : maxWidth / 100,
    vh: height / 100,
  }
}