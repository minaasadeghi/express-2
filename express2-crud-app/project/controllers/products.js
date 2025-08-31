let products = [
  { id: 1, name: "iPhone 12 Pro", price: 1099.99 },
  { id: 2, name: "Samsung Galaxy S21", price: 999.99 },
  { id: 3, name: "Sony PlayStation 5", price: 499.99 },
  { id: 4, name: "MacBook Pro 16", price: 2399.99 },
  { id: 5, name: "DJI Mavic Air 2", price: 799.99 },
];

const getAllProducts = (request,response)=>{
    response.status(200).json(products)
}

const getProductById = (request,response)=>{
    const id = request.params.id;

    const product = products.find((product)=>product.id === Number(id));
    if (product){
        response.status(200).json(product)
    }else{
        response.status(404).json({ message: "product not found" });
    }
}

const postProduct = (request,response)=>{
    const product = request.body;
    const newProduct = {
        id: products.length+1,
        ...product,
    }
    products.push(newProduct);
    response.status(201).json(newProduct)
}

const updateProduct = (request, response) => {
    const id = Number(request.params.id);
    const updatedData = request.body;

    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
        return response.status(404).json({ message: "Product not found" });
    }

    products[productIndex] = {
        ...products[productIndex],
        ...updatedData,
    };

    response.status(200).json(products[productIndex]);
};


const deleteProduct = (request, response) => {
    const id = Number(request.params.id);

    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
        return response.status(404).json({ message: "Product not found" });
    }

    const deletedProduct = products.splice(productIndex, 1);

    response.status(200).json({ message: "Product deleted", product: deletedProduct[0] });
};


module.exports = {
    getAllProducts,
    getProductById,
    postProduct,
    updateProduct,
    deleteProduct,
}