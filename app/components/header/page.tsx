"use client"
import { Navbar, Offcanvas, Container } from 'react-bootstrap';
import Link from 'next/link';

function Header() {
  return (
    <>
      <style type="text/css">
        {`
          @media (min-width: 992px) {
            .desktop-margin-left {
              margin-left: 250px;
            }
            .desktop-margin-right {
              margin-right: 40px;
            }
          }
        `}
      </style>
      <Navbar expand="lg" variant="dark" className="mb-3 shadow-sm" style={{ backgroundColor: 'transparent', position: 'absolute', width: '100%', zIndex: 10 }}>
        <Container>
          <Navbar.Brand href="#" className="fw-bold">

            {/*brand */}
            <img src="images/brand.png"style={{marginLeft:"60px"}} alt="" /> <span className="fw-light" style={{ fontSize: '0.85rem', opacity: 0.8 }}></span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="offcanvasNavbar" />
          <Navbar.Offcanvas
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            placement="end"
            style={{ backgroundColor: 'darkblue', color: 'white' }}
          >
            <Offcanvas.Header closeButton closeVariant="white">
              <Offcanvas.Title id="offcanvasNavbarLabel"><img src="images/brand.png"style={{width:"140px"}} alt="" /></Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>


              <div className="desktop-margin-left">
                <div>
                  <ul className="navbar-nav justify-content-end">

                    <li className="nav-item">
                      <Link href="#" className="nav-link">Aryan Srivastav</Link>
                    </li>
                    <li className="nav-item">
                      <Link href="#" className="nav-link">B2B</Link>
                    </li>
                    <li className="nav-item">
                      <Link href="#" className="nav-link">Fraud Alert</Link>
                    </li>
                    <li className="nav-item">
                      <Link href="#" className="nav-link">Contact Us</Link>
                    </li>
                  </ul>
                  <hr style={{borderTop:"2px solid white"}}/>
                </div>

                <ul className='navbar-nav d-flex flex-row justify-content-end gap-3 desktop-margin-right'>
                   <li className="nav-item">
                      <Link href="/" className="nav-link">Home</Link>
                    </li>
                  <li className="nav-item"><Link href="/aboutUs" className="nav-link">About Us</Link></li>
                  <li className="nav-item"><Link href="/greenEnergy" className="nav-link">Green Energy</Link></li>
                </ul>
               </div>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
