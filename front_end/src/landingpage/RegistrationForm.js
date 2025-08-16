import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { connect } from 'react-redux';
import { setMeta} from '../redux/actions';

const RegistrationForm = ({setMeta}) => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const his = useHistory(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!displayName.match(/^[a-zA-Z][a-zA-Z0-9]*$/)) {
      alert("Invalid user name. It should start with a letter, contain letters and numbers");
      return;
    }

    // let existingNames = []
    // for (let i = 1; i <= 10; i++) {
    //   existingNames.push(jsonusers[i - 1].username)
    // }

    // if (existingNames.includes(displayName)) {
    //   alert("User name already exists, please change another name.");
    //   return;
    // }

    if (! phone.match(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/)) {
      alert("Invalid phone number. It should be of format XXX-XXX-XXXX.");
      return;
    }

    if (password !== passwordConfirmation) {
      alert("Password not match.");
      return;
    }

    const curDate = new Date();
    const birthday = new Date(dob);
    const age = curDate.getFullYear() - birthday.getFullYear() - (curDate.getMonth() < birthday.getMonth() ||
      (curDate.getMonth() === birthday.getMonth() && curDate.getDate() <= birthday.getDate()) ? 1 : 0);

    if (age < 18) {
      alert("Need to be 18 years or older.");
      return;
    }


    setMeta({
      curUser: 100,
      accountName: "",
      displayName:displayName, 
      email: email, 
      phone: phone, 
      dob: dob, 
      zipcode: zipcode, 
      password:password,
      img: "sampleImage.png"
    });
    try{
      const response = fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accountname: '',
          username: displayName,
          email: email,
          phone: phone,
          dob: dob,
          zipcode: zipcode,
          password: password,
        }),
        credentials: 'include',
      }).then(() => {
        try{
          const response = fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: displayName,
              password: password,
            }),
            credentials: 'include',
          }).then(() => {
            his.push('/main');
          });
        } catch (error) {
          alert("Error: " + error);
          return;
        }
      });
    } catch (error) {
      alert("Error: " + error);
      return;
    }
  };

  return (
  <div className="big div">
    <h3>Registration Form</h3>
    <form onSubmit={handleSubmit}>

      <div>
        <label htmlFor="displayName">User Name:</label>
        <input
          type="text"
          className="form-control"
          id="displayName"
          name="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="phone">Phone Number:</label>
        <input
          type="tel"
          className="form-control"
          id="phone"
          name="phone"
          placeholder="Format: 123-123-1234"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      <div >
        <label htmlFor="dob">Date of Birth:</label>
        <input
          type="date"
          className="form-control"
          id="dob"
          name="dob"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="zipcode">Zip Code:</label>
        <input
          type="text"
          className="form-control"
          id="zipcode"
          name="zipcode"
          pattern="[0-9]{5}"
          value={zipcode}
          onChange={(e) => setZipcode(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          className="form-control"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div >
        <label htmlFor="passwordConfirmation">Password Confirmation:</label>
        <input
          type="password"
          className="form-control"
          id="passwordConfirmation"
          name="passwordConfirmation"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn1">
        Register
      </button>
    </form>
  </div>

  );
};

const mapStateToProps = (state) => ({
  jsonusers: state.all.users,
});

export default connect(mapStateToProps, {setMeta })(RegistrationForm);