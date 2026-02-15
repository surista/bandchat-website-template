import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import TriviaPopup from '../trivia/TriviaPopup';

export default function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <TriviaPopup />
    </>
  );
}
