import SIZE from './models.json'

const car = (id, name, cls, price, kmh, low, pull, acc, grip, steer, mass, paint) => ({ id, name, cls, price, stats: { vmax: kmh / 3.6, low, pull, acc, grip, steer, mass }, paint, ...SIZE[id] })

export const CARS = [
  car('fizz', 'Fizz', 'city', 0, 150, 22, 0.72, 9, 1.05, 0.72, 0.75, 4),
  car('dorsan', 'Dorsan X', 'pickup', 900, 175, 23, 0.77, 10, 0.95, 0.58, 1.7, 7),
  car('velmar', 'Velmar 5', 'sport', 1800, 200, 24, 0.82, 10.8, 1.05, 0.64, 1.15, 3),
  car('brontek', 'Brontek V8', 'muscle', 3200, 225, 27, 0.88, 12.2, 0.98, 0.58, 1.4, 1),
  car('obelon', 'Obelon', 'armor', 4800, 245, 29, 0.92, 13, 1.02, 0.55, 2.4, 2),
  car('tarkon', 'Tarkon R', 'retro', 6800, 270, 28, 0.92, 13, 1.16, 0.66, 1.1, 5),
  car('solvane', 'Solvane', 'sport', 9500, 295, 29, 0.95, 13.8, 1.2, 0.66, 1.05, 6),
  car('arvex', 'Arvex 9', 'super', 13000, 318, 30, 0.97, 14.6, 1.32, 0.7, 0.98, 0),
  car('grivex', 'Grivex GT', 'super', 18000, 342, 31, 0.99, 15.4, 1.42, 0.68, 1.1, 2),
  car('noctyra', 'Noctyra', 'hyper', 24000, 370, 33, 1.02, 16.5, 1.5, 0.66, 1.2, 5)
]
