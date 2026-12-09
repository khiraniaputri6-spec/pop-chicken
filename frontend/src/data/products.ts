
export interface Product {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    image: string;
}

export const products: Product[] = [
    {
        id: "1",
        slug: "ayam-pop-original",
        name: "Ayam Pop Original",
        description: "Potongan ayam kecil berbalut tepung renyah dengan rasa gurih.",
        price: 15000,
        stock: 30,
        image: "/images/ayam-pop-original.jpg"
    },
    {
        id: "2",
        slug: "ayam-pop-spicy",
        name: "Ayam Pop Spicy",
        description: "Ayam pop tepung renyah dengan sensasi pedas.",
        price: 17000,
        stock: 25,
        image: "/images/ayam-pop-spicy.jpg"
    },
    {
        id: "3",
        slug: "ayam-pop-cheese",
        name: "Ayam Pop Cheese",
        description: "Ayam pop tepung dengan taburan bumbu keju gurih.",
        price: 18000,
        stock: 20,
        image: "/images/ayam-pop-cheese.jpg"
    },
    {
        id: "4",
        slug: "ayam-pop-barbeque",
        name: "Ayam Pop Barbeque",
        description: "Ayam pop renyah dengan bumbu barbeque.",
        price: 18000,
        stock: 20,
        image: "/images/ayam-pop-barbeque.jpg"
    }
];
