import React from 'react';
import Shell from '../concern/Shell.jsx';
import { DYEING } from '../concern/companies.js';

// Convince Dyeing Industries header + footer (shared Shell, dyeing config)
const Base3 = (props) => <Shell company={DYEING} {...props} />;

export default Base3;
