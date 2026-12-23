/* Shared rate cards and catalogue order */
const HTFleet=(()=>{
const art={};
art['everest']='ht-car-everest.jpg';
art['mg']='ht-car-mg.jpg';
art['grey-raptor']='ht-car-grey-raptor.jpg';
art['wildtrak']='ht-car-wildtrak.jpg';
art['black-raptor']='ht-car-black-raptor.jpg';
const premium=[{"id": "rr-0", "name": "BMW i7 xDrive60", "year": "2025", "type": "Electric saloon", "daily": 24000, "monthly": 428000, "count": 5, "partner": true}, {"id": "rr-1", "name": "BMW X6 xDrive40i M Sport", "year": "2025", "type": "SUV", "daily": 24000, "monthly": 428000, "count": 4, "partner": true}, {"id": "rr-2", "name": "BMW X6 xDrive40i", "year": "2024", "type": "SUV", "daily": 23000, "monthly": 408000, "count": 5, "partner": true}, {"id": "rr-3", "name": "Mercedes-Benz GLE 53 AMG", "year": "2022", "type": "SUV", "daily": 22000, "monthly": 387000, "count": 5, "partner": true}, {"id": "rr-4", "name": "Porsche 718 Boxster", "year": "2019", "type": "Roadster", "daily": 22000, "monthly": 387000, "count": 6, "partner": true}, {"id": "rr-5", "name": "BMW Z4 sDrive30i", "year": "2025", "type": "Roadster", "daily": 19000, "monthly": 347000, "count": 4, "partner": true}, {"id": "rr-6", "name": "Mercedes-Benz GLC 350e 4MATIC", "year": "2025", "type": "SUV", "daily": 19000, "monthly": 347000, "count": 8, "partner": true}, {"id": "rr-7", "name": "BMW 430i Convertible", "year": "2025", "type": "Convertible", "daily": 19000, "monthly": 347000, "count": 9, "partner": true}, {"id": "rr-8", "name": "BMW X3 xDrive20d", "year": "2026", "type": "SUV", "daily": 18000, "monthly": 326000, "count": 7, "partner": true}, {"id": "rr-9", "name": "BMW 530e", "year": "2024", "type": "Saloon", "daily": 17000, "monthly": 306000, "count": 7, "partner": true}, {"id": "rr-10", "name": "BMW Z4 sDrive30i", "year": "2022", "type": "Roadster", "daily": 15000, "monthly": 265000, "count": 7, "partner": true}, {"id": "rr-11", "name": "MINI Cooper S Convertible", "year": "2025", "type": "Convertible", "daily": 14000, "monthly": 245000, "count": 4, "partner": true}, {"id": "rr-12", "name": "BMW 330e", "year": "2025", "type": "Saloon", "daily": 9000, "monthly": 163000, "count": 4, "partner": true}, {"id": "rr-13", "name": "BMW X1 sDrive20i M Sport", "year": "2023", "type": "SUV", "daily": 9000, "monthly": 163000, "count": 0, "partner": true}, {"id": "rr-14", "name": "Audi A5 40 TFSI", "year": "2023", "type": "Saloon", "daily": 9000, "monthly": 163000, "count": 6, "partner": true}, {"id": "rr-15", "name": "Ford Everest Titanium", "year": "2024", "type": "SUV", "daily": 6000, "monthly": 111000, "count": 4, "partner": true}];
const originalFleet = [
  {id:'mg',name:'Black MG5',type:'Sedan',daily:1200,monthly:20000,image:'mg'},
  {id:'everest',name:'Black Ford Everest',type:'SUV',daily:2200,monthly:50000,image:'everest'},
  {id:'wildtrak',name:'Gold Ford Wildtrak',type:'Pickup',daily:2000,monthly:40000,image:'wildtrak'},
  {id:'diesel',name:'Black Ford Raptor',type:'Diesel pickup',daily:2700,monthly:60000,image:'black-raptor'},
  {id:'petrol',name:'Grey Ford Raptor',type:'Twin-turbo petrol pickup',daily:3300,monthly:70000,image:'grey-raptor'}
];
const fleet=originalFleet.concat(premium);
const bikes=[
 {
  "name": "Honda X-ADV 750",
  "year": "2025",
  "tag": "Automatic",
  "copy": "Beach bag packed? Go from Rawai to Old Town without working a clutch.",
  "prices": [
   3675.0,
   3360.0,
   2835.0,
   3360.0
  ],
  "img": "ht-bike-0.webp"
 },
 {
  "name": "Yamaha MT-07",
  "year": "2026",
  "tag": "Roadster",
  "copy": "Upright, compact and lively. Our pick for a morning along the west coast.",
  "prices": [
   3570.0,
   3255.0,
   2782.5,
   3255.0
  ],
  "img": "ht-bike-1.webp"
 },
 {
  "name": "Triumph Speed 400",
  "year": "2024",
  "tag": "Modern classic",
  "copy": "Classic looks in a smaller package for café stops and short hops.",
  "prices": [
   2310.0,
   2100.0,
   1785.0,
   2100.0
  ],
  "img": "ht-bike-2.webp"
 },
 {
  "name": "BMW F 900 XR",
  "year": "2024",
  "tag": "Sport tourer",
  "copy": "A tall screen and upright stance for a full day exploring beyond the island.",
  "prices": [
   6930.0,
   6300.0,
   5355.0,
   6300.0
  ],
  "img": "ht-bike-3.webp"
 },
 {
  "name": "Honda Rebel 500",
  "year": "2022",
  "tag": "Cruiser",
  "copy": "Low seat, feet forward. Take the scenic way to sunset at Promthep Cape.",
  "prices": [
   2310.0,
   2100.0,
   1785.0,
   2100.0
  ],
  "img": "ht-bike-4.webp"
 },
 {
  "name": "Ducati Scrambler Icon",
  "year": "2023",
  "tag": "Retro",
  "copy": "Wide bars and a stripped-back silhouette for a tour of Old Town.",
  "prices": [
   3675.0,
   3360.0,
   2835.0,
   3360.0
  ],
  "img": "ht-bike-5.webp"
 },
 {
  "name": "Triumph Trident 660",
  "year": "2026",
  "tag": "Triple",
  "copy": "A compact British roadster with a distinctive three-cylinder soundtrack.",
  "prices": [
   3570.0,
   3255.0,
   2782.5,
   3255.0
  ],
  "img": "ht-bike-6.webp"
 },
 {
  "name": "Honda CB650R",
  "year": "2024",
  "tag": "Four-cylinder",
  "copy": "A smooth inline-four in a clean, upright street bike.",
  "prices": [
   3360.0,
   3045.0,
   2572.5,
   3045.0
  ],
  "img": "ht-bike-7.webp"
 },
 {
  "name": "Yamaha YZF-R7",
  "year": "2026",
  "tag": "Sport",
  "copy": "A tucked-in riding position for riders who like a proper sports bike.",
  "prices": [
   3465.0,
   3150.0,
   2677.5,
   3150.0
  ],
  "img": "ht-bike-8.webp"
 },
 {
  "name": "Honda CBR650R E-Clutch",
  "year": "2025",
  "tag": "Sport",
  "copy": "Full fairing with E-Clutch for stop-start stretches through town.",
  "prices": [
   4200.0,
   3832.5,
   3255.0,
   3832.5
  ],
  "img": "ht-bike-9.webp"
 },
 {
  "name": "Yamaha MT-09",
  "year": "2025",
  "tag": "Street",
  "copy": "A punchy triple for experienced riders who prefer wide bars to clip-ons.",
  "prices": [
   4515.0,
   4095.0,
   3465.0,
   4095.0
  ],
  "img": "ht-bike-10.webp"
 },
 {
  "name": "Ducati Monster 937 SP",
  "year": "2025",
  "tag": "Italian sport",
  "copy": "The big Ducati pick. Exposed engine, sharp lines and a sporty stance.",
  "prices": [
   4620.0,
   4200.0,
   3570.0,
   4200.0
  ],
  "img": "ht-bike-11.webp"
 }
];
function season(month){return month===12||month<3?0:month<6?1:month<10?2:3}
return {art,originalFleet,premium,fleet,bikes,season}
})();
