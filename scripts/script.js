// ======================
// Utility or pre-check
document.addEventListener('DOMContentLoaded', () => {
    // LOGOUT Handling
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
      logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('token');
        window.location.href = '/htmls/login.html';
      });
    }
  
    // If we are on the job seeker dashboard
    if (window.location.pathname.endsWith('job_seeker_dashboard.html')) {
      loadJobListings();
      loadApplications();
    }
  });
  
  // ======================
  // REGISTER
  document.getElementById('register-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
  
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
  
    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });
      const result = await response.json();
  
      if (!response.ok) throw new Error(result.error || 'Registration failed');
  
      alert('Registration successful!');
      window.location.href = '/htmls/login.html';
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  });
  
  // ======================
  // LOGIN
  document.getElementById('login-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
  
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
  
      if (!response.ok) throw new Error(result.error || 'Login failed');
  
      localStorage.setItem('token', result.token);
      alert('Login successful!');
  
      // Decode role from JWT
      const tokenParts = result.token.split('.');
      const payload = JSON.parse(atob(tokenParts[1]));
      const role = payload.role;
  
      if (role === 'admin') {
        window.location.href = '/htmls/admin_dashboard.html';
      } else if (role === 'employer') {
        window.location.href = '/htmls/employer_dashboard.html';
      } else {
        window.location.href = '/htmls/job_seeker_dashboard.html';
      }
  
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  });
  
  // ======================
  // LOAD JOB LISTINGS (JOB SEEKER)
  async function loadJobListings() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to view job listings!');
      window.location.href = '/htmls/login.html';
      return;
    }
  
    try {
      const response = await fetch('http://localhost:3000/api/listings', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.error || 'Error fetching job listings');
      }
  
      const listingsContainer = document.getElementById('job-listings');
      if (!listingsContainer) return; // if not on the job seeker page
  
      listingsContainer.innerHTML = '';
  
      if (Array.isArray(data) && data.length > 0) {
        // If your backend returns the listings as an array directly
        data.forEach((job) => {
          const jobDiv = document.createElement('div');
          jobDiv.classList.add('job-listing');
          jobDiv.innerHTML = `
            <h3>${job.title}</h3>
            <p>${job.description}</p>
            <button data-id="${job.id}" class="apply-btn">Apply</button>
          `;
          jobDiv.querySelector('.apply-btn').addEventListener('click', applyForJob);
          listingsContainer.appendChild(jobDiv);
        });
      } else if (Array.isArray(data.listings) && data.listings.length > 0) {
        // If your backend returns { listings: [...] }
        data.listings.forEach((job) => {
          const jobDiv = document.createElement('div');
          jobDiv.classList.add('job-listing');
          jobDiv.innerHTML = `
            <h3>${job.title}</h3>
            <p>${job.description}</p>
            <button data-id="${job.id}" class="apply-btn">Apply</button>
          `;
          jobDiv.querySelector('.apply-btn').addEventListener('click', applyForJob);
          listingsContainer.appendChild(jobDiv);
        });
      } else {
        listingsContainer.innerHTML = '<p>No job listings available.</p>';
      }
    } catch (error) {
      console.error('Error fetching job listings:', error);
      alert('An error occurred while fetching job listings.');
    }
  }
  
  // ======================
  // APPLY FOR JOB
  async function applyForJob(e) {
    const jobId = e.target.getAttribute('data-id');
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/htmls/login.html';
      return;
    }
  
    try {
      const response = await fetch('http://localhost:3000/api/applications/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ listingId: jobId }), // note "listingId" if your backend expects that
      });
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.error || 'Error applying for job');
      }
  
      alert('Application submitted successfully!');
      loadApplications(); // Refresh the user’s applications
    } catch (error) {
      console.error('Error applying for job:', error);
      alert('An error occurred while applying for the job.');
    }
  }
  
  // ======================
  // LOAD APPLICATIONS (JOB SEEKER)
  async function loadApplications() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to view your applications!');
      window.location.href = '/htmls/login.html';
      return;
    }
  
    try {
      const response = await fetch('http://localhost:3000/api/applications', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.error || 'Error fetching applications');
      }
  
      const appsContainer = document.getElementById('applications');
      if (!appsContainer) return; // If not on the job seeker page
  
      appsContainer.innerHTML = '';
  
      // If your backend returns an array of applications
      if (Array.isArray(data) && data.length > 0) {
        data.forEach((app) => {
          const appDiv = document.createElement('div');
          appDiv.classList.add('application-card');
          appDiv.innerHTML = `
            <p><strong>Job Title:</strong> ${app.job_title || 'Untitled'}</p>
            <p><strong>Status:</strong> ${app.status}</p>
            <p><strong>Applied At:</strong> ${new Date(app.applied_at).toLocaleString()}</p>
          `;
          appsContainer.appendChild(appDiv);
        });
      } else if (data.applications && data.applications.length > 0) {
        data.applications.forEach((app) => {
          const appDiv = document.createElement('div');
          appDiv.classList.add('application-card');
          appDiv.innerHTML = `
            <p><strong>Job Title:</strong> ${app.job_title || 'Untitled'}</p>
            <p><strong>Status:</strong> ${app.status}</p>
            <p><strong>Applied At:</strong> ${new Date(app.applied_at).toLocaleString()}</p>
          `;
          appsContainer.appendChild(appDiv);
        });
      } else {
        appsContainer.innerHTML = '<p>No applications found.</p>';
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      alert('An error occurred while fetching your applications.');
      console.log("JavaScript is connected!");

    }
  }


  // Logout function
document.getElementById('logout-btn')?.addEventListener('click', () => {
  localStorage.removeItem('token'); // Clear token
  alert('Logged out successfully!');
  window.location.href = '../htmls/login.html'; // Redirect to login page
});

// Check login state
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  const loginBtn = document.getElementById('login-btn');
  const registerBtn = document.getElementById('register-btn');
  const logoutBtn = document.getElementById('logout-btn');

  if (token) {
      loginBtn?.classList.add('hidden');
      registerBtn?.classList.add('hidden');
      logoutBtn?.classList.remove('hidden');
  } else {
      loginBtn?.classList.remove('hidden');
      registerBtn?.classList.remove('hidden');
      logoutBtn?.classList.add('hidden');
  }
});