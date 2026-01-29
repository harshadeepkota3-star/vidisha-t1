
import React from 'react';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export interface Achievement {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface Step {
  id: string;
  title: string;
  description: string;
}
