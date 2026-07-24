import corvette from '../assets/images/corvette-1962.jpg'
import toyota from '../assets/images/toyota-2000gt.jpg'
import charger from '../assets/images/dodge-charger.jpg'
import coronet from '../assets/images/dodge-coronet.jpg'
import wagon from '../assets/images/olds-cutlass-wagon.jpg'
import shipping from '../assets/images/service-shipping.jpg'
import inspection from '../assets/images/service-inspection.jpg'
import financing from '../assets/images/service-financing.jpg'

/**
 * Everything the page says lives here, so copy, pricing and inventory can be
 * updated without touching a single component.
 */

export const brand = {
  name: 'Cars Classic Autotrader',
  salesPhone: '+1 (240) 375-1288',
  showroomPhone: '+1 (701) 581-1331',
  address: '161 Trumpeter Ave, Soldotna, Alaska',
}

export const hero = {
  // \n marks the mobile line break; desktop keeps it on one line.
  headline: 'Retro cars\n1960-1970',
  kicker: 'Vintage retro\ncars USA',
  cta: 'Find a car',
}

export const nav = [
  { label: 'Cars', href: '#/cars' },
  { label: 'About Us', href: '#/who-we-are' },
  { label: 'Services', href: '#/services' },
  { label: 'Contacts', href: '#/contacts' },
]

export const cars = [
  {
    id: 'corvette-1962',
    name: '1962 Chevrolet Corvette',
    price: '$58 400',
    mileage: '41,200 miles',
    image: corvette,
    alt: 'Black 1962 Chevrolet Corvette convertible parked on a country road',
  },
  {
    id: 'toyota-2000gt',
    name: '1967 Toyota 2000GT',
    price: '$66 700',
    mileage: '14,900 miles',
    image: toyota,
    alt: 'Red 1967 Toyota 2000GT coupe photographed from the rear three-quarter',
  },
  {
    id: 'charger-1969',
    name: '1969 Dodge Charger',
    price: '$39 000',
    mileage: '62,800 miles',
    image: charger,
    alt: 'Dark green 1969 Dodge Charger driving past a grass verge',
  },
  {
    id: 'coronet-1968',
    name: '1968 Dodge Coronet',
    price: '$66 700',
    mileage: '28,300 miles',
    image: coronet,
    alt: 'Black 1968 Dodge Coronet with a white stripe parked beside an adobe wall',
  },
  {
    id: 'cutlass-1970',
    name: '1970 Oldsmobile Cutlass',
    price: '$39 000',
    mileage: '88,500 miles',
    image: wagon,
    alt: 'Orange 1970 Oldsmobile Cutlass station wagon at speed',
  },
]

/* ---------------------------------------------------------------------------
 * Catalogue — the full floor. `cars` (home page) is the first five of these,
 * so the counts on every page derive from one list.
 * ------------------------------------------------------------------------- */

