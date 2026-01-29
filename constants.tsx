
import React from 'react';
import { BookOpen, FlaskConical, Globe, Palette, Calculator, Users } from 'lucide-react';
import { Course, Achievement, Step } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Sciences',
    description: 'A deep dive into Physics, Chemistry, and Biology with state-of-the-art laboratory access.',
    icon: <FlaskConical className="w-8 h-8" />,
    tags: ['Pre-Med', 'Engineering', 'Research']
  },
  {
    id: '2',
    title: 'Computational Mathematics',
    description: 'Master logic and algorithms through our specialized integrated curriculum.',
    icon: <Calculator className="w-8 h-8" />,
    tags: ['Algorithms', 'Logic', 'Tech']
  },
  {
    id: '3',
    title: 'Global Humanities',
    description: 'Exploring social sciences and international relations for future leaders.',
    icon: <Globe className="w-8 h-8" />,
    tags: ['Diplomacy', 'Policy', 'Arts']
  },
  {
    id: '4',
    title: 'Liberal Arts & Design',
    description: 'Nurturing creativity through multidimensional artistic expression.',
    icon: <Palette className="w-8 h-8" />,
    tags: ['Design', 'Creative', 'Expression']
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', label: 'Student Satisfaction', value: 98, suffix: '%', description: 'Consistently high feedback from our students and alumni.' },
  { id: '2', label: 'Top Tier Placements', value: 1200, suffix: '+', description: 'Students admitted to premium universities worldwide.' },
  { id: '3', label: 'Faculty Excellence', value: 45, suffix: '+', description: 'Award-winning educators from top global institutions.' },
  { id: '4', label: 'Skill Workshops', value: 250, suffix: '+', description: 'Monthly industry-integrated learning sessions.' }
];

export const ADMISSION_STEPS: Step[] = [
  { id: '1', title: 'Registration', description: 'Submit your interest through our intuitive online portal.' },
  { id: '2', title: 'Aptitude Assessment', description: 'A personalized evaluation to understand your strengths.' },
  { id: '3', title: 'Counseling Session', description: 'One-on-one career guidance with our expert advisors.' },
  { id: '4', title: 'Final Enrollment', description: 'Welcome to the Vidisha family and start your journey.' }
];
