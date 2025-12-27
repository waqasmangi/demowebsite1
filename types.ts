
import React from 'react';

export interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bg: string;
}

export interface ReviewItem {
  name: string;
  text: string;
  tag: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
