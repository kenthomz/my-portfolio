// src/components/MasonryGrid.js
import React from 'react';
import './MasonryGrid.css';
import Dtilogo from '../assets/dti.jpg';
import Denrlogo from '../assets/denr.jpg';
import Jeron from '../assets/jeron.jpg';
import Nhcp from '../assets/nhcp.jpg';
import Bw from '../assets/bw.jpg';
import Swan from '../assets/swan.jpg';
import Interthai from '../assets/interthai.jpg';
import Watch from '../assets/watch.jpg';
import Ucpb from '../assets/ucpb.jpg';
import Upse from '../assets/upse.jpg';
import Pced from '../assets/pced.jpg';
import Wesgate from '../assets/westgate.jpg';


const items = [
  {
    id: 1,
    image: Dtilogo, // Replace with actual image
    title: 'Department Of Trade And Industry',
    tag: '',
  },
  {
    id: 2,
    image: Denrlogo,
    title: 'Department of Environment and Natural Resources',
    tag: '',
  },
  {
    id: 3,
    image: Jeron,
    title: 'Jeron Travel',
    tag: '',
  },
  {
    id: 4,
    image: Nhcp,
    title: 'National Historical Commission of the Philippines',
    tag: '',
  },
  {
    id: 5,
    image: Bw,
    title: 'BusinessWorld - BusinessWorld Online',
    tag: '',
  },
   {
    id: 6,
    image: Swan,
    title: 'Swan Insurance Agency Corporation',
    tag: '',
  },
   {
    id: 7,
    image: Interthai,
    title: 'Interthai Pharmaceutical Manufacturing Ltd.',
    tag: '',
  },
  {
    id: 8,
    image: Watch,
    title: 'The Best Affordable and Luxury Watches by DialOutlet',
    tag: '',
  },
  {
    id: 9,
    image: Ucpb,
    title: 'UCPB Savings Bank',
    tag: '',
  },
   {
    id: 10,
    image: Upse,
    title: 'University of the Philippines Diliman School of Economics',
    tag: '',
  },
    {
    id: 11,
    image: Pced,
    title: 'Philippine Center for Economic Development',
    tag: '',
  },
    {
    id: 12,
    image: Wesgate,
    title: 'Westgate Filinvest | Come Take a Walk at the Village!',
    tag: '',
  },
];

function MasonryGrid() {
  return (
    <div className="masonry-wrapper">
     <h2 class="text-white pb-4 h2-heading">WordPress Creations</h2>
      <div className="masonry-grid">
        {items.map((item) => (
          <div key={item.id} className="masonry-item">
            {item.tag && <div className="tag">{item.tag}</div>}
            <img src={item.image} alt={item.title} />
            <div className="title">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MasonryGrid;
