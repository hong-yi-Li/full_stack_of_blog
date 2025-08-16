import { Link } from 'react-router-dom';

const ProfileNavi = (props) => {
    return (
        <div className="big div"> 
            <div>
                <nav className="navbar">
                <ul className="navbar-nav">
                    <li className="navlink">
                    <Link to="/main" className="nav-link">
                        Main Page
                    </Link>
                    </li>
                </ul>
                </nav>
            </div>           
        </div>
    );
}


export default ProfileNavi;