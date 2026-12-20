// ChairmanMessage.jsx - Chairman er message card (Home + About page e shared)
import React from 'react';
import '../corporate.css';
import './chairman-message.css';

const IMG = (name) => process.env.PUBLIC_URL + '/images/' + name;

const ChairmanMessage = () => (
  <div className="ab-message cg-reveal">
    <div className="ab-message__photo">
      <img src={IMG('rafez.jpg')} alt="Mr. Rafez Alam Chowdhury" />
    </div>
    <div className="ab-message__body">
      <span className="cg-eyebrow">Message from the Chairman</span>
      <i className="fas fa-quote-left ab-message__quote" />
      <p>
        As we navigate an era of unprecedented technological advancement and global
        change, our commitment to excellence remains unwavering. At Convince Group, we
        believe true success comes from creating lasting value for our clients, our
        people and the communities we serve.
      </p>
      <p>
        Our journey has been marked by continuous growth, innovation and the trust of our
        valued clients. I am immensely proud of our team&apos;s dedication. As we look to
        the future, we remain committed to pushing boundaries and turning possibilities
        into realities. I invite you to join us on this journey.
      </p>
      <div className="ab-message__sign">
        <strong>Rafez Alam Chowdhury</strong>
        <span>Chairman &amp; Managing Director, Convince Group</span>
      </div>
    </div>
  </div>
);

export default ChairmanMessage;
