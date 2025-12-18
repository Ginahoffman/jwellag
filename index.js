// Mobile Menu Toggle
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('nav').classList.remove('active');
    });
});

// Product data - Expanded with more items
const products = [
    {
        id: 1,
        name: "Eternal Diamond Ring",
        category: "rings",
        price: "$3,850",
        description: "Classic 1.5 carat brilliant diamond in a platinum setting.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Sapphire Cascade Necklace",
        category: "necklaces",
        price: "$4,950",
        description: "Blue sapphires surrounded by brilliant diamonds in a waterfall design.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "New"
    },
    {
        id: 3,
        name: "Pearl Drop Earrings",
        category: "earrings",
        price: "$1,950",
        description: "South Sea pearls with diamond accents in 18k white gold.",
        image: "https://images.unsplash.com/photo-1589674781759-8c7ffb6d6c9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        id: 4,
        name: "Emerald Cut Diamond Ring",
        category: "rings",
        price: "$6,200",
        description: "2.2 carat emerald cut diamond with baguette side stones.",
        image: "https://images.unsplash.com/photo-1603561596112-0d45b7c4b65e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "Luxury"
    },
    {
        id: 5,
        name: "Infinity Diamond Bracelet",
        category: "bracelets",
        price: "$4,250",
        description: "Continuous line of brilliant diamonds in a flexible platinum setting.",
        image: "https://images.unsplash.com/photo-162179148c5-7c428b6b7e2f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        id: 6,
        name: "Ruby Halo Ring",
        category: "rings",
        price: "$3,200",
        description: "Burmese ruby surrounded by a halo of brilliant diamonds.",
        image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        id: 7,
        name: "Gold Hoop Earrings",
        category: "earrings",
        price: "$1,250",
        description: "18k gold hoops with diamond pavé detailing.",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "Popular"
    },
    {
        id: 8,
        name: "Diamond Solitaire Pendant",
        category: "necklaces",
        price: "$2,400",
        description: "Solitaire diamond pendant on a delicate platinum chain.",
        image: "https://images.unsplash.com/photo-1594576722517-5d3d1307b59b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        id: 9,
        name: "Rose Gold Love Bracelet",
        category: "bracelets",
        price: "$2,800",
        description: "18k rose gold bracelet with diamond accents.",
        image: "https://images.unsplash.com/photo-1551650976-6de8f6e4d6c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "New"
    },
    {
        id: 10,
        name: "Vintage Inspired Ring",
        category: "rings",
        price: "$3,500",
        description: "Art deco inspired ring with sapphire and diamond cluster.",
        image: "https://images.unsplash.com/photo-1605100940453-6032153a9c5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        id: 11,
        name: "Diamond Stud Earrings",
        category: "earrings",
        price: "$2,950",
        description: "1 carat total weight diamond studs in platinum settings.",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
        badge: "Classic"
    },
    {
        id: 12,
        name: "Pearl & Diamond Necklace",
        category: "necklaces",
        price: "$5,500",
        description: "Cultured pearls interspersed with diamond stations.",
        image: "https://images.unsplash.com/photo-1588449668365-d15e397f6787?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    }
];

// New arrivals data
const newArrivals = products.slice(-5);