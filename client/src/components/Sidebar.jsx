import React, { useState } from 'react';
import { Nav, Button, Offcanvas } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { MdPerson, MdSwapHoriz } from 'react-icons/md';
import { FaHouseUser, FaBullseye, FaChartLine, FaCog, FaDollarSign } from 'react-icons/fa';

const Sidebar = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const links = [
    { to: '/dashboard', icon: <FaHouseUser />, label: 'Dashboard' },
    { to: '/transaction', icon: <MdSwapHoriz />, label: 'Transaction' },
    { to: '/budget', icon: <FaDollarSign />, label: 'Budget' },
    { to: '/goal', icon: <FaBullseye />, label: 'Goal' },
    { to: '/report', icon: <FaChartLine />, label: 'Report' },
    { to: '/profile', icon: <MdPerson />, label: 'Profile' },
    { to: '/setting', icon: <FaCog />, label: 'Setting' },
  ];

  return (
    <>
      {/* Mobile toggle */}
      <Button
  variant="dark"
  className="d-md-none m-2 ms-auto float-end"
  onClick={handleShow}
>
  ☰
</Button>


      {/* Offcanvas for mobile */}
      <Offcanvas show={show} onHide={handleClose} className="bg-dark text-white">
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Money Flow</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            {links.map(({ to, icon, label }) => (
              <Nav.Link
                as={Link}
                to={to}
                key={to}
                className="text-white mb-2"
                onClick={handleClose}
              >
                {React.cloneElement(icon, { style: { marginRight: '8px' } })}
                {label}
              </Nav.Link>
            ))}
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Desktop sidebar */}
      <div className="d-none d-md-flex flex-column vh-100 position-fixed" style={{ width: '250px', backgroundColor: '#081c25' }}>
        <p className="text-center mt-4 text-white fw-bold fs-4">Money Flow</p>
        <Nav className="flex-column px-4">
          {links.map(({ to, icon, label }) => (
            <Nav.Link as={Link} to={to} key={to} className="text-white mb-2">
              {React.cloneElement(icon, { style: { marginRight: '8px' } })}
              {label}
            </Nav.Link>
          ))}
        </Nav>
      </div>
    </>
  );
};

export default Sidebar;