export const catalogue = [
  ...cars,
  { id: 'mustang-1965', name: '1965 Ford Mustang Fastback', price: '$54 900', mileage: '73,400 miles', image: charger, alt: 'Fastback coupe on a tree-lined road' },
  { id: 'gto-1966', name: '1966 Pontiac GTO', price: '$61 500', mileage: '48,900 miles', image: coronet, alt: 'Two-door muscle coupe parked in the sun' },
  { id: 'e-type-1964', name: '1964 Jaguar E-Type Series 1', price: '$118 000', mileage: '39,700 miles', image: corvette, alt: 'Long-bonnet roadster with wire wheels' },
  { id: 'camaro-1969', name: '1969 Chevrolet Camaro SS', price: '$72 300', mileage: '55,100 miles', image: coronet, alt: 'Striped muscle coupe on a forecourt' },
  { id: 'porsche-911-1967', name: '1967 Porsche 911 S', price: '$149 000', mileage: '61,800 miles', image: toyota, alt: 'Short-wheelbase sports coupe in profile' },
  { id: 'chevelle-1966', name: '1966 Chevrolet Chevelle SS', price: '$68 400', mileage: '31,600 miles', image: charger, alt: 'Mid-size coupe photographed at speed' },
  { id: 'cadillac-deville-1964', name: '1964 Cadillac DeVille', price: '$36 800', mileage: '96,200 miles', image: wagon, alt: 'Full-size American sedan on a country road' },
  { id: 'barracuda-1970', name: '1970 Plymouth Barracuda', price: '$79 500', mileage: '44,300 miles', image: coronet, alt: 'Two-door coupe beside a rendered wall' },
  { id: 'datsun-2000-1969', name: '1969 Datsun 2000 Roadster', price: '$41 200', mileage: '58,700 miles', image: corvette, alt: 'Small open-top roadster with chrome bumpers' },
  { id: 'firebird-1968', name: '1968 Pontiac Firebird 400', price: '$57 600', mileage: '67,900 miles', image: charger, alt: 'Muscle coupe cornering on a back road' },
  { id: 'impala-1963', name: '1963 Chevrolet Impala SS', price: '$47 900', mileage: '84,500 miles', image: wagon, alt: 'Full-size two-door hardtop in motion' },
  { id: 'mgb-1966', name: '1966 MGB Roadster', price: '$28 400', mileage: '52,300 miles', image: corvette, alt: 'British roadster with the top folded down' },
  { id: 'road-runner-1969', name: '1969 Plymouth Road Runner', price: '$66 900', mileage: '49,800 miles', image: coronet, alt: 'Blacked-out muscle coupe on tarmac' },
  { id: 'thunderbird-1961', name: '1961 Ford Thunderbird', price: '$39 700', mileage: '91,400 miles', image: wagon, alt: 'Personal luxury coupe with a wide grille' },
  { id: 'alfa-giulia-1965', name: '1965 Alfa Romeo Giulia Sprint', price: '$52 100', mileage: '64,200 miles', image: toyota, alt: 'Italian coupe photographed in low sun' },
  { id: 'cougar-1967', name: '1967 Mercury Cougar XR-7', price: '$44 800', mileage: '71,600 miles', image: charger, alt: 'Two-door coupe with hidden headlamps' },
  { id: 'galaxie-1964', name: '1964 Ford Galaxie 500', price: '$33 900', mileage: '102,800 miles', image: wagon, alt: 'Full-size sedan on an open highway' },
  { id: 'corvette-1967', name: '1967 Chevrolet Corvette 427', price: '$132 000', mileage: '36,900 miles', image: corvette, alt: 'Sting Ray convertible with side pipes' },
  { id: 'charger-1968', name: '1968 Dodge Charger R/T', price: '$88 200', mileage: '42,100 miles', image: charger, alt: 'Coke-bottle bodied coupe at speed' },
  { id: 'skylark-1965', name: '1965 Buick Skylark Gran Sport', price: '$46 300', mileage: '77,500 miles', image: coronet, alt: 'Two-door hardtop parked in shade' },
  { id: 'vista-cruiser-1969', name: '1969 Oldsmobile Vista Cruiser', price: '$31 700', mileage: '108,300 miles', image: wagon, alt: 'Long-roof estate with a raised glass panel' },
  { id: 'fairlane-1966', name: '1966 Ford Fairlane GT', price: '$42 500', mileage: '69,400 miles', image: charger, alt: 'Mid-size coupe on a rural road' },
  { id: 'riviera-1963', name: '1963 Buick Riviera', price: '$49 800', mileage: '81,200 miles', image: wagon, alt: 'Sharp-edged luxury coupe in profile' },
  { id: 'satellite-1967', name: '1967 Plymouth Satellite', price: '$37 400', mileage: '93,700 miles', image: coronet, alt: 'Two-door hardtop beside a low wall' },
  { id: 'healey-3000-1965', name: '1965 Austin-Healey 3000 Mk III', price: '$71 900', mileage: '47,600 miles', image: corvette, alt: 'British sports roadster with a folded hood' },
  { id: 'nova-1968', name: '1968 Chevrolet Nova SS', price: '$51 200', mileage: '59,900 miles', image: coronet, alt: 'Compact muscle coupe on asphalt' },
  { id: 'continental-1966', name: '1966 Lincoln Continental', price: '$43 600', mileage: '88,100 miles' , image: wagon, alt: 'Slab-sided luxury sedan on a boulevard' },
]

