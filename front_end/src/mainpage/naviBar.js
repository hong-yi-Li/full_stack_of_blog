import { Link } from 'react-router-dom';
import '../App.css'
import { connect } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { logout } from '../redux/actions';

const NaviBar = ( props ) => {
    const his = useHistory();
    const handleLogoutClick = () => {
        his.push('/');
        props.logout();
    }
    return (
        <div className="big div"> 
            <div>
                <nav className="navbar">
                <ul className="navbar-nav">
                    <button className="btn1" onClick={handleLogoutClick}>Log Out</button>
                    <li className="navlink">
                    <Link to="/profile" className="nav-link">
                        Profile Page
                    </Link>
                    </li>
                </ul>
                </nav>
            </div>           
        </div>

    );
}

const mapDispatchToProps = {
    logout
  };

export default connect(null, mapDispatchToProps)(NaviBar);