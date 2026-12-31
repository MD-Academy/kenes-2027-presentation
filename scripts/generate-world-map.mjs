import { readFileSync, writeFileSync } from 'node:fs'
import { geoGraticule, geoInterpolate, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature, mesh } from 'topojson-client'

const topology = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)))
const countries = feature(topology, topology.objects.countries)
const borders = mesh(topology, topology.objects.countries, (a, b) => a !== b)

const width = 1800
const height = 900
const projection = geoNaturalEarth1().fitExtent(
  [
    [16, 8],
    [width - 16, height - 8],
  ],
  { type: 'Sphere' },
)
const path = geoPath(projection).digits(1)

const israel = [34.7818, 32.0853]
const destinations = [
  { name: 'Prague', coord: [14.4378, 50.0755] },
  { name: 'Olomouc', coord: [17.2509, 49.5938] },
  { name: 'Debrecen', coord: [21.6273, 47.5316] },
  { name: 'Kaunas', coord: [23.9036, 54.8985] },
  { name: 'Zagreb', coord: [15.9819, 45.815] },
  { name: 'New York', coord: [-74.006, 40.7128] },
  { name: 'Toronto', coord: [-79.3832, 43.6532] },
]

function arcPath(from, to) {
  const interpolate = geoInterpolate(from, to)
  const coordinates = []
  for (let i = 0; i <= 72; i += 1) coordinates.push(interpolate(i / 72))
  return path({ type: 'LineString', coordinates })
}

function project(coord) {
  const point = projection(coord)
  if (!point) throw new Error(`Could not project ${coord}`)
  return point
}

const land = countries.features
  .map((country) => path(country))
  .filter(Boolean)
  .map((d) => `<path d="${d}"/>`)
  .join('')

const borderPath = path(borders)
const sphere = path({ type: 'Sphere' })
const graticule = path(geoGraticule().step([20, 20])())

const arcs = destinations
  .map((city) => `<path d="${arcPath(israel, city.coord)}"/>`)
  .join('')

const dots = [{ name: 'Israel', coord: israel }, ...destinations]
  .map((city) => {
    const [x, y] = project(city.coord)
    const origin = city.name === 'Israel'
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${origin ? 5.2 : 3.6}" class="${origin ? 'origin' : 'city'}"/>`
  })
  .join('')

const ny = project([-74.006, 40.7128])
const beforeNy = projection(geoInterpolate(israel, [-74.006, 40.7128])(0.965))
const angle = (Math.atan2(ny[1] - beforeNy[1], ny[0] - beforeNy[0]) * 180) / Math.PI

const cropTop = projection([0, 84])[1]
const cropBottom = projection([0, -58])[1]
const cropHeight = cropBottom - cropTop

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${cropTop.toFixed(1)} ${width} ${cropHeight.toFixed(1)}" role="img" aria-label="World map with routes from Israel">
  <style>
    .sphere { fill: none; }
    .graticule { fill: none; stroke: #1d2a5a; stroke-width: 0.6; opacity: 0.08; }
    .land path { fill: #1d2a5a; stroke: none; }
    .borders { fill: none; stroke: #f4efe6; stroke-width: 0.7; opacity: 0.55; }
    .arcs path { fill: none; stroke: #c2913c; stroke-width: 3.2; stroke-linecap: round; opacity: 0.96; }
    .dots .city { fill: #c2913c; stroke: #fffdf9; stroke-width: 1.6; }
    .dots .origin { fill: #c2913c; stroke: #1d2a5a; stroke-width: 2; }
    .plane path { fill: #1d2a5a; }
  </style>
  <path class="sphere" d="${sphere}"/>
  <path class="graticule" d="${graticule}"/>
  <g class="land">${land}</g>
  <path class="borders" d="${borderPath}"/>
  <g class="arcs">${arcs}</g>
  <g class="dots">${dots}</g>
  <g class="plane" transform="translate(${(ny[0] + 18).toFixed(1)} ${(ny[1] - 14).toFixed(1)}) rotate(${angle.toFixed(1)}) scale(1.35)">
    <path d="M-11 0h16l7 2.2-7 2.2H-11l-3.2-2.2z"/>
    <path d="M-1 0-6-7.5h2.4L4 0z"/>
    <path d="M-1 4.4-6 12h2.4L4 4.4z"/>
  </g>
</svg>
`

writeFileSync(new URL('../public/images/world-routes.svg', import.meta.url), svg)
console.log('wrote public/images/world-routes.svg', svg.length)
