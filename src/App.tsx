import { useState } from "react";
import PhoneMock from './components/PhoneMock';
import Login from './screens/Login';
import HomePage from './screens/HomePage';
import Search from './screens/Search';
import ProductDetails from './screens/ProductDetails';
import Checkout from './screens/Checkout';
import Profile from './screens/Profile';

export default function App() {
  const [screen, setScreen] = useState<string>('Login');

  const navigate = (to: string) => setScreen(to);

  const renderScreen = () => {
    switch (screen) {
      case 'Login':
        return <Login navigate={navigate} />;
      case 'Home':
        return <HomePage navigate={navigate} />;
      case 'Search':
        return <Search navigate={navigate} />;
      case 'ProductDetails':
        return <ProductDetails navigate={navigate} />;
      case 'Checkout':
        return <Checkout navigate={navigate} />;
      case 'Profile':
        return <Profile navigate={navigate} />;
      default:
        return <Login navigate={navigate} />;
    }
  };

  return (
    <div className='flex min-h-screen w-full items-center justify-center bg-primary'>
      <PhoneMock>
        <div className='h-full w-full'>
          {renderScreen()}
        </div>
      </PhoneMock>
    </div>
  );
}
