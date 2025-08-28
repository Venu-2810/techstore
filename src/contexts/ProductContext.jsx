import React, { createContext, useState, useEffect } from 'react';


const initialProducts = [
    {
        id:1,
        name:'iphone 14 Pro',
        category:'electronics',
        description:'Latest Apple smartphone with advanced camera and A16 Bionic chip.',
        price: '999.99',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbX86A4N0RLX2jH_RezSGAyULR36mbfFAVQw&s',
    },

    {
        id:2,
        name:'AirPods Pro',
        description:'Wireless earbuds with active noise cancellation and spatial audio.',
        category:'electronics',
        price: '249.99',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRueqCmNIOO_mnkjirr1ty_yeFRVucDzENzRQ&s',
    },

    {
        id:3,
        name:'Samsung Galaxy Watch',
        description:'Sleek smartwatch with fitness tracking and notification features.',
        category:'electronics',
        price: '299.99',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5KZrRuiSzXdr21EFzv15myEJODuMvPjmuSw&s',
    },

    {
        id:4,
        name:'Nike Air Max Shoes',
        category:'footwear',
        description:'Comfortable and stylish shoes for fitness and everyday wear for you.',
        price: '129',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjsCYg01zW_mDW18sstOm8Wp47Ug3-xenXvA&s',
    },

    {
        id:5,
        name:'Dell Inspiron Laptop',
        category:'electronics',
        description:'More Powerful laptop for work, entertainment and etc for you.',
        price: '599',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLfcrVtij2MnVPBzO2K3PsJNc_jBfTr4nu_USkyieGJmAEImi8mQBGRlSYFKDL_Zoaf2o&usqp=CAU',
    },

    {
        id:6,
        name:'Canon EOS Camera',
        description:'High-quality camera for photography.',
        category:'electronics',
        price: '999.99',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2HNzogvlFT9E1102gReA275lApfo7QwgrpA&s',
    },

    {
        id:7,
        name:'Bose Portable Speaker',
        description:'Compact speaker and water resistance.',
        category:'electronics',
        price: '199',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6FwZAQSLB_WQLtxShi7grYCzpHsri8Kj8Q&s',
    },

    {
        id:8,
        name:'Samsung 4K TV',
        description:'Stunning 4K resolution with smart TV features.',
        category:'electronics',
        price: '999',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-OVnLVZxT4fc2_NSBOyA2kM0JfvHqhxE3ng&s',
    },

    {
        id:9,
        name:'Necklace',
        category:'jewelery',
        description:'Elegant accessories to shine bright.',
        price: '2999',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGCtXD5A_8Bodtzgl84YKI2GJ0t-GheiVMgv_OOQnAS4L4RSeZiTsDa8KXaSHd1QCOcC8&usqp=CAU',
    },

    {
        id:10,
        name:'Earings',
        category:'jewelery',
        description:'Timeless pieces to treasure for you.',
        price: '1999',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfjgE69T6llgL_0-uqJ5-eI6hvBFEeHKwF1g&s',
    },

    {
        id:11,
        name:"Shirt",
        category:"men's clothing",
        description:'Dress to impress with our range of menswear.',
        price: '199',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeMC8T1r3WTVeVifokMhrl9ALIY3E2C49vyg&s',
    },

    {
        id:12,
        name:"Frock",
        category:"women's clothing",
        description:'Stay chic and stylish with our latest trends. .',
        price: '299',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8oR2fASypj29_Mmpt5xeP07BAloh-w3q_hg&s',
    },

    ];
 
export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        setProducts(initialProducts);
    }, []);

    const filteredProducts = products.filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory.toLowerCase();

       return matchesSearch && matchesCategory;
    });

    return (
        <ProductContext.Provider
        value={{
            products,
            filteredProducts,
            searchTerm, 
            setSearchTerm,
            selectedCategory, 
            setSelectedCategory,
        }}
        >
            {children}
        </ProductContext.Provider>
    );
};

