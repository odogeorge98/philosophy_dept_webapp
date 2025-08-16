// src/pages/StaffDashboard.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/admin.module.css';

interface Lecturer {
  id: number;
  name: string;
  subtitle: string;
  bio: string;
  imageUrl: string;
}

interface Leader {
  id: number;
  type: string;
  name: string;
  title: string;
  bio: string;
  department: string;
  imageUrl: string;
}

const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Lecturers state
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [currentLecturer, setCurrentLecturer] = useState<Lecturer | null>(null);
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [bio, setBio] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Leaders state
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [currentLeader, setCurrentLeader] = useState<Leader | null>(null);
  const [leaderType, setLeaderType] = useState('past_hod');
  const [leaderName, setLeaderName] = useState('');
  const [leaderTitle, setLeaderTitle] = useState('');
  const [leaderBio, setLeaderBio] = useState('');
  const [leaderDepartment, setLeaderDepartment] = useState('');
  const [leaderImageFile, setLeaderImageFile] = useState<File | null>(null);
  const [leaderPreviewUrl, setLeaderPreviewUrl] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch lecturers
  useEffect(() => {
    const fetchLecturers = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/lecturers');
        if (!response.ok) throw new Error('Failed to fetch lecturers');
        const data = await response.json();
        setLecturers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading lecturers');
      } finally {
        setIsLoading(false);
      }
    };

    if (activeTab === 'lecturers') {
      fetchLecturers();
    }
  }, [activeTab]);

  // Fetch leaders
  useEffect(() => {
    const fetchLeaders = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('http://localhost:5000/api/leaders');
        if (!response.ok) throw new Error('Failed to fetch leaders');
        const data = await response.json();
        setLeaders(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading leaders');
      } finally {
        setIsLoading(false);
      }
    };

    if (activeTab === 'leaders') {
      fetchLeaders();
    }
  }, [activeTab]);

  // Handle lecturer form submission
  const handleLecturerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('subtitle', subtitle);
      formData.append('bio', bio);
      
      if (imageFile) {
        formData.append('image', imageFile);
      } else if (currentLecturer?.imageUrl) {
        formData.append('currentImage', currentLecturer.imageUrl);
      }

      const url = currentLecturer 
        ? `http://localhost:5000/api/lecturers/${currentLecturer.id}`
        : 'http://localhost:5000/api/lecturers';

      const method = currentLecturer ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Operation failed');
      }

      const result = await response.json();
      
      if (currentLecturer) {
        setLecturers(lecturers.map(l => l.id === currentLecturer.id ? result : l));
      } else {
        setLecturers([...lecturers, result]);
      }

      resetLecturerForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error saving lecturer');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle leader form submission
  const handleLeaderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('type', leaderType);
      formData.append('name', leaderName);
      formData.append('title', leaderTitle);
      formData.append('bio', leaderBio);
      formData.append('department', leaderDepartment);
      
      if (leaderImageFile) {
        formData.append('image', leaderImageFile);
      } else if (currentLeader?.imageUrl) {
        formData.append('currentImage', currentLeader.imageUrl);
      }

      const url = currentLeader 
        ? `http://localhost:5000/api/leaders/${currentLeader.id}`
        : 'http://localhost:5000/api/leaders';

      const method = currentLeader ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Operation failed');
      }

      const result = await response.json();
      
      if (currentLeader) {
        setLeaders(leaders.map(l => l.id === currentLeader.id ? result : l));
      } else {
        setLeaders([...leaders, result]);
      }

      resetLeaderForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error saving leader');
    } finally {
      setIsLoading(false);
    }
  };

  // Edit lecturer
  const handleEditLecturer = (lecturer: Lecturer) => {
    setCurrentLecturer(lecturer);
    setName(lecturer.name);
    setSubtitle(lecturer.subtitle);
    setBio(lecturer.bio);
    setPreviewUrl(lecturer.imageUrl || null);
  };

  // Edit leader
  const handleEditLeader = (leader: Leader) => {
    setCurrentLeader(leader);
    setLeaderType(leader.type);
    setLeaderName(leader.name);
    setLeaderTitle(leader.title);
    setLeaderBio(leader.bio);
    setLeaderDepartment(leader.department);
    setLeaderPreviewUrl(leader.imageUrl || null);
  };

  // Delete lecturer
  const handleDeleteLecturer = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this lecturer?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/lecturers/${id}`, { 
        method: 'DELETE' 
      });
      
      if (!response.ok) throw new Error('Delete failed');
      setLecturers(lecturers.filter(l => l.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error deleting lecturer');
    }
  };

  // Delete leader
  const handleDeleteLeader = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this leader?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/leaders/${id}`, { 
        method: 'DELETE' 
      });
      
      if (!response.ok) throw new Error('Delete failed');
      setLeaders(leaders.filter(l => l.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error deleting leader');
    }
  };

  // Reset lecturer form
  const resetLecturerForm = () => {
    setCurrentLecturer(null);
    setName('');
    setSubtitle('');
    setBio('');
    setImageFile(null);
    setPreviewUrl(null);
  };

  // Reset leader form
  const resetLeaderForm = () => {
    setCurrentLeader(null);
    setLeaderType('past_hod');
    setLeaderName('');
    setLeaderTitle('');
    setLeaderBio('');
    setLeaderDepartment('');
    setLeaderImageFile(null);
    setLeaderPreviewUrl(null);
  };

  // Handle lecturer image change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Handle leader image change
  const handleLeaderImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLeaderImageFile(file);
      setLeaderPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Filter leaders by type
  const getLeadersByType = (type: string) => {
    return leaders.filter(leader => leader.type === type);
  };

  // Get leader type label
  const getLeaderTypeLabel = (type: string) => {
    switch(type) {
      case 'past_hod': return 'Past Head of Department';
      case 'university': return 'University Leadership';
      case 'faculty': return 'Faculty Leadership';
      case 'department': return 'Departmental Leadership';
      default: return type;
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>Philosophy Department</h2>
          <p>Staff Dashboard</p>
        </div>
        
        <nav className={styles.sidebarNav}>
          <button 
            className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.active : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="fas fa-tachometer-alt"></i>
            Dashboard
          </button>
          
          <button 
            className={`${styles.navItem} ${activeTab === 'lecturers' ? styles.active : ''}`}
            onClick={() => setActiveTab('lecturers')}
          >
            <i className="fas fa-user-tie"></i>
            Lecturer Profiles
          </button>
          
          <button 
            className={`${styles.navItem} ${activeTab === 'leaders' ? styles.active : ''}`}
            onClick={() => setActiveTab('leaders')}
          >
            <i className="fas fa-users"></i>
            Manage Leaders
          </button>
          
          {/* Other tabs... */}
        </nav>
        
        <div className={styles.sidebarFooter}>
          <Link to="/" className={styles.logoutBtn}>
            <i className="fas fa-sign-out-alt"></i>
            Back to Main Site
          </Link>
        </div>
      </div>
      
      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Lecturer Profiles Tab */}
        {activeTab === 'lecturers' && (
          <div className={styles.lecturersTab}>
            <h1 className={styles.pageTitle}>
              {currentLecturer ? 'Edit Lecturer' : 'Create Lecturer Profile'}
            </h1>

            {error && <div className={styles.errorAlert}>{error}</div>}

            <form onSubmit={handleLecturerSubmit} className={styles.formCard}>
              {/* Lecturer form fields... */}
            </form>
            
            <div className={styles.lecturersList}>
              {/* Lecturer list... */}
            </div>
          </div>
        )}
        
        {/* Leaders Management Tab */}
        {activeTab === 'leaders' && (
          <div className={styles.leadersTab}>
            <h1 className={styles.pageTitle}>
              {currentLeader ? 'Edit Leader' : 'Create New Leader'}
            </h1>

            {error && <div className={styles.errorAlert}>{error}</div>}

            <form onSubmit={handleLeaderSubmit} className={styles.formCard}>
              <div className={styles.formGroup}>
                <label>Leader Type *</label>
                <select
                  value={leaderType}
                  onChange={(e) => setLeaderType(e.target.value)}
                  required
                >
                  <option value="past_hod">Past Head of Department</option>
                  <option value="university">University Leadership</option>
                  <option value="faculty">Faculty Leadership</option>
                  <option value="department">Departmental Leadership</option>
                </select>
              </div>
              
              <div className={styles.formGroup}>
                <label>Full Name *</label>
                <input 
                  type="text" 
                  value={leaderName}
                  onChange={(e) => setLeaderName(e.target.value)}
                  placeholder="Dr. John Doe"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>Title *</label>
                <input 
                  type="text" 
                  value={leaderTitle}
                  onChange={(e) => setLeaderTitle(e.target.value)}
                  placeholder="Vice Chancellor"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>Department *</label>
                <input 
                  type="text" 
                  value={leaderDepartment}
                  onChange={(e) => setLeaderDepartment(e.target.value)}
                  placeholder="University Administration"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>Profile Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleLeaderImageChange}
                />
                
                {(leaderPreviewUrl || currentLeader?.imageUrl) && (
                  <div className={styles.imagePreview}>
                    <img 
                      src={leaderPreviewUrl || currentLeader?.imageUrl} 
                      alt="Preview" 
                    />
                  </div>
                )}
              </div>
              
              <div className={styles.formGroup}>
                <label>Biography *</label>
                <textarea 
                  value={leaderBio}
                  onChange={(e) => setLeaderBio(e.target.value)}
                  placeholder="Enter leader's bio..."
                  rows={8}
                  required
                ></textarea>
              </div>
              
              <div className={styles.formActions}>
                <button 
                  type="submit" 
                  className={styles.primaryBtn}
                  disabled={isLoading}
                >
                  {isLoading 
                    ? (currentLeader ? 'Updating...' : 'Creating...') 
                    : (currentLeader ? 'Update Leader' : 'Create Leader')}
                </button>
                
                {currentLeader && (
                  <button 
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={resetLeaderForm}
                    disabled={isLoading}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
            
            <div className={styles.leadersManagement}>
              <h2>Leadership Sections</h2>
              
              <div className={styles.leaderSections}>
                {/* Past HOD Section */}
                <div className={styles.leaderSection}>
                  <h3>Past Heads of Department</h3>
                  <div className={styles.leadersGrid}>
                    {getLeadersByType('past_hod').map(leader => (
                      <div key={leader.id} className={styles.leaderCard}>
                        <div className={styles.leaderImageContainer}>
                          {leader.imageUrl ? (
                            <img src={leader.imageUrl} alt={leader.name} />
                          ) : (
                            <div className={styles.leaderPlaceholder}>
                              <i className="fas fa-user"></i>
                            </div>
                          )}
                        </div>
                        <div className={styles.leaderInfo}>
                          <h4>{leader.name}</h4>
                          <p>{leader.title}</p>
                          <div className={styles.leaderActions}>
                            <button onClick={() => handleEditLeader(leader)}>
                              <i className="fas fa-edit"></i> Edit
                            </button>
                            <button onClick={() => handleDeleteLeader(leader.id)}>
                              <i className="fas fa-trash"></i> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {getLeadersByType('past_hod').length === 0 && (
                    <p>No past heads of department added yet</p>
                  )}
                </div>
                
                {/* University Leadership Section */}
                <div className={styles.leaderSection}>
                  <h3>University Leadership</h3>
                  <div className={styles.leadersGrid}>
                    {getLeadersByType('university').map(leader => (
                      <div key={leader.id} className={styles.leaderCard}>
                        {/* ... similar to above ... */}
                      </div>
                    ))}
                  </div>
                  {getLeadersByType('university').length === 0 && (
                    <p>No university leaders added yet</p>
                  )}
                </div>
                
                {/* Faculty Leadership Section */}
                <div className={styles.leaderSection}>
                  <h3>Faculty Leadership</h3>
                  <div className={styles.leadersGrid}>
                    {getLeadersByType('faculty').map(leader => (
                      <div key={leader.id} className={styles.leaderCard}>
                        {/* ... similar to above ... */}
                      </div>
                    ))}
                  </div>
                  {getLeadersByType('faculty').length === 0 && (
                    <p>No faculty leaders added yet</p>
                  )}
                </div>
                
                {/* Departmental Leadership Section */}
                <div className={styles.leaderSection}>
                  <h3>Departmental Leadership</h3>
                  <div className={styles.leadersGrid}>
                    {getLeadersByType('department').map(leader => (
                      <div key={leader.id} className={styles.leaderCard}>
                        {/* ... similar to above ... */}
                      </div>
                    ))}
                  </div>
                  {getLeadersByType('department').length === 0 && (
                    <p>No departmental leaders added yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;