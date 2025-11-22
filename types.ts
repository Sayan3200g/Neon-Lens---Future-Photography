import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  price: string;
  features: string[];
  icon: string;
}

export enum CategoryColor {
  Weddings = 'from-pink-500 to-yellow-500',
  Portraits = 'from-teal-400 to-black',
  Travel = 'from-blue-500 to-cyan-400',
  Lifestyle = 'from-purple-500 to-fuchsia-500',
  Product = 'from-yellow-400 to-gray-300',
}