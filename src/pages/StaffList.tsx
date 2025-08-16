/* src/components/About.tsx */
import React, { useRef, useEffect } from 'react';
import aboutStyles from '../styles/About.module.css';
import homeStyles from '../styles/HomePage.module.css';
import VCImage from '../resources/OIP.jpg';
import heroImage from '../resources/hero.png';


interface Leader {
  id: number;
  name: string;
  title: string;
  bio: string;
  department: string;
  imageUrl: string;
}

const leaders: Leader[] = [
  {
    id: 1,
    name: 'Prof. Florence Obi',
    title: 'Vice Chancellor',
    bio: 'Distinguished scholar with 25+ years in academic leadership. PhD in Educational Psychology.',
    department: 'University Administration',
    imageUrl: VCImage,
  },
  {
    id: 2,
    name: 'Dr. Emmanuel Eyo',
    title: 'Dean of Humanities',
    bio: 'Expert in African philosophy with numerous publications on indigenous knowledge systems.',
    department: 'Faculty of Humanities',
    imageUrl: VCImage,
  },
  {
    id: 3,
    name: 'Prof. Anya Nkachi',
    title: 'Head of Department',
    bio: "Leading scholar in contemporary metaphysics and author of 'The Fabric of Reality'.",
    department: 'Philosophy Department',
    imageUrl: VCImage,
  },
  {
    id: 4,
    name: 'Dr. Chiedozie Okoro',
    title: 'Deputy HOD',
    bio: 'Specializes in applied ethics and moral philosophy with focus on post-colonial societies.',
    department: 'Philosophy Department',
    imageUrl: VCImage,
  },
  {
    id: 5,
    name: 'Prof. Anya Nkachi',
    title: 'Head of Department',
    bio: "Leading scholar in contemporary metaphysics and author of 'The Fabric of Reality'.",
    department: 'Philosophy Department',
    imageUrl: VCImage,
  },
  {
    id: 6,
    name: 'Dr. Chiedozie Okoro',
    title: 'Deputy HOD',
    bio: 'Specializes in applied ethics and moral philosophy with focus on post-colonial societies.',
    department: 'Philosophy Department',
    imageUrl: VCImage,
  },
];

const StaffList: React.FC = () => (
  <div className={`${aboutStyles['about-page']} ${homeStyles['home-page']}`}>
    <br/>
    <br/>
     <br/>
    {/* Hero Section */}
    <section
      className={aboutStyles['about-hero']}
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className={aboutStyles['hero-overlay']}>
        <div className={aboutStyles['hero-content']}>
          <h1>Meet the erudite scholars of Philosophy Department</h1>
       
        </div>
      </div>
    </section>


    {/* Academic Leaders */}
    <section className={aboutStyles['academic-leaders']}>
      <div className={`${aboutStyles['leadership-container']} ${homeStyles.container}`}>
        <div className={aboutStyles['leadership-header']}>
          <h2 className={aboutStyles['leadership-title']}>Academic Staff List</h2>
          <div className={aboutStyles['title-divider']} />
          <p className={aboutStyles['leadership-subtitle']}>
            
          </p>
        </div>
        <div className={aboutStyles['leaders-grid']}>
          {leaders.map((leader) => (
            <div className={aboutStyles['leader-profile']} key={leader.id}>
              <div className={aboutStyles['leader-img-container']}>
                <img
                  src={leader.imageUrl}
                  alt={leader.name}
                  className={aboutStyles['leader-photo']}
                />
                <span className={aboutStyles['leader-department']}>
                  {leader.department}
                </span>
              </div>
              <div className={aboutStyles['leader-details']}>
                <h3 className={aboutStyles['leader-name']}>{leader.name}</h3>
                <p className={aboutStyles['leader-position']}>{leader.title}</p>
                <p className={aboutStyles['leader-bio']}>{leader.bio}</p>
                <button className={aboutStyles['contact-button']}>
                  Contact
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

  </div>
);

export default StaffList;