 export let  orders = [
    {
        id: 101,
        customer: {
            name: "Ankush"
        },
        items: [
            { name: "Laptop", price: 50000, quantity: 1 },
            { name: "Mouse", price: 1000, quantity: 2 }
        ],
        status: "delivered"
    },

    {
        id: 102,
        customer: {
            name: "Rahul"
        },
        items: [
            { name: "Keyboard", price: 2000, quantity: 1 },
            { name: "Monitor", price: 15000, quantity: 1 }
        ],
        status: "delivered"
    },

    {
        id: 103,
        customer: {
            name: "Priya"
        },
        items: [
            { name: "Headphones", price: 3000, quantity: 2 },
            { name: "Webcam", price: 4000, quantity: 1 }
        ],
        status: "pending"
    },

    {
        id: 104,
        customer: {
            name: "Aman"
        },
        items: [
            { name: "Laptop", price: 60000, quantity: 1 },
            { name: "Keyboard", price: 2500, quantity: 1 },
            { name: "Mouse", price: 800, quantity: 1 }
        ],
        status: "cancelled"
    },

    {
        id: 105,
        customer: {
            name: "Neha"
        },
        items: [
            { name: "Monitor", price: 12000, quantity: 2 },
            { name: "Headphones", price: 2500, quantity: 1 }
        ],
        status: "delivered"
    }
];