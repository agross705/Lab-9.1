// const product = {
//   id: '1',
//   name: 'Wireless Headphones',
//   price: 199.99,
//   description: 'High-quality wireless headphones with noise cancellation.',
//   imageUrl: 'https://example.com/headphones.jpg',
//   inStock: true
// };
 
// <ProductDisplay
//   product={product}
//   showDescription={true}
//   showStockStatus={true}
//   onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
// >
//   <div className="text-sm text-gray-500">
//     Free shipping available
//   </div>
// </ProductDisplay>

export function ProductDisplay(props) {
    console.dir(props)
    
    function handleClick(e){
    props.onAddToCart(props.product.id)
  }
    return (
        <div>
            <img src={props.product.imageUrl} />
            <h1>{props.product.name}</h1>
            <h3>${props.product.price}</h3>
            {props.showDescription && <p>{props.product.description}</p>}
            {props.showStockStatus && <p>{props.product.inStock?"In Stock":"Out of Stock"}</p>}
            <button onClick={handleClick}>Add to Cart</button>
        </div>
    )
}
