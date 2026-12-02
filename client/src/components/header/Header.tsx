import { useNavigate } from 'react-router-dom';
import './index.css';
function Header() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    }

    return(
        <header className="header">
            <div className="header-wrapper">
                <img className="logo" src="/logo/dev-tracker-logo.svg" alt="DevTracker Logo" />
                {localStorage.getItem('token') 
                ? (<button onClick={handleLogout} className='secondary-btn'>Log out</button>)
                : (
                    <div className="login-btn-wrapper">
                        <button onClick={() => navigate('/login')} className='secondary-btn'>Sign in</button>
                        <button onClick={() => navigate('/register')} className='secondary-btn'>Sign up</button>
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header