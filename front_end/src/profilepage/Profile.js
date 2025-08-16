import { connect } from 'react-redux';
import { useState } from 'react';
import { setMeta } from '../redux/actions';

import ProfileNavi from './ProfileNavi';
import ProfilePic from './ProfilePic';

import './profile.css'

const Profile = ({ metaData, setMeta }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [validationMessage, setValidationMessage] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');


  const handleUpdate = () => {
    let alertMsg = '';

    if (email && !email.includes('@')) {
      alertMsg += "email not valid; should contain '@' character.\n";
    }

    if (phone && !phone.match(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/)) {
      alertMsg += "phone number not valid; should of format XXX-XXX-XXXX.\n";
    }

    if (zipcode && !zipcode.match(/^[0-9]{5}$/)) {
      alertMsg += " zipcode not valid; should contain 5 digits.\n";
    }

    if ((password || passwordConfirm) && password !== passwordConfirm) {
      alertMsg += "Password not match.\n";
    }

    if (alertMsg) {
      setValidationMessage(alertMsg);
      setUpdateMessage('');
      return;
    }


    let updateResult = '';

    if (email) {
      updateResult += `Email change succeed change to ${email}.\n`;
      setMeta({ email: email });
      handleUpdateDatabase('email', email);
      setEmail('');
    }

    if (phone) {
      updateResult += `Phone change succeed, change to ${phone}.\n`;
      setMeta({ phone: phone });
      handleUpdateDatabase('phone', phone);
      setPhone('');
    }

    if (zipcode) {
      updateResult += `Zip code change succeed, change to ${zipcode}.\n`;
      setMeta({ zipcode: zipcode });
      handleUpdateDatabase('zipcode', zipcode);
      setZipcode('');
    }

    if (password) {
      updateResult += `Password change succeed.\n`;
      setMeta({ password: password });
      handleUpdateDatabase('password', password);
      setPassword('');
      setPasswordConfirm('');
    }

    setUpdateMessage(updateResult);
    setValidationMessage('');
  };

  async function handleUpdateDatabase(updateItem, updateValue) {
    try {
       await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/${updateItem}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          [updateItem]: updateValue,
        }),
      })
    } catch (err) {
    }
  }


  return (
    <div className="big div">
      <header>
        <ProfileNavi></ProfileNavi>
      </header>
      <ProfilePic></ProfilePic>
      <div>
        <h2>Profile Page</h2>
        <div>
          <p>User Name: {metaData.displayName}</p>
          <p>Email Address: {metaData.email}</p>
          <p>Phone Number: {metaData.phone}</p>
          <p>Zip Code: {metaData.zipcode}</p>
          <p>Password: {metaData.password ? '*'.repeat(metaData.password.length) : ''}</p>
        </div>

        <div>
          <label htmlFor="email" className="form-label">Email Address:</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div>
          <label htmlFor="phone" className="form-label">Phone Number:</label>
          <input
            type="text"
            className="form-control"
            id="phone" value={phone}
            onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div>
          <label htmlFor="zipcode" className="form-label">Zip Code:</label>
          <input
            type="text"
            className="form-control"
            id="zipcode" value={zipcode}
            onChange={(e) => setZipcode(e.target.value)} />
        </div>

        <div>
          <label htmlFor="password" className="form-label">Password:</label>
          <input
            type="password"
            className="form-control"
            id="password" value={password}
            onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div>
          <label htmlFor="passwordConfirm" className="form-label">Password Confirmation:</label>
          <input
            type="password"
            className="form-control"
            id="passwordConfirm"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)} />
        </div>

        <button className="btn1" onClick={handleUpdate}>Update</button>
        <div className="alert alert-success mt-3" style={{ whiteSpace: 'pre-line', visibility: updateMessage ? 'visible' : 'hidden' }}>{updateMessage}</div>
        <div className="alert alert-danger mt-3" style={{ whiteSpace: 'pre-line', visibility: validationMessage ? 'visible' : 'hidden' }}>{validationMessage}</div>
      </div>
    </div>

  );
}
const mapStateToProps = (state) => ({
  metaData: state.all.metaData,
})

export default connect(mapStateToProps, { setMeta })(Profile);