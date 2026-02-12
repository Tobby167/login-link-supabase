// Main authentication and data handling logic for Student Portal
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    const supabase = window.supabaseClient;

    // Helper to handle loading states
    const toggleFormState = (form, loading, buttonText) => {
        const button = form.querySelector('button');
        const inputs = form.querySelectorAll('input, select');

        button.disabled = loading;
        button.textContent = buttonText;
        button.style.opacity = loading ? '0.7' : '1';

        inputs.forEach(input => {
            input.disabled = loading;
        });
    };

    // Sign Up Logic
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const originalText = 'Create Account';

            const email = `${document.getElementById('matric').value.replace(/\//g, '_')}@student.com`;
            const password = document.getElementById('password').value;
            const fullName = document.getElementById('name').value;
            const matric = document.getElementById('matric').value;
            const course = document.getElementById('course').value;
            const dept = document.getElementById('department').value;

            toggleFormState(signupForm, true, 'Creating Account...');

            try {
                // 1. Sign up user with Supabase Auth
                const { data: authData, error: authError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { full_name: fullName }
                    }
                });

                if (authError) throw authError;

                // 2. Save detailed profile to 'students' table
                const { error: dbError } = await supabase
                    .from('students')
                    .insert([
                        {
                            id: authData.user.id,
                            full_name: fullName,
                            matric_number: matric,
                            course,
                            department: dept
                        }
                    ]);

                if (dbError) throw dbError;

                alert('Registration successful! Redirecting to login...');
                window.location.href = 'login.html';

            } catch (error) {
                alert('Registration Error: ' + error.message);
                toggleFormState(signupForm, false, originalText);
            }
        });
    }

    // Login Logic
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const originalText = 'Sign In';

            const matric = document.getElementById('matric').value;
            const password = document.getElementById('password').value;
            const email = `${matric.replace(/\//g, '_')}@student.com`;

            toggleFormState(loginForm, true, 'Verifying...');

            try {
                // 1. Sign in with Supabase Auth
                const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });

                if (authError) throw authError;

                // 2. Fetch profile data from 'students' table
                const { data: profileData, error: profileError } = await supabase
                    .from('students')
                    .select('*')
                    .eq('id', authData.user.id)
                    .single();

                if (profileError) throw profileError;

                // Save to local storage for quick access in dashboard
                localStorage.setItem('studentProfile', JSON.stringify(profileData));

                alert('Login successful! Redirecting...');
                window.location.href = 'profile.html';

            } catch (error) {
                alert('Login Error: ' + error.message);
                toggleFormState(loginForm, false, originalText);
            }
        });
    }
});
