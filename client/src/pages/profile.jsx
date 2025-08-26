import React, { useState, useEffect, useContext, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { FaUser } from 'react-icons/fa';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Profile = () => {
  const { user: localUser, token, updateUser } = useContext(AuthContext);
  const [user, setLocalUser] = useState(localUser || {});
  const [previewPic, setPreviewPic] = useState(user.profilePic || '');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLocalUser(res.data);
        setPreviewPic(res.data.profilePic || '');
        updateUser(res.data);
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    };

    if (!user || !user.fullName) fetchProfile();
  }, [token, user, updateUser]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChange = e => setLocalUser(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePictureChange = e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreviewPic(reader.result);
      reader.readAsDataURL(file);
      setLocalUser(prev => ({ ...prev, profilePicFile: file }));
    }
  };

  const handleRemovePicture = async () => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/profile`,
        { profilePic: '' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPreviewPic('');
      const updatedUser = { ...user, profilePic: '', profilePicFile: null };
      setLocalUser(updatedUser);
      updateUser(updatedUser);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const formData = new FormData();
      formData.append('fullName', user.fullName || '');
      formData.append('email', user.email || '');
      formData.append('phone', user.phone || '');
      formData.append('dob', user.dob || '');
      if (user.profilePicFile) formData.append('profilePic', user.profilePicFile);

      const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/profile`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });

      setLocalUser(res.data);
      setPreviewPic(res.data.profilePic || '');
      updateUser(res.data);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert("Failed to update profile.");
    }
  };

  const handleUpdatePassword = async () => {
    if (!currentPassword) return;
    if (password !== confirmPassword) return;

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/profile/password`,
        { oldPassword: currentPassword, newPassword: password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCurrentPassword('');
      setPassword('');
      setConfirmPassword('');
      // no alert popup
    } catch (err) {
      console.error('Failed to update password:', err);
      // optional: handle error silently or inline
    }
  };

  const containerStyle = {
    marginLeft: windowWidth >= 768 ? '250px' : '0',
    width: windowWidth >= 768 ? 'calc(100vw - 265px)' : '100%',
    padding: '20px',
    transition: 'margin-left 0.3s, width 0.3s'
  };

  const cardMarginClass = windowWidth < 768 ? 'mb-3' : '';

  return (
    <>
      <Sidebar />
      <Container fluid style={containerStyle}>
        <h2 className="fw-bold mb-0 mt-0">Profile</h2>
        <small className="mb-3 d-block">Manage your account settings and preferences</small>

        <Row className="gy-4">
          <Col xs={12} md={4} className={cardMarginClass}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title className="fw-bold fs-4">Profile Picture</Card.Title>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    width: '120px',
                    height: '120px',
                    margin: '10px auto',
                    backgroundColor: '#f0f0f0',
                    overflow: 'hidden'
                  }}
                >
                  {previewPic ? (
                    <img
                      src={previewPic}
                      alt="Profile"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <FaUser size={60} />
                  )}
                </div>
                <Form.Control
                  type="file"
                  accept="image/*"
                  onChange={handlePictureChange}
                  className="mt-2"
                  ref={fileInputRef}
                />
                {previewPic && (
                  <Button variant="danger" size="sm" className="mt-2" onClick={handleRemovePicture}>
                    Remove
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={8}>
            <Card className={cardMarginClass}>
              <Card.Body>
                <Card.Title className="fw-bold fs-4">Personal Information</Card.Title>
                <Form>
                  <Row className="gy-2">
                    <Col xs={12} md={6}>
                      <Form.Group className="mb-2">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="fullName"
                          value={user.fullName || ''}
                          onChange={handleChange}
                        />
                      </Form.Group>
                      <Form.Group className="mb-2">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={user.phone || ''}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12} md={6}>
                      <Form.Group className="mb-2">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={user.email || ''}
                          onChange={handleChange}
                        />
                      </Form.Group>
                      <Form.Group className="mb-2">
                        <Form.Label>Date of Birth</Form.Label>
                        <Form.Control
                          type="date"
                          name="dob"
                          value={user.dob || ''}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Button className="bg-success mt-3" onClick={handleSaveProfile}>
                    Save Changes
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            <Card className={`mt-4 ${cardMarginClass}`}>
              <Card.Body>
                <Card.Title className="fw-bold fs-4">Security Settings</Card.Title>
                <small className="mb-2 d-block">Manage your password and security preferences</small>
                <Form>
                  <Form.Group className="mb-2">
                    <Form.Label>Current Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={currentPassword}
                      onChange={e => setCurrentPassword(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-2">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-2">
                    <Form.Label>Confirm New Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                    />
                  </Form.Group>
                  <Button className="bg-success mt-2" onClick={handleUpdatePassword}>
                    Update Password
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Profile;
