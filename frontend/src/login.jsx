
import { useState } from 'react';

function Login({ onRegister, onSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Login failed');
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            onSuccess(data.user);

        } catch (error) {
            setMessage('Unable to connect to server');
        }
    };

    return (
        <div className="auth-card">

            <div className="auth-heading">
                <h1>Welcome Back!</h1>
                <p>Login to your college account</p>
            </div>

            <form onSubmit={handleLogin}>

                <div className="input-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="auth-button">
                    Login
                </button>

            </form>

            {message && (
                <p className="auth-message">{message}</p>
            )}

            <div className="auth-switch">
                <span>Don't have an account?</span>

                <button
                    type="button"
                    className="switch-button"
                    onClick={onRegister}
                >
                    Register
                </button>
            </div>

        </div>
    );
}

export default Login;
