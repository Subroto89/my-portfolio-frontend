import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/shared/Navbar';

const RootLayout = () => {
    return (
        <>
          <nav>
            <Navbar/>
          </nav>
           
          <main>
            <Outlet>

            </Outlet>
          </main>


          <footer>
            
          </footer>  
        </>
    );
};

export default RootLayout;