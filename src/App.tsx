import { useState } from "react";
import "./App.css";
import { AlertBox } from "./components/AlertBox/AlertBox";
import UserProfileCard from "./components/UserProfileCard/UserProfileCard";
import {ProductDisplay} from './components/ProductDisplay/ProductDisplay';

const App = () => {
  const [showAlert, setShowAlert] = useState(true);
  const [cartItems, setCartItems] = useState<string[]>([]);

  const handleAddToCart = (productId: string) => {
    setCartItems([...cartItems, productId]);
    setShowAlert(true);
  };
  const user = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Software Engineer",
    avatarUrl: "https://placehold.co/150",
  };
  const user2 = {
    id: "2",
    name: "Bob Bobberton",
    email: "bob.b@example.com",
    role: "Game Developer",
    avatarUrl: "https://placehold.co/150",
  };
const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://images.pexels.com/photos/28920288/pexels-photo-28920288/free-photo-of-modern-white-wireless-headphones-on-gray-surface.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  inStock: true
};
  return (
    <div className="p-4">
      {showAlert && (
        <AlertBox
          type="success"
          message="Your profile has been updated successfully! Your can now continue using the application."
          onClose={() => setShowAlert(false)}
        />
      )}

      <UserProfileCard
        user={user}
        showEmail={false}
        showRole={true}
        onEdit={(e)=> {console.log(e)}}
      ></UserProfileCard>
      <UserProfileCard
        user={user2}
        showEmail={false}
        showRole={true}
        onEdit={(e)=> {console.log(e)}}
      ></UserProfileCard>

      <ProductDisplay
        product={product}
        showDescription={true}
        showStockStatus={true}
        onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}>
      </ProductDisplay>

      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <UserProfileCard
          user={user}
          showEmail={true}
          showRole={true}
        />
 
        <ProductDisplay
          product={product}
          showDescription={true}
          showStockStatus={true}
          onAddToCart={handleAddToCart}
        />
      </div>*/}
    </div>
  );
};

export default App;
