let customers = [
    {
        name: "Luke Donnelly",
        email: "luke.donnelly@gmail.com",
        purchases: ["notebook", "pens"]
    },
    {
        name: "Stephanie Solarte",
        email: "solarte810@gmail.com",
        purchases: ["scissors", "mouse", "mousepad"]
    },
    {
        name: "Carissa Tadesco",
        email: "Ctadesco@gmail.com",
        purchases: ["soap", "towels"]
    },
];
console.log(customers);

customers.push(
    { 
        name: "Alyssa GreenBaum",
        email: "AlyssaG@gmail.com",
        purchases: ["carpet", "lamp"]
    },
);
console.log(customers);

customers.shift();

customers[2].email = "AlyGG@gmail.com";
customers[0].purchases.push("desk");

customers.forEach((customers) => {
    console.log(
        `Name: ${customers.name} | Email: ${customers.email} | List of Purchases: ${customers.purchases}`
    )
});