import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { setMeta } from '../redux/actions';
import { useHistory } from 'react-router-dom';
import RegistrationForm from './RegistrationForm';

const Landing = ({ setMeta }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const his = useHistory();

  const userLogin =  async() => {
    try{
      const response = await fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
        credentials: 'include',
      });
      if (!response.ok) {
        setError('failed');
      } else {
        const profileResponse = await fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/profile/' + username, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        });
        if (!profileResponse.ok) {
          setError('Authentication failed. Please check your username and password.');
          return;
        } else { 
          const metaData = await profileResponse.json();
          const formatData = {
            curUser: metaData.userid,
            accountName: metaData.accountname,
            displayName: metaData.username,
            email: metaData.email,
            phone: metaData.phone,
            dob: metaData.dob,
            zipcode: metaData.zipcode,
            password: metaData.password,
            image: metaData.image,
          }
          setMeta(formatData);
          his.push('/main');
        }
      }
    } catch (err) {
    }
  };

  const thirdPartyLogin = async () => {
    window.location.href = 'https://comp431hl93server-dcac52a5a693.herokuapp.com/auth/google';
    const meta = {};
    setMeta(meta);
  };



  return (
    <div className="big-div">
      <div className="row">
        <div >
          <RegistrationForm />
        </div>

        <div>
          <h2>Login</h2>
          <form>
            <div>
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="button" className="btn1" onClick={userLogin}>
              Login
            </button>
            <button type="button" className="btn1" onClick={thirdPartyLogin}>
              Google Login
            </button>

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
const mapStateToProps = (state) => ({
  users: state.all.users,
});

export default connect(mapStateToProps, { setMeta })(Landing);