export const inventoryCount = catalogue.length

export const inventory = {
  total: catalogue.length,
  remaining: catalogue.length - cars.length,
}

export const stats = [
  { value: '32', label: 'Retro car' },
  { value: '400', label: 'Satisfied clients' },
  { value: '5', suffix: 'Years', label: 'Delighting our clients' },
]

export const aboutCopy =
  'From acquisition to restoration, we specialize in iconic automobiles, ensuring each drive is a celebration of timeless style. Elevate your journey with our passion for preserving automotive heritage.'

export const services = [
  {
    id: 'shipping',
    number: '01',
    title: 'Shipping',
    image: shipping,
    alt: 'Enclosed car transporter loaded with vehicles',
    blurb: 'Enclosed, insured transport to your door in all 50 states.',
    cta: 'Deliver the car',
    body: [
      'We move cars with hauliers who carry classics for a living. Every vehicle is soft-strapped over the wheels rather than the chassis, photographed at load and at handover, and covered for its agreed value from the moment it leaves the showroom floor.',
      'Enclosed transport is the default for anything with fresh paint or a period interior, and we will tell you when open transport is the sensible choice instead. For international buyers we handle container loading, customs paperwork and the marine leg through the same two agents we have used since 2019.',
      'You get the driver’s name and number when the car is collected, and a photograph on arrival. Most deliveries in the lower 48 land within nine days of pickup.',
    ],
  },
  {
    id: 'warranty',
    number: '02',
    title: 'Warranty purchase',
    image: inspection,
    alt: 'Technician inspecting an engine bay with the hood raised',
    blurb: 'A 120-point mechanical inspection and a 12-month cover on every sale.',
    cta: 'Book an inspection',
    body: [
      'Every car is stripped back far enough to know what it actually is. Compression and leak-down on each cylinder, the car on the lift for an hour, brake lines and fuel lines traced end to end, and a road test long enough to get everything properly hot.',
      'What we find goes in the file, including the things we chose not to change. Original paint with a repair in one wing is described that way, with the photographs to match. Nothing is presented as concours unless it would survive being judged.',
      'Cars leaving our floor carry twelve months of mechanical cover on the engine, gearbox, axle and cooling system. If a fault turns up in that window, bring it back to us or to a shop you trust and we will settle the bill.',
    ],
  },
  {
    id: 'financing',
    number: '03',
    title: 'Financing',
    image: financing,
    alt: 'Model sports car next to stacks of coins',
    blurb: 'Classic-car lending from 60 to 144 months, approved in two days.',
    cta: 'Check your rate',
    body: [
      'Collector cars do not depreciate the way a used sedan does, and the lenders we work with price them accordingly. Terms run from sixty to a hundred and forty-four months, with the car itself as the security rather than a personal guarantee.',
      'Send us the vehicle you are considering and we will come back inside two business days with a rate, a monthly figure and the deposit required. Running the numbers costs nothing and leaves no mark on your credit file until you choose to proceed.',
      'We are paid the same whether you finance or pay outright, so the advice you get here is about what the car is worth and what the money costs — not about moving you onto a particular product.',
    ],
  },
]

