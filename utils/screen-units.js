export default function getUnits({ height, width }) {
  return {
    vw: width / 100,
    vh: height / 100,
  }
}