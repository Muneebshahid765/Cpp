export const googleAuth = async (code) => {
    try {
        const response = await fetch(`http://localhost:5000/auth/google?code=${code}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            
        });
        //  localStorage.setItem('token', response.token);
        return await response.json();
    } catch (error) {
        console.error('Google auth API error:', error);
        throw error;
    }
};