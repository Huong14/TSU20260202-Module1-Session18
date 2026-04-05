//bai1

let products = [
    { id: 1, name: 'Milk', count: 100 },
    { id: 2, name: 'Organge', count: 100 },
    { id: 3, name: 'Butter', count: 100 },
];

products.push({ id: 4, name: 'Banana', count: 100});
products.splice(1,1);

console.log(products[1]);

products[0].count = 0;
products[1].count = 0;
products[2].count = 0;

console.log(products);

