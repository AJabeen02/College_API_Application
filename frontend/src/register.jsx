
import { useState } from 'react';

function Register({ onLogin }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState('');
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setMessage('Only JPG, PNG and WEBP images are allowed');
            e.target.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setMessage('Photo size must be less than 2 MB');
            e.target.value = '';
            return;
        }

        setProfilePhoto(file);
        setPhotoPreview(URL.createObjectURL(file));
        setMessage('');
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage('');

        if (form.password !== form.confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }

        if (form.password.length < 8) {
            setMessage('Password must have at least 8 characters');
            return;
        }

        if (!profilePhoto) {
            setMessage('Please upload a profile photo');
            return;
        }

        try {
            const formData = new FormData();

            formData.append('name', form.name);
            formData.append('email', form.email);
            formData.append('password', form.password);
            formData.append('profilePhoto', profilePhoto);

            const response = await fetch(
                'http://localhost:5000/api/auth/register',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Registration failed');
                return;
            }

            alert('Registration successful! Please login.');

            setForm({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''
            });

            setProfilePhoto(null);
            setPhotoPreview('');

            onLogin();

        } catch (error) {
            setMessage('Unable to connect to server');
        }
    };

    return (
        <div className="auth-card">

            <div className="auth-heading">
                <h1>Create Account</h1>
                <p>Register for College Management System</p>
            </div>

            <form onSubmit={handleRegister}>

                <div className="input-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="photo-upload">

                    <div className="photo-preview">
                        {photoPreview ? (
                            <img
                                src={photoPreview}
                                alt="Profile Preview"
                            />
                        ) : (
                            <span>Upload Photo</span>
                        )}
                    </div>

                    <label htmlFor="profilePhoto">
                        Choose Profile Photo
                    </label>

                    <input
                        type="file"
                        id="profilePhoto"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                    />

                </div>

                <div className="input-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={form.password}
                        onChange={handleChange}
                        minLength="8"
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="auth-button">
                    Register
                </button>

            </form>

            {message && (
                <p className="auth-message">{message}</p>
            )}

           <div className="auth-switch">
    <span>Already have an account?</span>

    <button
        type="button"
        className="switch-button"
        onClick={onLogin}
    >
        Login
    </button>
</div>
            </div>

        
    );
}

export default Register;