export const faqs = [
  {
    q: 'Do you offer financing options for purchasing classic cars?',
    a: 'Yes. We work with three lenders that specialise in collector vehicles, with terms from 60 to 144 months. Send us the car you have in mind and we will come back with a rate and a monthly figure within two business days.',
  },
  {
    q: 'Are the showcased cars fully restored or in original condition?',
    a: 'Both. Every listing states whether the car is a rotisserie restoration, a sympathetic refresh or an unrestored survivor, and the build sheet with receipts is available on request.',
  },
  {
    q: 'Do you assist with shipping for purchased classic cars?',
    a: 'We arrange enclosed, fully insured transport anywhere in the United States and handle export paperwork and container loading for overseas buyers.',
  },
  {
    q: 'Are your vintage cars certified or inspected for authenticity?',
    a: 'Each car goes through a 120-point mechanical inspection and a numbers-matching check against factory records before it reaches the showroom floor.',
  },
  {
    q: 'Can I request additional photos before purchasing?',
    a: 'Yes, we welcome and encourage requests for more detailed photographs or videos of any vehicle in our inventory. Contact our team and we\u2019ll arrange the necessary details for your peace of mind.',
  },
]

export const footerColumns = [
  {
    id: 'inventory',
    title: 'Inventory',
    links: [
      { label: 'Cars', href: '#/cars' },
      { label: 'About Us', href: '#/who-we-are' },
      { label: 'Services', href: '#/services' },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    links: [
      { label: 'How to rent', href: '#/#faq' },
      { label: 'Contacts', href: '#/contacts' },
      { label: 'Sign in', href: '#/sign-in' },
    ],
  },
]

/* ---------------------------------------------------------------------------
 * Car detail page
 * ------------------------------------------------------------------------- */

export const featuredCar = {
  id: 'toyota-2000gt',
  name: '1967 Toyota 2000GT',
  price: '$66 700',
  stock: '1967 Toyota 2000GT — STK 2801',
  specs: [
    { label: 'Make', value: 'Toyota' },
    { label: 'Mileage', value: '14,900 miles' },
    { label: 'Model', value: '2000GT' },
    { label: 'Engine Size', value: '1,988cc I6' },
    { label: 'Transmission', value: '5-speed manual' },
    { label: 'Year', value: '1967' },
    { label: 'VIN', value: 'MF10-10123' },
    { label: 'Type', value: 'Hardtop coupe' },
    { label: 'Body Color', value: 'Solar Red' },
    { label: 'Interior Color', value: 'Black' },
  ],
  story: [
    'The 2000GT rewrote what the world expected of a Japanese car. Yamaha built the bodies by hand alongside Toyota engineers, and the result was a grand tourer that outran an E-Type on the proving ground and looked like nothing else on the road in 1967.',
    'This car left the Motomachi line in Solar Red over black vinyl and has been kept to that specification throughout. A bare-shell restoration completed in 2016 addressed the aluminium bodywork, the plexiglass headlamp covers and the full complement of Jaeger instruments, all of which are original to the chassis.',
    'Under the long louvred bonnet sits the 1,988cc twin-cam six, fed by three Solex carburettors and rebuilt at 12,100 miles with a fresh timing chain and valve seats. It pulls cleanly to the 7,000rpm redline and pairs with the original five-speed gearbox, which shifts without a rattle.',
    'The rosewood dash, Nardi wheel and Toyota-stamped toolkit are all present, along with the original owner’s manual and the restoration file. Only 351 examples were built; this is chassis 123 of that run.',
  ],
}

/* ---------------------------------------------------------------------------
 * Who are we page
 * ------------------------------------------------------------------------- */

export const story = {
  heading: 'Who\nare we?',
  cta: 'Read reviews',
  lead: 'Cars Classic Autotrader — Soldotna, Alaska, since 2019',
  body: [
    'We started with one Charger in a rented two-bay garage and a conviction that the collector market was badly served by people who had never turned a wrench. Five years on we hold thirty-two cars at any one time, and every one of them has been through our own shop before it reaches the floor.',
    'Buying is the easy part. Sorting a car so that it starts on a cold morning, tracks straight at seventy and stops without drama takes months, and that work happens here rather than at a subcontractor. Our two technicians between them have forty years on carburetted American iron and Japanese twin-cams.',
    'We publish the build sheet, the receipts and the inspection photographs for every listing, including the parts that are not perfect. A survivor with honest patina is described as exactly that. If a car has been repainted, you will read where and why.',
    'Four hundred people have bought from us and a good number have come back for a second car. That is the only figure on this page we really care about.',
  ],
}
