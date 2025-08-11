import React from 'react';
import { Outlet } from 'react-router';

const RootLayout = () => {
    return (
        <>
          <nav>
            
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