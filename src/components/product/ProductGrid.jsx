import React, {useContext} from 'react';
import { ProductContext } from "../../contexts/ProductContext";
import SearchBar from './SearchBar';
import ProductCard from './ProductCard';
 

const ProductGrid = () => {
    
    const { filteredProducts, searchTerm, setSearchTerm, selectedCategory, setSelectedCategory } = useContext(ProductContext);

    if(!filteredProducts || filteredProducts.length === 0){
        return <div>No products to display.</div>;
    }

    return (
        <div>
            <SearchBar searchTerm={searchTerm}
                       onSearchChange={setSearchTerm}
                       
                       selectedCategory={selectedCategory} 
                       
                       onCategoryChange={setSelectedCategory} /> 

        <div style={{ display:'flex', flexWrap:'wrap', gap:'90px'}}>

            {filteredProducts.map((product) => (
                <ProductCard key={product.id}
                product={product} />
                ))}
               
                   
        </div>
                     
          
        </div>
        
    );
};

export default ProductGrid;