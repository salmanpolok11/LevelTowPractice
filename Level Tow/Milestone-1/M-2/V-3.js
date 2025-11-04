const products = [
  { id: 1, name: "Laptop", price: 85000, rating: 4.7 },
  { id: 2, name: "Smartphone", price: 35000, rating: 4.5 },
  { id: 3, name: "Headphones", price: 2500, rating: 4.2 },
  { id: 4, name: "Keyboard", price: 1800, rating: 4.0 },
  { id: 5, name: "Mouse", price: 1200, rating: 3.9 },
  { id: 6, name: "Laptop", price: 6000, rating: 4.4 },
  { id: 7, name: "Monitor", price: 15000, rating: 4.3 },
  { id: 8, name: "Laptop", price: 2200, rating: 4.1 },
  { id: 9, name: "Bluetooth Speaker", price: 3000, rating: 4.6 },
  { id: 10, name: "Laptop", price: 55000, rating: 4.8 }
];

const productsItems = products.filter( (item) => item.name ==="Laptop" )
.sort((a , b)=>b.rating - a.rating )
.slice(0,3)
.map((item) =>{
 return { name: item.name}
})

console.log(productsItems);


